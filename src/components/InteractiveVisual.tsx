import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FileText,
  Folder,
  Play,
  Puzzle,
  RotateCcw,
  StepForward,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { VisualSpec } from '../types';
import { InlineText } from './InlineText';

interface InteractiveVisualProps {
  visual: VisualSpec;
}

export function InteractiveVisual({ visual }: InteractiveVisualProps) {
  return (
    <div
      className="rounded-2xl p-4 transition-colors"
      style={{
        backgroundColor: 'var(--bg-code)',
      }}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {visual.title}
          </h4>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            <InlineText text={visual.caption} />
          </p>
        </div>
        <span
          className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider"
          style={{
            color: 'var(--accent)',
            backgroundColor: 'var(--accent-soft)',
          }}
        >
          Interactive
        </span>
      </div>

      <VisualBody visual={visual} />
    </div>
  );
}

function VisualBody({ visual }: { visual: VisualSpec }) {
  switch (visual.type) {
    case 'variable-boxes':
      return <VariableBoxesVisual data={visual.data} />;
    case 'flow-branch':
      return <FlowBranchVisual data={visual.data} />;
    case 'loop-stepper':
      return <LoopStepperVisual data={visual.data} />;
    case 'list-indices':
      return <ListIndicesVisual data={visual.data} />;
    case 'dict-lookup':
      return <DictLookupVisual data={visual.data} />;
    case 'function-machine':
      return <FunctionMachineVisual data={visual.data} />;
    case 'sql-filter':
      return <SqlFilterVisual data={visual.data} />;
    case 'sql-sort':
      return <SqlSortVisual data={visual.data} />;
    case 'sql-group':
      return <SqlGroupVisual data={visual.data} />;
    case 'sql-join':
      return <SqlJoinVisual data={visual.data} />;
    case 'linux-tree':
      return <LinuxTreeVisual data={visual.data} />;
    case 'linux-pipe':
      return <LinuxPipeVisual data={visual.data} />;
    case 'linux-perms':
      return <LinuxPermsVisual data={visual.data} />;
    case 'ps-pipeline':
      return <PsPipelineVisual data={visual.data} />;
  }
}

/**
 * Smart Variable Visualizer:
 * - If chaining string methods (e.g. `.strip().lower()`), renders the Live Morphing String Pipeline
 *   with visible `[␣]` space tiles and animated letter transformation.
 * - Otherwise renders Live Editable Color-Coded Plug-In Slots so learners can type their own values!
 */
function VariableBoxesVisual({ data }: { data: Record<string, unknown> }) {
  const template = String(data.template ?? '');
  if (template.includes('.strip()') && template.includes('.lower()')) {
    return <StringMorphPipelineVisual data={data} />;
  }
  return <EditablePlugInSlotsVisual data={data} />;
}

function StringMorphPipelineVisual({ data }: { data: Record<string, unknown> }) {
  const boxes = (data.boxes as { name: string; value: string; type: string }[]) ?? [];
  const rawInitial = (boxes[0]?.value ?? '"  Alex@Mail.com  "').replace(/^["']|["']$/g, '');

  const [applyStrip, setApplyStrip] = useState(false);
  const [applyLower, setApplyLower] = useState(false);

  const chars = useMemo(() => {
    const arr = rawInitial.split('').map((ch, idx) => ({
      id: idx,
      ch,
      isOuterSpace: false,
      isUpper: /[A-Z]/.test(ch),
    }));
    // Mark leading & trailing spaces
    for (let i = 0; i < arr.length && arr[i].ch === ' '; i++) arr[i].isOuterSpace = true;
    for (let i = arr.length - 1; i >= 0 && arr[i].ch === ' '; i--) arr[i].isOuterSpace = true;
    return arr;
  }, [rawInitial]);

  const currentResult = useMemo(() => {
    let s = rawInitial;
    if (applyStrip) s = s.trim();
    if (applyLower) s = s.toLowerCase();
    return s;
  }, [rawInitial, applyStrip, applyLower]);

  const activeExpression = `raw${applyStrip ? '.strip()' : ''}${applyLower ? '.lower()' : ''}`;

  return (
    <div className="space-y-3.5">
      {/* Conveyor Toggle Steps */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span
          className="rounded-lg px-2.5 py-1.5 font-semibold"
          style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        >
          raw
        </span>
        <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setApplyStrip((v) => !v)}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-semibold transition-colors"
          style={{
            backgroundColor: applyStrip ? 'var(--accent)' : 'var(--bg-surface)',
            borderColor: applyStrip ? 'var(--accent)' : 'var(--border-strong)',
            color: applyStrip ? '#ffffff' : 'var(--text-primary)',
          }}
        >
          <span>.strip()</span>
          <span className="text-[10px] opacity-80">{applyStrip ? 'ON' : 'OFF'}</span>
        </motion.button>

        <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setApplyLower((v) => !v)}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-semibold transition-colors"
          style={{
            backgroundColor: applyLower ? 'var(--success)' : 'var(--bg-surface)',
            borderColor: applyLower ? 'var(--success)' : 'var(--border-strong)',
            color: applyLower ? '#ffffff' : 'var(--text-primary)',
          }}
        >
          <span>.lower()</span>
          <span className="text-[10px] opacity-80">{applyLower ? 'ON' : 'OFF'}</span>
        </motion.button>
      </div>

      {/* Live Morphing Character Tiles */}
      <div
        className="rounded-xl p-3"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          <span>Live character tiles (click switches above)</span>
          <span className="font-mono">{activeExpression}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1 font-mono text-xs">
          <span style={{ color: 'var(--text-muted)' }}>&quot;</span>
          <AnimatePresence initial={false}>
            {chars.map((item) => {
              if (applyStrip && item.isOuterSpace) return null;
              const displayChar = item.isOuterSpace
                ? '␣'
                : applyLower
                  ? item.ch.toLowerCase()
                  : item.ch;
              const isChangedCase = applyLower && item.isUpper;

              return (
                <motion.span
                  key={item.id}
                  layout
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    y: isChangedCase ? [0, -3, 0] : 0,
                  }}
                  exit={{ scale: 0, opacity: 0, width: 0 }}
                  transition={{ duration: 0.22 }}
                  className="inline-flex h-7 min-w-[22px] items-center justify-center rounded-md px-1 font-semibold"
                  style={{
                    backgroundColor: item.isOuterSpace
                      ? 'var(--warning-soft)'
                      : isChangedCase
                        ? 'var(--success-soft)'
                        : item.isUpper
                          ? 'var(--accent-soft)'
                          : 'var(--bg-subtle)',
                    color: item.isOuterSpace
                      ? 'var(--warning)'
                      : isChangedCase
                        ? 'var(--success)'
                        : item.isUpper
                          ? 'var(--accent)'
                          : 'var(--text-primary)',
                    border: item.isOuterSpace
                      ? '1px dashed var(--warning)'
                      : '1px solid transparent',
                  }}
                >
                  {displayChar}
                </motion.span>
              );
            })}
          </AnimatePresence>
          <span style={{ color: 'var(--text-muted)' }}>&quot;</span>
        </div>
      </div>

      {/* Live Output Bar */}
      <div className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2 font-mono text-xs" style={{ backgroundColor: applyStrip && applyLower ? 'var(--success-soft)' : 'var(--bg-surface)' }}>
        <span style={{ color: 'var(--text-muted)' }}>Result:</span>
        <span
          className="font-semibold"
          style={{ color: applyStrip && applyLower ? 'var(--success)' : 'var(--text-primary)' }}
        >
          &quot;{currentResult}&quot;
        </span>
      </div>
    </div>
  );
}

function EditablePlugInSlotsVisual({ data }: { data: Record<string, unknown> }) {
  const boxes = (data.boxes as { name: string; value: string; type: string }[]) ?? [];
  const template = String(data.template ?? '');
  const fallbackResult = String(data.result ?? '');

  const stripQuotes = (v: string) => v.replace(/^["']|["']$/g, '');
  const [values, setValues] = useState<string[]>(() => boxes.map((b) => stripQuotes(b.value)));

  // Reset editable boxes when switching to a different question
  useEffect(() => {
    setValues(boxes.map((b) => stripQuotes(b.value)));
  }, [template, fallbackResult]);

  const slotAccents = ['var(--accent)', 'var(--track-sql)', 'var(--success)'];

  // Compute live output whenever user edits a variable box!
  const liveResult = useMemo(() => {
    if (boxes.length === 0) return fallbackResult;
    // Detect math formula like `total = price * qty + 10`
    if (template.includes('*') && boxes.length >= 2) {
      const a = Number(values[0]);
      const b = Number(values[1]);
      if (!Number.isNaN(a) && !Number.isNaN(b)) {
        const addMatch = template.match(/\+\s*(\d+)/);
        const bonus = addMatch ? Number(addMatch[1]) : 0;
        return String(a * b + bonus);
      }
    }
    // Detect string interpolation like `f"{name} - {role}"` or `"$server is $status"`
    let out = fallbackResult;
    boxes.forEach((box, idx) => {
      const orig = stripQuotes(box.value);
      if (orig && out.includes(orig)) {
        out = out.replace(orig, values[idx] ?? orig);
      }
    });
    return out;
  }, [boxes, values, template, fallbackResult]);

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {boxes.map((box, idx) => {
          const color = slotAccents[idx % slotAccents.length];
          const isNumeric = box.type === 'int' || box.type === 'float';
          return (
            <div
              key={box.name}
              className="rounded-xl border p-3 transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: color,
              }}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-mono font-semibold" style={{ color }}>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                  {box.name}
                </span>
                <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                  {box.type}
                </span>
              </div>
              <input
                type={isNumeric ? 'number' : 'text'}
                value={values[idx] ?? ''}
                onChange={(e) => {
                  const next = [...values];
                  next[idx] = e.target.value;
                  setValues(next);
                }}
                aria-label={`Edit ${box.name}`}
                className="mt-2 w-full rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold outline-none focus:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Live Plug-In Pipeline Bar */}
      <div className="flex flex-col items-center gap-2 sm:flex-row">
        <div
          className="flex-1 rounded-xl px-3 py-2 font-mono text-xs"
          style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}
        >
          {template}
        </div>
        <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
        <motion.div
          key={liveResult}
          initial={{ scale: 0.95, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-xl px-3.5 py-2 font-mono text-xs font-bold"
          style={{
            backgroundColor: 'var(--success-soft)',
            color: 'var(--success)',
          }}
        >
          {liveResult}
        </motion.div>
      </div>
    </div>
  );
}

function FlowBranchVisual({ data }: { data: Record<string, unknown> }) {
  const min = Number(data.min ?? 5);
  const max = Number(data.max ?? 35);
  const threshold = Number(data.threshold ?? 18);
  const [val, setVal] = useState(Number(data.initial ?? 15));
  const isTrue = val < threshold;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <label className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          {String(data.variable ?? 'age')} = <strong style={{ color: 'var(--accent)' }}>{val}</strong>
        </label>
        <input
          type="range"
          min={min}
          max={max}
          value={val}
          onChange={(e) => setVal(Number(e.target.value))}
          className="w-44 accent-[var(--accent)]"
        />
      </div>

      <div
        className="rounded-xl px-3 py-2 text-center font-mono text-xs font-semibold"
        style={{
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-primary)',
        }}
      >
        Check: {val} &lt; {threshold} →{' '}
        <span style={{ color: isTrue ? 'var(--success)' : 'var(--danger)' }}>
          {isTrue ? 'True' : 'False'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <motion.div
          animate={{ opacity: isTrue ? 1 : 0.4, scale: isTrue ? 1.01 : 0.98 }}
          className="rounded-xl p-3 font-mono text-xs"
          style={{
            backgroundColor: isTrue ? 'var(--success-soft)' : 'var(--bg-surface)',
          }}
        >
          <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            if branch (True)
          </div>
          <div className="mt-1 font-semibold" style={{ color: isTrue ? 'var(--success)' : 'var(--text-secondary)' }}>
            {String(data.trueBranch)}
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: !isTrue ? 1 : 0.4, scale: !isTrue ? 1.01 : 0.98 }}
          className="rounded-xl p-3 font-mono text-xs"
          style={{
            backgroundColor: !isTrue ? 'var(--accent-soft)' : 'var(--bg-surface)',
          }}
        >
          <div className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
            else branch (False)
          </div>
          <div className="mt-1 font-semibold" style={{ color: !isTrue ? 'var(--accent)' : 'var(--text-secondary)' }}>
            {String(data.falseBranch)}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function LoopStepperVisual({ data }: { data: Record<string, unknown> }) {
  const items = (data.items as number[]) ?? [];
  const threshold = Number(data.threshold ?? 70);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= items.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 850);
    return () => window.clearInterval(id);
  }, [playing, items.length]);

  const countSoFar = items.slice(0, step + 1).filter((n) => n >= threshold).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (step >= items.length - 1) setStep(-1);
            setPlaying((p) => !p);
          }}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
          style={{
            backgroundColor: 'var(--accent)',
            color: '#fff',
          }}
        >
          <Play className="h-3 w-3" />
          {playing ? 'Pause' : 'Play'}
        </button>
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStep((s) => (s < items.length - 1 ? s + 1 : 0));
          }}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            color: 'var(--text-primary)',
          }}
        >
          <StepForward className="h-3 w-3" />
          Step
        </button>
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStep(-1);
          }}
          className="flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs"
          style={{
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-secondary)',
          }}
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
        <span className="ml-auto font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          {String(data.counterName ?? 'passed')} ={' '}
          <strong style={{ color: 'var(--success)' }}>{countSoFar}</strong>
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {items.map((score, idx) => {
          const isCurrent = idx === step;
          const visited = idx <= step;
          const match = score >= threshold;
          return (
            <motion.div
              key={idx}
              animate={{ y: isCurrent ? -4 : 0 }}
              className="rounded-xl border p-2.5 text-center font-mono"
              style={{
                backgroundColor:
                  visited && match
                    ? 'var(--success-soft)'
                    : isCurrent
                      ? 'var(--accent-soft)'
                      : 'var(--bg-surface)',
                borderColor: isCurrent
                  ? 'var(--accent)'
                  : visited && match
                    ? 'var(--success)'
                    : 'var(--border)',
              }}
            >
              <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                #{idx}
              </div>
              <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {score}
              </div>
              <div className="mt-1 text-[10px]" style={{ color: visited ? (match ? 'var(--success)' : 'var(--text-muted)') : 'transparent' }}>
                {match ? '+1' : 'skip'}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ListIndicesVisual({ data }: { data: Record<string, unknown> }) {
  const items = (data.items as string[]) ?? [];
  const [start, setStart] = useState(Number(data.defaultStart ?? 0));
  const [end, setEnd] = useState(Number(data.defaultEnd ?? 3));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 text-xs">
        <label className="flex items-center gap-2 font-mono">
          start:
          <input
            type="number"
            min={0}
            max={items.length}
            value={start}
            onChange={(e) => setStart(Math.max(0, Math.min(items.length, Number(e.target.value))))}
            className="w-14 rounded-lg border px-2 py-0.5 font-mono"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          />
        </label>
        <label className="flex items-center gap-2 font-mono">
          stop:
          <input
            type="number"
            min={0}
            max={items.length}
            value={end}
            onChange={(e) => setEnd(Math.max(0, Math.min(items.length, Number(e.target.value))))}
            className="w-14 rounded-lg border px-2 py-0.5 font-mono"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          />
        </label>
        <span className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
          items[{start}:{end}]
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {items.map((item, idx) => {
          const inSlice = idx >= start && idx < end;
          return (
            <motion.div
              key={item}
              animate={{ scale: inSlice ? 1.03 : 0.96, opacity: inSlice ? 1 : 0.45 }}
              className="rounded-xl border p-2 text-center font-mono"
              style={{
                backgroundColor: inSlice ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: inSlice ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                index {idx}
              </div>
              <div className="mt-1 truncate text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                &quot;{item}&quot;
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function DictLookupVisual({ data }: { data: Record<string, unknown> }) {
  const entries = (data.entries as { key: string; value: string }[]) ?? [];
  const [selected, setSelected] = useState(0);
  const current = entries[selected] ?? entries[0];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {entries.map((entry, idx) => {
          const active = idx === selected;
          return (
            <motion.button
              key={entry.key}
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => setSelected(idx)}
              className="flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 font-mono text-xs"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <span style={{ color: 'var(--accent)' }}>{entry.key}</span>
              <ArrowRight className="h-3 w-3" style={{ color: 'var(--text-muted)' }} />
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                {entry.value}
              </span>
            </motion.button>
          );
        })}
      </div>
      {current && (
        <div
          className="rounded-xl px-3 py-2 font-mono text-xs"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          Lookup <strong style={{ color: 'var(--accent)' }}>{String(data.name)}</strong> → key{' '}
          <strong>{current.key}</strong> returns{' '}
          <strong style={{ color: 'var(--success)' }}>{current.value}</strong>
        </div>
      )}
    </div>
  );
}

function FunctionMachineVisual({ data }: { data: Record<string, unknown> }) {
  const [price, setPrice] = useState(Number(data.defaultPrice ?? 100));
  const [percent, setPercent] = useState(Number(data.defaultPercent ?? 20));
  const output = price - (price * percent) / 100;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <label className="flex items-center gap-1.5 font-mono">
          price:
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value) || 0)}
            className="w-20 rounded-lg border px-2 py-1 font-mono"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          />
        </label>
        <label className="flex items-center gap-1.5 font-mono">
          percent:
          <input
            type="number"
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value) || 0)}
            className="w-16 rounded-lg border px-2 py-1 font-mono"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border)' }}
          />
        </label>
      </div>

      <div className="flex flex-col items-center gap-2 sm:flex-row">
        <div className="rounded-xl px-3 py-2 font-mono text-xs" style={{ backgroundColor: 'var(--bg-surface)' }}>
          ({price}, {percent})
        </div>
        <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
        <div
          className="flex-1 rounded-xl px-3 py-2 text-center font-mono text-xs font-semibold"
          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          {String(data.fnName)}()
        </div>
        <ArrowRight className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
        <motion.div
          key={`${price}-${percent}`}
          initial={{ scale: 0.92 }}
          animate={{ scale: 1 }}
          className="rounded-xl px-3 py-2 font-mono text-xs font-bold"
          style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
        >
          return {output}
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Upgraded SQL Filter Visual with Active Recall "Guess Mode"
 */
function SqlFilterVisual({ data }: { data: Record<string, unknown> }) {
  const columns = (data.columns as string[]) ?? [];
  const rows = (data.rows as { cells: (string | number)[]; keep: boolean }[]) ?? [];
  const [applyRule, setApplyRule] = useState(true);
  const [guessMode, setGuessMode] = useState(false);
  const [picked, setPicked] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const togglePick = (idx: number) => {
    if (!guessMode || checked) return;
    setPicked((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const correctIndices = rows.map((r, i) => (r.keep ? i : -1)).filter((i) => i !== -1);
  const isAllCorrect =
    checked &&
    picked.length === correctIndices.length &&
    correctIndices.every((i) => picked.includes(i));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
          Rule: {String(data.rule)}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setGuessMode((g) => !g);
              setPicked([]);
              setChecked(false);
            }}
            className="flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: guessMode ? 'var(--warning-soft)' : 'var(--bg-surface)',
              color: guessMode ? 'var(--warning)' : 'var(--text-secondary)',
            }}
          >
            <Eye className="h-3 w-3" />
            <span>{guessMode ? 'Exit Guess' : 'Try Guessing'}</span>
          </button>

          {!guessMode && (
            <button
              type="button"
              onClick={() => setApplyRule((v) => !v)}
              className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: applyRule ? 'var(--accent)' : 'var(--bg-surface)',
                color: applyRule ? '#fff' : 'var(--text-primary)',
              }}
            >
              {applyRule ? 'Filter: ON' : 'Filter: OFF'}
            </button>
          )}
        </div>
      </div>

      {guessMode && (
        <div className="flex items-center justify-between rounded-xl px-3 py-2 text-xs" style={{ backgroundColor: 'var(--bg-surface)' }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            {checked
              ? isAllCorrect
                ? 'Spot on! You predicted every matching row.'
                : 'Green = should match, Red = mismatch. Try again!'
              : 'Tap the rows below that you think match the rule, then check.'}
          </span>
          <button
            type="button"
            onClick={() => {
              if (checked) {
                setPicked([]);
                setChecked(false);
              } else {
                setChecked(true);
              }
            }}
            className="ml-2 shrink-0 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold text-white"
            style={{ backgroundColor: checked ? 'var(--text-muted)' : 'var(--accent)' }}
          >
            {checked ? 'Retry' : 'Check Guess'}
          </button>
        </div>
      )}

      <div className="overflow-hidden overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border)' }}>
        <table className="w-full border-collapse text-left font-mono text-xs">
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
              {columns.map((c) => (
                <th key={c} className="border-b px-2.5 py-1.5 font-semibold" style={{ borderColor: 'var(--border)' }}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              const isPicked = picked.includes(idx);
              let bg = 'var(--bg-surface)';
              let opacity = 1;

              if (guessMode) {
                if (!checked) {
                  bg = isPicked ? 'var(--accent-soft)' : 'var(--bg-surface)';
                } else if (row.keep && isPicked) {
                  bg = 'var(--success-soft)';
                } else if ((row.keep && !isPicked) || (!row.keep && isPicked)) {
                  bg = 'var(--danger-soft)';
                } else {
                  opacity = 0.4;
                }
              } else {
                const dimmed = applyRule && !row.keep;
                opacity = dimmed ? 0.3 : 1;
                bg = applyRule && row.keep ? 'var(--success-soft)' : 'var(--bg-surface)';
              }

              return (
                <motion.tr
                  key={idx}
                  animate={{ opacity }}
                  onClick={() => togglePick(idx)}
                  className={guessMode && !checked ? 'cursor-pointer hover:bg-[var(--bg-hover)]' : ''}
                  style={{ backgroundColor: bg }}
                >
                  {row.cells.map((cell, ci) => (
                    <td key={ci} className="border-b px-2.5 py-1.5" style={{ borderColor: 'var(--border)' }}>
                      {cell}
                    </td>
                  ))}
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SqlSortVisual({ data }: { data: Record<string, unknown> }) {
  const rawRows = (data.rows as { name: string; price: number }[]) ?? [];
  const limit = Number(data.limit ?? 3);
  const [sorted, setSorted] = useState(true);
  const [applyLimit, setApplyLimit] = useState(true);

  const displayed = sorted ? [...rawRows].sort((a, b) => b.price - a.price) : rawRows;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSorted((s) => !s)}
          className="cursor-pointer rounded-full px-3 py-1 font-mono text-xs"
          style={{
            backgroundColor: sorted ? 'var(--accent)' : 'var(--bg-surface)',
            color: sorted ? '#fff' : 'var(--text-primary)',
          }}
        >
          ORDER BY price DESC: {sorted ? 'ON' : 'OFF'}
        </button>
        <button
          type="button"
          onClick={() => setApplyLimit((l) => !l)}
          className="cursor-pointer rounded-full px-3 py-1 font-mono text-xs"
          style={{
            backgroundColor: applyLimit ? 'var(--success)' : 'var(--bg-surface)',
            color: applyLimit ? '#fff' : 'var(--text-primary)',
          }}
        >
          LIMIT {limit}: {applyLimit ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="space-y-1.5">
        {displayed.map((row, idx) => {
          const kept = !applyLimit || idx < limit;
          return (
            <motion.div
              key={row.name}
              layout
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              animate={{ opacity: kept ? 1 : 0.32 }}
              className="flex items-center justify-between rounded-xl px-3 py-1.5 font-mono text-xs"
              style={{
                backgroundColor: kept && applyLimit ? 'var(--success-soft)' : 'var(--bg-surface)',
              }}
            >
              <span>
                #{idx + 1} {row.name}
              </span>
              <strong>${row.price}</strong>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function SqlGroupVisual({ data }: { data: Record<string, unknown> }) {
  const buckets = (data.buckets as { label: string; items: string[] }[]) ?? [];
  const minCount = typeof data.minCount === 'number' ? data.minCount : 0;
  const [grouped, setGrouped] = useState(true);

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setGrouped((g) => !g)}
        className="cursor-pointer rounded-full px-3 py-1 font-mono text-xs"
        style={{
          backgroundColor: grouped ? 'var(--accent)' : 'var(--bg-surface)',
          color: grouped ? '#fff' : 'var(--text-primary)',
        }}
      >
        {grouped ? 'Grouped by Department' : 'Ungrouped Raw Rows'}
      </button>

      {grouped ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {buckets.map((b) => {
            const dropped = minCount > 0 && b.items.length < minCount;
            return (
              <motion.div
                key={b.label}
                animate={{ opacity: dropped ? 0.38 : 1 }}
                className="rounded-xl p-2.5 font-mono text-xs"
                style={{
                  backgroundColor: dropped ? 'var(--danger-soft)' : 'var(--bg-surface)',
                }}
              >
                <div className="flex items-center justify-between font-semibold">
                  <span>{b.label}</span>
                  <span style={{ color: dropped ? 'var(--danger)' : 'var(--success)' }}>
                    count: {b.items.length}
                  </span>
                </div>
                <div className="mt-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {b.items.join(', ')}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {buckets.flatMap((b) =>
            b.items.map((person) => (
              <span
                key={person}
                className="rounded-full px-2.5 py-1"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                {person} ({b.label})
              </span>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function SqlJoinVisual({ data }: { data: Record<string, unknown> }) {
  const leftRows = (data.leftRows as { id: number; fk: number; extra: string }[]) ?? [];
  const rightRows = (data.rightRows as { id: number; name: string; extra: string }[]) ?? [];
  const [selectedOrder, setSelectedOrder] = useState(0);
  const current = leftRows[selectedOrder] ?? leftRows[0];
  const matchedCustomer = rightRows.find((r) => r.id === current?.fk);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mb-1.5 font-mono text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
            {String(data.leftTitle)} (click a row)
          </div>
          <div className="space-y-1.5">
            {leftRows.map((row, idx) => {
              const active = idx === selectedOrder;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSelectedOrder(idx)}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-1.5 font-mono text-xs"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  }}
                >
                  <span>#{row.id} (cid:{row.fk})</span>
                  <strong>{row.extra}</strong>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="mb-1.5 font-mono text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
            {String(data.rightTitle)} (matched by id)
          </div>
          <div className="space-y-1.5">
            {rightRows.map((row) => {
              const hit = row.id === current?.fk;
              return (
                <motion.div
                  key={row.id}
                  animate={{ scale: hit ? 1.02 : 0.98, opacity: hit ? 1 : 0.45 }}
                  className="flex items-center justify-between rounded-xl px-3 py-1.5 font-mono text-xs"
                  style={{
                    backgroundColor: hit ? 'var(--success-soft)' : 'var(--bg-surface)',
                  }}
                >
                  <span>id:{row.id} {row.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{row.extra}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {current && matchedCustomer && (
        <div
          className="rounded-xl px-3 py-2 font-mono text-xs"
          style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
        >
          Joined Row → name: <strong>{matchedCustomer.name}</strong> | total: <strong>{current.extra}</strong>
        </div>
      )}
    </div>
  );
}

function LinuxTreeVisual({ data }: { data: Record<string, unknown> }) {
  const mode = String(data.mode ?? 'hidden');
  const items = (data.items as { name: string; type: string; hidden?: boolean; match?: boolean }[]) ?? [];
  const [toggleOn, setToggleOn] = useState(true);

  const buttonText =
    mode === 'module'
      ? toggleOn
        ? 'Export-ModuleMember: ON (Public only)'
        : 'All Module Files (Public + Private)'
      : mode === 'hidden'
        ? toggleOn
          ? 'Flag -a: ON (Showing hidden files)'
          : 'Flag -a: OFF (Normal ls)'
        : mode === 'move'
          ? toggleOn
            ? 'After: mv notes.txt archive/'
            : 'Before: notes.txt in /home/learner'
          : toggleOn
            ? 'Filter "*.log": ON'
            : 'Filter "*.log": OFF';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          {String(data.root)}
        </span>
        <button
          type="button"
          onClick={() => setToggleOn((t) => !t)}
          className="cursor-pointer rounded-full px-3 py-1 font-mono text-xs"
          style={{
            backgroundColor: toggleOn ? 'var(--accent)' : 'var(--bg-surface)',
            color: toggleOn ? '#fff' : 'var(--text-primary)',
          }}
        >
          {buttonText}
        </button>
      </div>

      <div className="space-y-1.5 font-mono text-xs">
        <AnimatePresence>
          {items.map((item) => {
            if (mode === 'hidden' && item.hidden && !toggleOn) return null;
            const highlight =
              (mode === 'hidden' && item.hidden) ||
              ((mode === 'find' || mode === 'module') && toggleOn && item.match) ||
              (mode === 'move' && toggleOn && item.name === 'notes.txt');
            const dimmed = (mode === 'find' || mode === 'module') && toggleOn && !item.match;
            const displayName =
              mode === 'move' && toggleOn && item.name === 'notes.txt'
                ? 'archive/notes.txt'
                : item.name;

            return (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: dimmed ? 0.38 : 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                className="flex items-center gap-2 rounded-xl px-3 py-1.5"
                style={{
                  backgroundColor: highlight ? 'var(--success-soft)' : 'var(--bg-surface)',
                }}
              >
                {item.type === 'dir' ? (
                  <Folder className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                ) : (
                  <FileText className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
                )}
                <span>{displayName}</span>
                {mode === 'module' && (
                  <span
                    className="ml-auto text-[10px]"
                    style={{ color: item.match ? 'var(--success)' : 'var(--text-muted)' }}
                  >
                    {item.match ? 'Public / Exported' : 'Private (hidden)'}
                  </span>
                )}
                {mode !== 'module' && item.hidden && (
                  <span className="ml-auto text-[10px]" style={{ color: 'var(--success)' }}>
                    hidden dotfile
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Reusable Snap-Together Pipeline Order Puzzle for Linux & PowerShell!
 */
function StageOrderPuzzle({ stages }: { stages: string[] }) {
  // Strip pure pipe separator tokens so users snap real stages
  const cleanStages = useMemo(
    () => stages.filter((s) => s.trim() !== '|' && s.trim() !== '| (pipe)'),
    [stages]
  );

  const scrambled = useMemo(() => {
    const indexed = cleanStages.map((label, idx) => ({ label, idx }));
    // Deterministic shuffle so order is never already solved
    if (indexed.length >= 2) {
      return [...indexed.slice(1), indexed[0]];
    }
    return indexed;
  }, [cleanStages]);

  const [placed, setPlaced] = useState<number[]>([]);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);

  const solved = placed.length === cleanStages.length;

  const handleTileClick = (origIdx: number) => {
    const expectedNext = placed.length;
    if (origIdx === expectedNext) {
      setPlaced((prev) => [...prev, origIdx]);
      setWrongIdx(null);
    } else {
      setWrongIdx(origIdx);
      window.setTimeout(() => setWrongIdx(null), 500);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span style={{ color: 'var(--text-secondary)' }}>
          {solved
            ? 'Pipeline order mastered!'
            : `Click tile #${placed.length + 1} in the right pipeline order:`}
        </span>
        {placed.length > 0 && (
          <button
            type="button"
            onClick={() => setPlaced([])}
            className="flex cursor-pointer items-center gap-1 text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {/* Snapped Pipeline Slots */}
      <div
        className="flex min-h-[44px] flex-wrap items-center gap-2 rounded-xl border border-dashed p-2.5 font-mono text-xs"
        style={{
          backgroundColor: solved ? 'var(--success-soft)' : 'var(--bg-surface)',
          borderColor: solved ? 'var(--success)' : 'var(--border-strong)',
        }}
      >
        {placed.length === 0 ? (
          <span style={{ color: 'var(--text-muted)' }}>Snap blocks here in order...</span>
        ) : (
          placed.map((origIdx, pos) => (
            <motion.div
              key={origIdx}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-1.5"
            >
              <span
                className="rounded-lg px-2.5 py-1 font-semibold"
                style={{
                  backgroundColor: solved ? 'var(--success)' : 'var(--accent)',
                  color: '#ffffff',
                }}
              >
                {cleanStages[origIdx]}
              </span>
              {pos < placed.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5" style={{ color: solved ? 'var(--success)' : 'var(--accent)' }} />
              )}
            </motion.div>
          ))
        )}
        {solved && <CheckCircle2 className="ml-auto h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} />}
      </div>

      {/* Remaining Puzzle Tiles */}
      {!solved && (
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {scrambled.map(({ label, idx }) => {
            if (placed.includes(idx)) return null;
            const isWrong = wrongIdx === idx;
            return (
              <motion.button
                key={idx}
                type="button"
                animate={isWrong ? { x: [-4, 4, -4, 4, 0] } : { x: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleTileClick(idx)}
                className="cursor-pointer rounded-xl border px-3 py-1.5 font-medium"
                style={{
                  backgroundColor: isWrong ? 'var(--danger-soft)' : 'var(--bg-surface)',
                  borderColor: isWrong ? 'var(--danger)' : 'var(--border-strong)',
                  color: isWrong ? 'var(--danger)' : 'var(--text-primary)',
                }}
              >
                {label}
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * Upgraded Linux Pipe Visual: Clickable Stage Conveyor + Snap-Together Order Puzzle!
 */
function LinuxPipeVisual({ data }: { data: Record<string, unknown> }) {
  const stages = (data.stages as string[]) ?? [];
  const lines = (data.lines as { text: string; match: boolean }[]) ?? [];
  const [activeStage, setActiveStage] = useState(Math.max(0, stages.length - 1));
  const [puzzleMode, setPuzzleMode] = useState(false);

  const canPuzzle = stages.filter((s) => s.trim() !== '|' && s.trim() !== '| (pipe)').length >= 2;
  const filtered = activeStage > 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
          {puzzleMode ? 'Snap the stages in execution order' : 'Click any stage to inspect the stream'}
        </span>
        {canPuzzle && (
          <button
            type="button"
            onClick={() => setPuzzleMode((p) => !p)}
            className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: puzzleMode ? 'var(--accent)' : 'var(--bg-surface)',
              color: puzzleMode ? '#ffffff' : 'var(--text-primary)',
            }}
          >
            <Puzzle className="h-3 w-3" />
            <span>{puzzleMode ? 'Back to Pipeline' : 'Order Puzzle'}</span>
          </button>
        )}
      </div>

      {puzzleMode ? (
        <StageOrderPuzzle stages={stages} />
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
            {stages.map((s, idx) => {
              const selected = idx <= activeStage;
              return (
                <div key={`${s}-${idx}`} className="flex items-center gap-1.5">
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveStage(idx)}
                    className="cursor-pointer rounded-lg px-2.5 py-1.5 font-medium transition-colors"
                    style={{
                      backgroundColor: idx === activeStage ? 'var(--accent)' : selected ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      color: idx === activeStage ? '#ffffff' : selected ? 'var(--accent)' : 'var(--text-secondary)',
                    }}
                  >
                    {s}
                  </motion.button>
                  {idx < stages.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5"
                      style={{ color: idx < activeStage ? 'var(--accent)' : 'var(--text-muted)' }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-1 font-mono text-xs">
            {lines.map((line, idx) => {
              const dimmed = filtered && !line.match;
              return (
                <motion.div
                  key={idx}
                  animate={{ opacity: dimmed ? 0.25 : 1, x: filtered && line.match ? 5 : 0 }}
                  className="rounded-xl px-3 py-1.5"
                  style={{
                    backgroundColor: filtered && line.match ? 'var(--success-soft)' : 'var(--bg-surface)',
                  }}
                >
                  {line.text}
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function LinuxPermsVisual({ data }: { data: Record<string, unknown> }) {
  const [bits, setBits] = useState([
    [true, true, false], // owner: rw-
    [true, false, false], // group: r--
    [true, false, false], // others: r--
  ]);

  const labels = ['Owner', 'Group', 'Others'];
  const perms = ['r', 'w', 'x'];
  const weights = [4, 2, 1];

  const toggle = (g: number, b: number) => {
    setBits((prev) =>
      prev.map((row, ri) => (ri === g ? row.map((v, bi) => (bi === b ? !v : v)) : row))
    );
  };

  const octal = bits.map((row) => row.reduce((sum, on, i) => sum + (on ? weights[i] : 0), 0)).join('');
  const symbolic = '-' + bits.map((row) => row.map((on, i) => (on ? perms[i] : '-')).join('')).join('');

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-xl px-3.5 py-2 font-mono text-xs" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <span>{String(data.fileName)}</span>
        <span className="font-bold" style={{ color: 'var(--accent)' }}>
          {symbolic} ({octal})
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {labels.map((label, gi) => (
          <div key={label} className="rounded-xl p-2.5" style={{ backgroundColor: 'var(--bg-surface)' }}>
            <div className="mb-2 text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
              {label}
            </div>
            <div className="flex gap-1.5">
              {perms.map((p, bi) => {
                const on = bits[gi][bi];
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => toggle(gi, bi)}
                    className="flex-1 cursor-pointer rounded-lg py-1 font-mono text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: on ? 'var(--success-soft)' : 'var(--bg-subtle)',
                      color: on ? 'var(--success)' : 'var(--text-muted)',
                    }}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Upgraded PowerShell Object Pipeline Visual with Live Stage Switch + Order Puzzle!
 */
function PsPipelineVisual({ data }: { data: Record<string, unknown> }) {
  const objects = (data.objects as { name: string; metric: string; pass: boolean }[]) ?? [];
  const stage1 = String(data.stage1 ?? 'Get-Process');
  const stage2 = String(data.stage2 ?? 'Where-Object');
  const [filtered, setFiltered] = useState(true);
  const [puzzleMode, setPuzzleMode] = useState(false);

  const keptCount = objects.filter((o) => o.pass).length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
          {puzzleMode
            ? 'Snap PowerShell pipeline stages in order'
            : `${objects.length} objects → ${filtered ? keptCount : objects.length} active`}
        </span>
        <button
          type="button"
          onClick={() => setPuzzleMode((p) => !p)}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
          style={{
            backgroundColor: puzzleMode ? 'var(--accent)' : 'var(--bg-surface)',
            color: puzzleMode ? '#ffffff' : 'var(--text-primary)',
          }}
        >
          <Puzzle className="h-3 w-3" />
          <span>{puzzleMode ? 'Back to Pipeline' : 'Order Puzzle'}</span>
        </button>
      </div>

      {puzzleMode ? (
        <StageOrderPuzzle stages={[stage1, stage2]} />
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              onClick={() => setFiltered(false)}
              className="cursor-pointer rounded-lg px-2.5 py-1.5 font-medium"
              style={{
                backgroundColor: !filtered ? 'var(--accent)' : 'var(--bg-surface)',
                color: !filtered ? '#fff' : 'var(--text-primary)',
              }}
            >
              {stage1}
            </motion.button>
            <span className="font-bold" style={{ color: 'var(--accent)' }}>|</span>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              onClick={() => setFiltered(true)}
              className="cursor-pointer rounded-lg px-2.5 py-1.5 font-medium"
              style={{
                backgroundColor: filtered ? 'var(--accent)' : 'var(--accent-soft)',
                color: filtered ? '#fff' : 'var(--accent)',
              }}
            >
              {stage2}
            </motion.button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {objects.map((obj) => {
              const dimmed = filtered && !obj.pass;
              return (
                <motion.div
                  key={obj.name}
                  animate={{ opacity: dimmed ? 0.28 : 1, y: filtered && obj.pass ? -1 : 0 }}
                  className="flex items-center justify-between rounded-xl px-3 py-2 font-mono text-xs"
                  style={{
                    backgroundColor: filtered && obj.pass ? 'var(--success-soft)' : 'var(--bg-surface)',
                  }}
                >
                  <span className="font-semibold">{obj.name}</span>
                  <span style={{ color: filtered && obj.pass ? 'var(--success)' : 'var(--text-muted)' }}>
                    {obj.metric}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
