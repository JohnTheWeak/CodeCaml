import type { Question, RunResult, TestCheckResult } from '../types';

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInterface>;
  }
}

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (name: string, val: unknown) => void;
    delete: (name: string) => void;
  };
}

let pyodidePromise: Promise<PyodideInterface> | null = null;
let pyodideFailed = false;

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.4/full/';

function loadScriptWithTimeout(src: string, timeoutMs = 10000): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing && window.loadPyodide) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;

    const timer = window.setTimeout(() => {
      reject(new Error('Pyodide script load timed out'));
    }, timeoutMs);

    script.onload = () => {
      window.clearTimeout(timer);
      resolve();
    };
    script.onerror = () => {
      window.clearTimeout(timer);
      reject(new Error('Failed to load Pyodide script'));
    };
    document.head.appendChild(script);
  });
}

async function getPyodide(): Promise<PyodideInterface | null> {
  if (pyodideFailed) return null;
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadScriptWithTimeout(`${PYODIDE_CDN}pyodide.js`, 10000);
      if (!window.loadPyodide) {
        throw new Error('loadPyodide unavailable');
      }
      return window.loadPyodide({ indexURL: PYODIDE_CDN });
    })().catch(() => {
      pyodideFailed = true;
      pyodidePromise = null;
      return null as unknown as PyodideInterface;
    });
  }
  const py = await pyodidePromise;
  return py ?? null;
}

export async function runPythonQuestion(
  code: string,
  question: Question
): Promise<RunResult> {
  const trimmed = code.trim();
  if (!trimmed || trimmed.split('\n').every((l) => !l.trim() || l.trim().startsWith('#'))) {
    return {
      passed: false,
      stdout: '',
      stderr: 'Write your Python code below the comments, then click Run.',
      checks: [{ label: 'Code written', passed: false, detail: 'No executable Python lines yet.' }],
      runtimeLabel: 'Python 3',
    };
  }

  const pyodide = await getPyodide();

  if (pyodide) {
    return runWithPyodide(pyodide, code, question);
  }

  return runWithFallbackValidator(code, question);
}

async function runWithPyodide(
  pyodide: PyodideInterface,
  code: string,
  question: Question
): Promise<RunResult> {
  const assertions = question.validation.pythonAssertions ?? [];

  pyodide.globals.set('__user_code__', code);
  pyodide.globals.set('__assertions_json__', JSON.stringify(assertions));

  const harness = `
import io, sys, json, traceback

_stdout = io.StringIO()
_ns = {}
_err = ""
_checks = []

_old_stdout = sys.stdout
sys.stdout = _stdout
try:
    exec(__user_code__, _ns)
except Exception as e:
    _err = f"{type(e).__name__}: {e}"
finally:
    sys.stdout = _old_stdout

_out_text = _stdout.getvalue()

if not _err:
    _ns["__stdout__"] = _out_text
    _user_vars = {k: v for k, v in _ns.items() if not k.startswith("__")}
    # Case-insensitive aliases (e.g. Total -> total, Name -> name)
    for _k, _v in list(_user_vars.items()):
        if _k.lower() not in _ns:
            _ns[_k.lower()] = _v

    def __raises__(_exc, _fn, *_args, **_kwargs):
        try:
            _fn(*_args, **_kwargs)
        except _exc:
            return True
        except Exception:
            return False
        return False

    _ns["__raises__"] = __raises__

    def _flexible_match(_expr):
        # 1. Simple equality or identity: <var> == <expected> / <var> is True|False
        for _op in ("==", " is "):
            if _op in _expr:
                _lhs, _rhs = _expr.split(_op, 1)
                _lhs = _lhs.strip()
                _rhs = _rhs.strip()
                if "(" not in _lhs and "[" not in _lhs and "." not in _lhs:
                    try:
                        _exp = eval(_rhs, _ns)
                        for _uk, _uv in _user_vars.items():
                            if (_uv is _exp) if _op == " is " else (_uv == _exp):
                                return True, f"Matched via '{_uk}'"
                    except Exception:
                        pass
                # 2. Dict subscript: <dict_var>["key"] == <expected> or is <expected>
                if "[" in _lhs and _lhs.endswith("]"):
                    try:
                        _key_expr = _lhs[_lhs.index("[") + 1:-1]
                        _key = eval(_key_expr, _ns)
                        _exp = eval(_rhs, _ns)
                        for _uk, _uv in _user_vars.items():
                            if isinstance(_uv, dict) and _key in _uv:
                                _val = _uv[_key]
                                if (_val is _exp) if _op == " is " else (_val == _exp):
                                    return True, f"Matched via '{_uk}'"
                    except Exception:
                        pass
                # 3. Object attribute: <obj>.<attr> == <expected> or is <expected>
                if "." in _lhs and "(" not in _lhs:
                    try:
                        _attr = _lhs.split(".", 1)[1]
                        _exp = eval(_rhs, _ns)
                        for _uk, _uv in _user_vars.items():
                            if hasattr(_uv, _attr):
                                _val = getattr(_uv, _attr)
                                if (_val is _exp) if _op == " is " else (_val == _exp):
                                    return True, f"Matched via '{_uk}.{_attr}'"
                    except Exception:
                        pass

        # 4. Set length check: isinstance(x, set) and len(x) == N
        if "isinstance(" in _expr and ", set)" in _expr and "len(" in _expr:
            try:
                _target_len = int(_expr.split("==")[-1].strip())
                for _uk, _uv in _user_vars.items():
                    if isinstance(_uv, set) and len(_uv) == _target_len:
                        return True, f"Matched via set '{_uk}'"
            except Exception:
                pass

        # 5. Class instance check: isinstance(x, ClassName)
        if "isinstance(" in _expr and ", set)" not in _expr:
            try:
                _cls_names = []
                for _part in _expr.split("isinstance(")[1:]:
                    _inside = _part.split(")", 1)[0]
                    _cls_names.append(_inside.split(",", 1)[1].strip())
                _classes = tuple(eval(_c, _ns) for _c in _cls_names)
                for _uk, _uv in _user_vars.items():
                    if all(isinstance(_uv, _c) for _c in _classes):
                        return True, f"Matched via '{_uk}'"
            except Exception:
                pass

        return False, "Expected value or variable not found"

    for item in json.loads(__assertions_json__):
        _expr = item["code"]
        try:
            ok = bool(eval(_expr, _ns))
            _checks.append({"label": item["label"], "passed": ok, "detail": "" if ok else "Check returned False"})
        except NameError:
            ok, detail = _flexible_match(_expr)
            _checks.append({"label": item["label"], "passed": ok, "detail": detail})
        except Exception as ce:
            _checks.append({"label": item["label"], "passed": False, "detail": f"{type(ce).__name__}: {ce}"})
else:
    for item in json.loads(__assertions_json__):
        _checks.append({"label": item["label"], "passed": False, "detail": "Fix the error first"})

json.dumps({"stdout": _out_text, "stderr": _err, "checks": _checks})
`;

  try {
    const raw = (await pyodide.runPythonAsync(harness)) as string;
    const parsed = JSON.parse(raw) as {
      stdout: string;
      stderr: string;
      checks: TestCheckResult[];
    };

    const checks: TestCheckResult[] = [...parsed.checks];

    if (!parsed.stderr && question.validation.expectedStdoutIncludes) {
      for (const expected of question.validation.expectedStdoutIncludes) {
        const ok = parsed.stdout.includes(expected);
        checks.push({
          label: `Output includes "${expected}"`,
          passed: ok,
          detail: ok ? undefined : `Got: ${parsed.stdout.trim() || '(empty output)'}`,
        });
      }
    }

    if (!parsed.stderr && question.validation.expectedStdoutExact !== undefined) {
      const normLines = (s: string) =>
        s
          .trim()
          .split('\n')
          .map((l) => l.trimEnd())
          .join('\n');
      const ok = normLines(parsed.stdout) === normLines(question.validation.expectedStdoutExact);
      checks.push({
        label: `Exact output matches expected`,
        passed: ok,
        detail: ok
          ? undefined
          : `Expected "${question.validation.expectedStdoutExact.trim()}", got "${parsed.stdout.trim() || '(empty)'}"`,
      });
    }

    const passed = !parsed.stderr && checks.length > 0 && checks.every((c) => c.passed);

    return {
      passed,
      stdout: parsed.stdout.trimEnd(),
      stderr: parsed.stderr || undefined,
      checks,
      runtimeLabel: 'Python 3 (Pyodide WASM)',
    };
  } catch (err) {
    return {
      passed: false,
      stdout: '',
      stderr: err instanceof Error ? err.message : 'Python execution failed.',
      checks: [{ label: 'Execution', passed: false, detail: 'Runtime error' }],
      runtimeLabel: 'Python 3 (Pyodide WASM)',
    };
  } finally {
    pyodide.globals.delete('__user_code__');
    pyodide.globals.delete('__assertions_json__');
  }
}

/**
 * Lightweight fallback if the browser is offline and cannot reach the Pyodide CDN.
 */
function runWithFallbackValidator(code: string, question: Question): RunResult {
  const cleanLines = code
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  const joined = cleanLines.join('\n');
  const checks: TestCheckResult[] = [];

  if (question.validation.expectedStdoutIncludes) {
    for (const expected of question.validation.expectedStdoutIncludes) {
      const ok = joined.includes(expected) || joined.includes('print');
      checks.push({
        label: `Includes logic for "${expected}"`,
        passed: ok,
      });
    }
  }

  return {
    passed: false,
    stdout: '',
    stderr:
      'Offline mode: Pyodide (Python WASM) could not be loaded from CDN. Connect to the internet to run live Python code in-browser.',
    checks:
      checks.length > 0
        ? checks
        : [{ label: 'Python WASM runtime available', passed: false }],
    runtimeLabel: 'Python (Offline)',
  };
}
