import type { KnowledgeArticle } from '../knowledgeBase';

export const PYTHON_ARTICLES: KnowledgeArticle[] = [
  // ===================== 1. VARIABLES & F-STRINGS =====================
  {
    id: 'kb-py-variables',
    track: 'python',
    topicGroupId: 'basics-strings',
    title: 'Variables & f-strings',
    subtitle: 'Store values under clear names and drop them straight into readable text.',
    readMinutes: 4,
    mentalModel:
      'Think of a variable like a labeled sticky note stuck onto a value in memory. When you write `server = "web-01"`, Python puts `"web-01"` on a desk and sticks the label `server` on it so you can grab it later.',
    sections: [
      {
        heading: '1. Creating Variables with `=`',
        body: 'In Python, you make a variable by writing a name, an equals sign `=`, and a value. You do **not** need a type word like `string` or `int` — Python figures out the data type for you. The four basic types you will see every day are **strings** (text in quotes), **integers** (whole numbers), **floats** (decimals), and **booleans** (`True` or `False`).',
        code: `server_name = "web-01"    # str (text)
port = 443                # int (whole number)
cpu_load = 42.5           # float (decimal)
is_healthy = True         # bool (True or False)`,
        note: 'Python is **case-sensitive**: `host`, `Host`, and `HOST` are three completely different names, and `True`/`False` must start with a capital letter.',
      },
      {
        heading: '2. Naming Rules & Conventions',
        body: 'Variable names can use letters, numbers, and underscores `_`, and they cannot start with a number or contain spaces. Python teams use lowercase **`snake_case`** (words joined by underscores) for variables, and **`UPPER_SNAKE_CASE`** for fixed constants that should not change.',
        code: `MAX_RETRIES = 3
alert_email = "oncall@corp.com"
disk_used_gb = 180

# You can update a variable by assigning a new value
disk_used_gb = 195`,
      },
      {
        heading: '3. Mixing Variables Into Text with f-strings',
        body: 'An **f-string** (formatted string) puts the letter `f` right before the opening quote. Anything inside curly braces `{...}` gets replaced with that variable’s value, even if it is a number or boolean. This is much cleaner than gluing text with `+` and `str()`.',
        code: `server = "web-01"
cpu = 42.5
status = "OK"

print(f"{server} | CPU: {cpu}% | Status: {status}")
# Output: web-01 | CPU: 42.5% | Status: OK`,
        note: 'You can also format numbers inside `{...}` — for example, `f"{cpu:.1f}%"` always shows 1 decimal place.',
      },
    ],
    visual: {
      type: 'variable-boxes',
      title: 'How Variables Plug Into an f-string',
      caption: 'Edit either variable box below to see the f-string update live.',
      data: {
        boxes: [
          { name: 'server', value: '"web-01"', type: 'str' },
          { name: 'status', value: '"HEALTHY"', type: 'str' },
        ],
        template: 'f"Host {server} is {status}"',
        result: 'Host web-01 is HEALTHY',
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting the `f` prefix: `print("Host: {server}")`',
        why: 'Without `f` before the quote, Python treats `{server}` as plain literal text instead of looking up your variable.',
        fix: 'Add `f` right before the quote: `print(f"Host: {server}")`.',
      },
      {
        mistake: 'Gluing a string and a number with `+`: `"Port: " + 443`',
        why: 'Python refuses to add text and numbers together directly and crashes with a `TypeError`.',
        fix: 'Use an f-string instead: `f"Port: {port}"` — it converts numbers to text automatically.',
      },
      {
        mistake: 'Naming a variable after a built-in like `str = "web-01"` or `list = [1, 2]`',
        why: 'Overwriting built-in names breaks `str()` or `list()` later in your script with confusing errors.',
        fix: 'Use descriptive names like `host_name` or `server_list`.',
      },
    ],
    interviewTips: [
      'Interviewers notice your variable names immediately: `failed_count` and `host_name` score far higher than `x`, `a`, or `temp`.',
      'If asked how Python handles types, explain simply: Python is **dynamically typed** (variables do not need type labels up front) and **strongly typed** (it will not silently add `"5" + 2`).',
      'Always use f-strings (`f"{host}:{port}"`) in live coding interviews — they save time and show modern Python 3 habits.',
    ],
    styleGuide: {
      title: 'Clean Variables & Readable Formatting',
      messyCode: `S="web-01"
P=443
C=84.2
print("Server "+S+" on port "+str(P)+" CPU="+str(C)+"%")`,
      cleanCode: `server_name = "web-01"
https_port = 443
cpu_percent = 84.2

print(f"Server {server_name} on port {https_port} (CPU: {cpu_percent}%)")`,
      whyBetter:
        'Full `snake_case` names explain what each value means without needing comments, spaces around `=` make code easy to scan, and one f-string replaces clumsy `+ str(...)` chains.',
      rules: [
        'Use descriptive lowercase `snake_case` names (`cpu_percent`, `alert_host`).',
        'Use `UPPER_SNAKE_CASE` for constants that stay fixed (`MAX_RETRIES = 3`).',
        'Put one space on both sides of `=` (`port = 443`, not `port=443`).',
        'Prefer `f"..."` f-strings over `+` string concatenation.',
      ],
    },
    practiceQuestionIds: ['py-1'],
  },

  // ===================== 2. NUMBERS & MATH =====================
  {
    id: 'kb-py-numbers',
    track: 'python',
    topicGroupId: 'basics-strings',
    title: 'Numbers & Math',
    subtitle: 'Work cleanly with whole numbers, decimals, division, remainders, and rounding.',
    readMinutes: 4,
    mentalModel:
      'Think of Python’s number operators like a desk calculator with two special buttons: `//` chops off everything after the decimal point (whole boxes only), and `%` tells you what is left over.',
    sections: [
      {
        heading: '1. `int` vs `float` and Regular Division (`/`)',
        body: 'Whole numbers like `80` are **`int`**, and numbers with a decimal point like `80.5` are **`float`**. Basic math uses `+`, `-`, `*`, and `/`. In Python 3, single-slash division `/` **always** returns a `float`, even when the numbers divide evenly (`10 / 2` gives `5.0`).',
        code: `total_gb = 500
used_gb = 375

free_gb = total_gb - used_gb       # 125 (int)
used_pct = (used_gb / total_gb) * 100
print(f"Free: {free_gb} GB, Used: {used_pct}%")  # 75.0%`,
      },
      {
        heading: '2. Floor Division (`//`), Remainder (`%`), and Powers (`**`)',
        body: 'Use **`//`** (floor division) when you only want the whole-number part of a division. Use **`%`** (modulo) to get the remainder — this is the go-to trick for checking even/odd numbers (`n % 2 == 0`) or converting seconds into minutes and leftover seconds. Use **`**`** for exponents.',
        code: `uptime_seconds = 135

minutes = uptime_seconds // 60     # 2 full minutes
seconds = uptime_seconds % 60      # 15 leftover seconds
print(f"Uptime: {minutes}m {seconds}s")

is_even = (4 % 2 == 0)             # True
kb_in_mb = 2 ** 10                 # 1024`,
      },
      {
        heading: '3. Rounding & Converting Text to Numbers',
        body: 'Use `round(value, 2)` to keep a clean number of decimal places. When numbers come from user input, logs, or CSV files, they arrive as **strings** (`"85"`), so convert them first with `int()` or `float()` before doing math.',
        code: `raw_cpu = "67.849"
cpu = float(raw_cpu)               # 67.849
print(round(cpu, 1))               # 67.8

# Shorthand update operators save repetition
retry_count = 0
retry_count += 1                   # same as retry_count = retry_count + 1`,
        note: 'Remember operator order (PEMDAS): `*` and `/` run before `+` and `-`. Use parentheses `(...)` whenever you want to be 100% clear.',
      },
    ],
    visual: {
      type: 'variable-boxes',
      title: 'Live Math Expression Explorer',
      caption: 'Change `price` or `qty` below to watch Python recompute `total` live.',
      data: {
        boxes: [
          { name: 'price', value: '25', type: 'int' },
          { name: 'qty', value: '4', type: 'int' },
        ],
        template: 'total = price * qty + 10',
        result: '110',
      },
    },
    gotchas: [
      {
        mistake: 'Adding numbers that are still strings: `"120" + "85"` gives `"12085"`',
        why: 'The `+` operator glues strings end-to-end instead of doing math when the values are text.',
        fix: 'Convert strings with `int("120") + int("85")` or `float(...)` before adding.',
      },
      {
        mistake: 'Using `^` for powers (like `2 ^ 3`) instead of `**`',
        why: 'In Python, `^` is bitwise XOR, not exponentiation — `2 ^ 3` returns `1`, not `8`!',
        fix: 'Always use double asterisk `**` for powers: `2 ** 3` equals `8`.',
      },
      {
        mistake: 'Dividing by zero when computing an average on an empty list',
        why: '`sum(nums) / len(nums)` crashes with `ZeroDivisionError` if `nums` is `[]`.',
        fix: 'Check `if nums:` first or return `0` when the list is empty.',
      },
    ],
    interviewTips: [
      'When asked to check if a number is even, odd, or divisible by N (like FizzBuzz), reach straight for modulo `%`: `n % 2 == 0`.',
      'If comparing floats (like `0.1 + 0.2 == 0.3`), mention that binary floats can have tiny rounding quirks (`0.30000000000000004`), so use `round()` or `math.isclose()`.',
      'Know the difference between `/` (always returns float) and `//` (returns whole number quotient) — interviewers love asking what `7 / 2` vs `7 // 2` outputs.',
    ],
    styleGuide: {
      title: 'Clear, Self-Documenting Math',
      messyCode: `t=135
m=t//60
s=t%60
p=375/500*100
print(m,s,p)`,
      cleanCode: `SECONDS_PER_MINUTE = 60
uptime_seconds = 135

minutes = uptime_seconds // SECONDS_PER_MINUTE
leftover_seconds = uptime_seconds % SECONDS_PER_MINUTE
disk_used_pct = round((375 / 500) * 100, 1)

print(f"{minutes}m {leftover_seconds}s | Disk: {disk_used_pct}%")`,
      whyBetter:
        'Named constants replace magic numbers like `60`, parentheses make division order unmistakable, and `round()` avoids ugly trailing decimals like `75.0000000001`.',
      rules: [
        'Use parentheses to make calculation order obvious (`(used / total) * 100`).',
        'Put spaces around math operators (`a + b`, `x * y`).',
        'Convert string inputs with `int()` or `float()` right where you read them.',
        'Use `+=`, `-=` for clean counter updates (`errors += 1`).',
      ],
    },
    practiceQuestionIds: ['py-8', 'py-10'],
  },

  // ===================== 3. STRING METHODS =====================
  {
    id: 'kb-py-string-methods',
    track: 'python',
    topicGroupId: 'basics-strings',
    title: 'String Methods',
    subtitle: 'Clean, normalize, and inspect messy text using built-in string tools.',
    readMinutes: 4,
    mentalModel:
      'Strings in Python are **immutable** (locked in glass) — a string method never edits the original text. Instead, it hands back a brand-new cleaned copy, like running a photocopy through a tidy-up machine.',
    sections: [
      {
        heading: '1. Trimming & Fixing Case (`.strip()`, `.lower()`, `.upper()`)',
        body: 'Data from forms, logs, and CSVs almost always has stray spaces, newline characters `\\n`, or mixed capital letters. **`.strip()`** removes whitespace from both ends, while **`.lower()`** and **`.upper()`** standardize letter case so comparisons do not miss matches.',
        code: `raw_email = "  Admin@Corp.COM\\n"

trimmed = raw_email.strip()        # "Admin@Corp.COM"
clean = trimmed.lower()            # "admin@corp.com"
print(clean)`,
        note: 'Need to trim only one side? Use `.lstrip()` for the left end or `.rstrip()` for the right end.',
      },
      {
        heading: '2. Replacing & Checking Prefixes/Suffixes',
        body: 'Use **`.replace(old, new)`** to swap text everywhere it appears. Use **`.startswith()`** and **`.endswith()`** to filter filenames or log levels cleanly without fragile slicing.',
        code: `log_line = "ERROR: disk_full on web-01"

fixed = log_line.replace("ERROR", "CRITICAL")
print(fixed)                       # "CRITICAL: disk_full on web-01"

filename = "nginx_access.log"
print(filename.endswith(".log"))   # True
print(log_line.startswith("ERROR"))  # True`,
      },
      {
        heading: '3. Method Chaining (Left to Right)',
        body: 'Because every string method returns a new string, you can **chain** methods together in one readable line. Python runs them strictly from left to right: first `.strip()`, then `.lower()`, then `.replace()`.',
        code: `raw_host = "  WEB 01  "
clean_host = raw_host.strip().lower().replace(" ", "-")
print(clean_host)                  # "web-01"`,
      },
    ],
    visual: {
      type: 'variable-boxes',
      title: 'Interactive String Cleaning Pipeline',
      caption: 'Toggle `.strip()` and `.lower()` to watch spaces disappear and uppercase letters transform.',
      data: {
        boxes: [
          { name: 'raw', value: '"  Alex@Mail.com  "', type: 'str' },
          { name: 'clean', value: '"alex@mail.com"', type: 'str' },
        ],
        template: 'raw.strip().lower()',
        result: 'alex@mail.com',
      },
    },
    gotchas: [
      {
        mistake: 'Calling `email.strip().lower()` without saving the returned value',
        why: 'Strings are immutable, so calling `.strip()` on its own throws the cleaned copy away — `email` stays untouched!',
        fix: 'Always assign the result: `email = email.strip().lower()`.',
      },
      {
        mistake: 'Expecting `.strip()` to remove spaces in the middle of a string',
        why: '`.strip()` only removes characters from the **outer ends** (start and finish), never internal spaces.',
        fix: 'Use `.replace(" ", "")` to remove spaces inside a string.',
      },
      {
        mistake: 'Comparing raw user input without normalizing case: `status == "ok"` when input is `"OK "`',
        why: '`"OK "` and `"ok"` are not equal because of capital letters and the trailing space.',
        fix: 'Normalize first: `if status.strip().lower() == "ok":`.',
      },
    ],
    interviewTips: [
      'Always clean external input (`line.strip().lower()`) before checking or storing it — interviewers often slip trailing spaces or mixed case into test inputs.',
      'Know what **immutable** means in plain English: strings cannot be changed in place (`s[0] = "A"` raises `TypeError`), so methods return a new string.',
      'Prefer `filename.endswith(".log")` over `filename[-4:] == ".log"` — it reads like English and handles short strings safely.',
    ],
    styleGuide: {
      title: 'Clean String Normalization',
      messyCode: `raw = "  Admin@Corp.COM  "
raw.strip()
s1 = raw.strip()
s2 = s1.lower()
if s2[0:5] == "admin":
    print("Admin user")`,
      cleanCode: `raw_email = "  Admin@Corp.COM  "
clean_email = raw_email.strip().lower()

if clean_email.startswith("admin"):
    print("Admin user")`,
      whyBetter:
        'Chaining `.strip().lower()` removes throwaway intermediate variables (`s1`, `s2`), drops the useless dead line `raw.strip()`, and `.startswith("admin")` avoids counting characters for a slice.',
      rules: [
        'Always assign the return value of string methods (`clean = raw.strip().lower()`).',
        'Chain 2-3 short methods cleanly instead of making extra temp variables.',
        'Use `.startswith()` and `.endswith()` instead of manual index slices.',
        'Normalize case with `.lower()` before comparing user or log strings.',
      ],
    },
    practiceQuestionIds: ['py-7'],
  },

  // ===================== 4. SPLIT & JOIN =====================
  {
    id: 'kb-py-split-join',
    track: 'python',
    topicGroupId: 'basics-strings',
    title: 'Split & Join',
    subtitle: 'Cut structured strings into lists of pieces and glue lists back into clean text.',
    readMinutes: 4,
    mentalModel:
      '`.split()` is a pair of scissors that cuts a ribbon of text into a list of pieces at every separator. `.join()` is tape that sticks a list of pieces back together with your chosen glue between them.',
    sections: [
      {
        heading: '1. Cutting Text Into a List with `.split()`',
        body: 'Calling `.split(",")` breaks a comma-separated string into a list of strings. Calling **`.split()` with no arguments** is extra smart: it splits on **any amount of whitespace** (spaces, tabs, newlines) and automatically ignores extra spaces at the edges.',
        code: `csv_row = "web-01,prod,85,ok"
fields = csv_row.split(",")
print(fields)          # ['web-01', 'prod', '85', 'ok']
print(fields[0])       # 'web-01'

log = "Failed   root   from   10.0.0.5"
parts = log.split()    # handles multiple spaces cleanly
print(parts[-1])       # '10.0.0.5'`,
      },
      {
        heading: '2. Splitting Multi-Line Text with `.splitlines()`',
        body: 'When reading a multi-line log or command output, use **`.splitlines()`** to break the text into one list item per line. Unlike `.split("\\n")`, it handles both Windows (`\\r\\n`) and Linux (`\\n`) line endings cleanly.',
        code: `logs = """OK web-01
ERROR db-01
OK cache-01"""

for line in logs.splitlines():
    if "ERROR" in line:
        print(line.split()[-1])  # db-01`,
      },
      {
        heading: '3. Gluing a List Back Together with `.join()`',
        body: 'The syntax of `.join()` looks backward at first: you call `.join(my_list)` **on the separator string**, not on the list. Every item in the list must be a string.',
        code: `hosts = ["web-01", "web-02", "db-01"]

csv_line = ",".join(hosts)
print(csv_line)        # "web-01,web-02,db-01"

report = " | ".join(hosts)
print(report)          # "web-01 | web-02 | db-01"`,
        note: 'If your list contains integers like `[80, 443]`, convert them first: `", ".join(str(p) for p in ports)`.',
      },
      {
        heading: '4. Limiting Splits with `maxsplit`',
        body: 'Sometimes a log message contains extra colons or spaces after the first separator. Passing `maxsplit=1` splits only once so the rest of the message stays intact.',
        code: `entry = "ERROR: Connection refused: port 5432"
level, message = entry.split(": ", 1)
print(level)           # "ERROR"
print(message)         # "Connection refused: port 5432"`,
      },
    ],
    visual: {
      type: 'list-indices',
      title: 'How `.split(",")` Turns Text Into Indexed Pieces',
      caption: '`"web-01,prod,85,ok".split(",")` creates 4 pieces you can grab by index.',
      data: {
        items: ['web-01', 'prod', '85', 'ok'],
        defaultStart: 0,
        defaultEnd: 4,
      },
    },
    gotchas: [
      {
        mistake: 'Writing `hosts.join(",")` like in JavaScript',
        why: 'In Python, `.join()` is a string method, not a list method — calling it on a list raises `AttributeError`.',
        fix: 'Put the separator first: `",".join(hosts)`.',
      },
      {
        mistake: 'Using `.split(" ")` on log lines with uneven spacing',
        why: '`"a  b".split(" ")` produces empty strings `["a", "", "b"]`, which breaks column indexes.',
        fix: 'Use `.split()` with no arguments to collapse runs of spaces automatically.',
      },
      {
        mistake: 'Joining a list that contains numbers: `",".join([80, 443])`',
        why: '`.join()` only accepts strings and raises `TypeError` on integers or `None`.',
        fix: 'Convert items to strings first: `",".join(str(p) for p in [80, 443])`.',
      },
    ],
    interviewTips: [
      'In log-parsing questions, `line.split()[-1]` is the fastest way to grab the last token (like an IP address or status code) on a whitespace-separated line.',
      'If a CSV file has values with commas inside quotes (like `"Austin, TX"`), mention that `.split(",")` will break and you should use Python’s `csv` module instead.',
      'Mention `maxsplit=1` when splitting `"KEY=VALUE"` config lines in case the value itself contains `=` (like a base64 token).',
    ],
    styleGuide: {
      title: 'Clean Splitting & Joining',
      messyCode: `hosts = ["web-01", "web-02", "db-01"]
out = ""
for h in hosts:
    out = out + h + ","
out = out[:-1]
print(out)`,
      cleanCode: `hosts = ["web-01", "web-02", "db-01"]
output = ",".join(hosts)
print(output)`,
      whyBetter:
        '`",".join(hosts)` replaces 5 lines of manual loop-and-slice code, avoids trailing-comma bugs, and runs much faster on large lists.',
      rules: [
        'Use `sep.join(items)` instead of building strings with `+` inside a loop.',
        'Use `.split()` (no arguments) for whitespace-delimited logs.',
        'Use `.splitlines()` instead of `.split("\\n")` for multi-line text.',
        'Use `maxsplit=1` when splitting `key=value` or `level: message` lines.',
      ],
    },
    practiceQuestionIds: ['py-13', 'py-25'],
  },

  // ===================== 5. CONDITIONALS =====================
  {
    id: 'kb-py-conditionals',
    track: 'python',
    topicGroupId: 'control-loops',
    title: 'Conditionals (if / elif / else)',
    subtitle: 'Teach your script to make decisions using comparisons, `and`/`or`, and clean branches.',
    readMinutes: 4,
    mentalModel:
      'Think of `if / elif / else` like a row of mail sorting slots checked from top to bottom. As soon as a letter fits one slot, it drops in and Python skips every remaining slot below it.',
    sections: [
      {
        heading: '1. `if`, `elif`, and `else` with 4-Space Indentation',
        body: 'Every decision line ends with a colon `:`, and the lines inside that branch are indented by **4 spaces**. Python checks `if` first, then each `elif` ("else if") in order, and runs `else` only when nothing above matched.',
        code: `cpu = 87

if cpu >= 90:
    level = "CRITICAL"
elif cpu >= 75:
    level = "WARNING"
else:
    level = "OK"

print(f"CPU status: {level}")   # CPU status: WARNING`,
        note: 'Order matters! Always check the strictest threshold (`>= 90`) before the wider one (`>= 75`).',
      },
      {
        heading: '2. Comparison Operators & Combining with `and` / `or` / `not`',
        body: 'Compare values with `==` (equals), `!=` (not equals), `<`, `<=`, `>`, and `>=`. Combine conditions using plain English words: **`and`** (both must be True), **`or`** (at least one must be True), and **`not`** (flips True/False).',
        code: `cpu = 92
status = "ok"
maintenance_mode = False

if (cpu > 85 or status != "ok") and not maintenance_mode:
    print("Page on-call engineer!")`,
      },
      {
        heading: '3. Truthy / Falsy Values & `is None`',
        body: 'In Python, empty things (`""`, `[]`, `{}`, `0`, `None`) act as **False** in an `if` check, while non-empty things act as **True**. That lets you write clean checks like `if alerts:` instead of `if len(alerts) > 0:`. When checking specifically for `None`, always write `is None` or `is not None`.',
        code: `alerts = ["db-01"]
last_error = None

if alerts:
    print(f"Found {len(alerts)} alert(s)")

if last_error is None:
    print("No recent errors")`,
      },
    ],
    visual: {
      type: 'flow-branch',
      title: 'Interactive Threshold Branch Explorer',
      caption: 'Drag the `cpu` slider to watch Python pick the matching branch.',
      data: {
        variable: 'cpu',
        min: 10,
        max: 100,
        initial: 65,
        threshold: 85,
        conditionLabel: 'cpu < 85',
        trueBranch: 'status = "OK"',
        falseBranch: 'status = "ALERT"',
      },
    },
    gotchas: [
      {
        mistake: 'Using `=` instead of `==` inside an `if`: `if status = "ok":`',
        why: 'A single `=` assigns a value; double `==` compares two values. Using `=` in an `if` causes a `SyntaxError`.',
        fix: 'Use double equals for comparisons: `if status == "ok":`.',
      },
      {
        mistake: 'Writing `if env == "prod" or "staging":`',
        why: 'Python reads that as `(env == "prod") or ("staging")`. Because `"staging"` is a non-empty string, it is always True!',
        fix: 'Repeat the comparison or use `in`: `if env in ("prod", "staging"):`.',
      },
      {
        mistake: 'Putting `elif cpu >= 90:` AFTER `if cpu >= 75:`',
        why: 'A value of `95` matches `>= 75` first, so the `>= 90` branch is unreachable dead code.',
        fix: 'Always put the highest/most specific condition at the top.',
      },
    ],
    interviewTips: [
      'When checking against multiple allowed values, write `if role in ("admin", "ops"):` — it is shorter and avoids the classic `or` bug.',
      'Always mention **short-circuiting**: in `if user is not None and user["active"]:`, Python stops immediately if `user is None`, preventing a crash.',
      'Use `is None` / `is not None` (never `== None`), and avoid redundant comparisons like `if is_healthy == True:` (just write `if is_healthy:`).',
    ],
    styleGuide: {
      title: 'Clean, Flat Conditionals',
      messyCode: `if is_active == True:
    if env == "prod" or env == "staging":
        if len(errors) > 0:
            print("Alert")`,
      cleanCode: `if is_active and env in ("prod", "staging") and errors:
    print("Alert")`,
      whyBetter:
        'Dropping `== True`, using `in (...)` for multiple values, checking truthiness (`errors`), and combining conditions flattens 3 nested levels into one crystal-clear line.',
      rules: [
        'Write `if is_ready:` instead of `if is_ready == True:`.',
        'Use `x in ("a", "b")` instead of `x == "a" or x == "b"`.',
        'Always check `None` with `is None` or `is not None`.',
        'Avoid deep nesting — combine related checks or return early.',
      ],
    },
    practiceQuestionIds: ['py-2', 'py-26'],
  },

  // ===================== 6. FOR LOOPS, RANGE & ENUMERATE =====================
  {
    id: 'kb-py-for-loops',
    track: 'python',
    topicGroupId: 'control-loops',
    title: 'for Loops, range() & enumerate()',
    subtitle: 'Repeat work cleanly over every item in a list, sequence of numbers, or numbered checklist.',
    readMinutes: 4,
    mentalModel:
      'Think of a `for` loop like a conveyor belt carrying items past one worker. The loop picks up the next item, drops it into your loop variable, runs the indented steps, and repeats until the belt is empty.',
    sections: [
      {
        heading: '1. Looping Directly Over Items',
        body: 'In Python, you loop **directly over the items** in a list, string, or file — you do not need an index counter `i` just to read values. Pair a loop with a counter variable (starting at `0`) to tally matches.',
        code: `cpu_readings = [55, 82, 71, 48, 90]
overloaded = 0

for cpu in cpu_readings:
    if cpu >= 70:
        overloaded += 1

print(f"High-CPU servers: {overloaded}")  # 3`,
      },
      {
        heading: '2. Counting with `range()`',
        body: 'When you want to repeat an action a fixed number of times, use **`range()`**. Remember that `range(stop)` starts at `0` and **stops right before `stop`** — so `range(3)` gives `0, 1, 2`. You can also pass `(start, stop)` or `(start, stop, step)`.',
        code: `# Retry a health check 3 times (1, 2, 3)
for attempt in range(1, 4):
    print(f"Ping attempt {attempt}...")

# Step by 2: 0, 2, 4
for port_offset in range(0, 6, 2):
    print(8000 + port_offset)`,
      },
      {
        heading: '3. Getting Index + Value Together with `enumerate()`',
        body: 'Whenever you need **both** the position number and the item (like printing line numbers in a log or numbering deployment steps), wrap your list in **`enumerate(items, start=1)`** instead of manually tracking `i = 1` and `i += 1`.',
        code: `steps = ["backup_db", "pull_code", "restart_nginx"]

for num, step in enumerate(steps, start=1):
    print(f"{num}. {step}")
# 1. backup_db
# 2. pull_code
# 3. restart_nginx`,
        note: 'Without `start=1`, `enumerate()` starts numbering at `0`.',
      },
    ],
    visual: {
      type: 'loop-stepper',
      title: 'Step Through a `for` Loop',
      caption: 'Press Play or Step to watch `cpu` visit each reading and increment `overloaded` when `>= 70`.',
      data: {
        items: [55, 82, 71, 48, 90],
        threshold: 70,
        varName: 'cpu',
        counterName: 'overloaded',
      },
    },
    gotchas: [
      {
        mistake: 'Resetting a counter inside the loop: putting `passed = 0` inside `for score in scores:`',
        why: 'Every turn of the loop wipes `passed` back to `0`, so your final count is at most `1`.',
        fix: 'Initialize counters (`passed = 0`) **before** the `for` loop starts.',
      },
      {
        mistake: 'Thinking `range(1, 5)` includes `5`',
        why: 'The stop number in `range()` is always excluded — `range(1, 5)` produces `1, 2, 3, 4`.',
        fix: 'Add 1 to the stop value when you want an inclusive upper bound: `range(1, 6)`.',
      },
      {
        mistake: 'Removing items from a list while looping over that same list',
        why: 'Shrinking a list mid-loop shifts indexes underneath Python and silently skips items.',
        fix: 'Build a new list (or list comprehension) with the items you want to keep instead.',
      },
    ],
    interviewTips: [
      'Avoid writing `for i in range(len(servers)):` just to access `servers[i]` — interviewers see direct `for srv in servers:` (or `enumerate()`) as a clear sign of real Python experience.',
      'Name the loop variable as the singular of the collection: `for server in servers:`, `for line in lines:` — never `for x in servers:`.',
      'Mention `enumerate(lines, start=1)` when reporting exact line numbers in a log file.',
    ],
    styleGuide: {
      title: 'Pythonic `for` Loops',
      messyCode: `steps = ["plan", "build", "ship"]
i = 0
for idx in range(len(steps)):
    i = i + 1
    print(str(i) + ". " + steps[idx])`,
      cleanCode: `steps = ["plan", "build", "ship"]

for num, step in enumerate(steps, start=1):
    print(f"{num}. {step}")`,
      whyBetter:
        '`enumerate(steps, start=1)` eliminates the manual counter `i` and `range(len(...))` indexing, cutting 4 error-prone lines down to 2 crystal-clear ones.',
      rules: [
        'Loop directly over items: `for host in hosts:`.',
        'Use `enumerate(items, start=1)` whenever you need a counter or index alongside the item.',
        'Use singular/plural naming pairs (`for line in lines:`, `for user in users:`).',
        'Initialize accumulators (`total = 0`, `results = []`) right above the loop.',
      ],
    },
    practiceQuestionIds: ['py-3', 'py-16'],
  },

  // ===================== 7. WHILE LOOPS =====================
  {
    id: 'kb-py-while-loops',
    track: 'python',
    topicGroupId: 'control-loops',
    title: 'while Loops (break & continue)',
    subtitle: 'Repeat work until a condition changes, and control exits cleanly with `break` and `continue`.',
    readMinutes: 4,
    mentalModel:
      'Use a `for` loop when you already have a list of items to walk through. Use a **`while` loop** when you do not know ahead of time how many turns it will take — like retrying a server ping until it answers or retries run out.',
    sections: [
      {
        heading: '1. Basic `while` Loop & Updating the Condition',
        body: 'A `while` loop checks its condition **before** every turn. As long as the condition is `True`, the indented block keeps running. You must change something inside the loop (like subtracting from a counter) so the condition eventually becomes `False`.',
        code: `retries_left = 3

while retries_left > 0:
    print(f"Checking service... ({retries_left} tries left)")
    retries_left -= 1

print("Done checking")`,
        note: 'If you forget `retries_left -= 1`, the condition stays `True` forever — an **infinite loop**!',
      },
      {
        heading: '2. Stopping Early with `break`',
        body: 'The **`break`** keyword exits the loop immediately, even if the `while` condition is still `True`. It is ideal when you find what you were looking for (like a server coming back online) and want to stop wasting retries.',
        code: `responses = ["down", "down", "ok", "ok"]
attempt = 0

while attempt < len(responses):
    status = responses[attempt]
    attempt += 1
    if status == "ok":
        print(f"Service recovered on attempt {attempt}!")
        break`,
      },
      {
        heading: '3. Skipping One Turn with `continue`',
        body: 'The **`continue`** keyword skips the rest of the current turn and jumps right back to the top of the loop for the next check. It works inside both `while` and `for` loops to ignore blank lines or comments.',
        code: `lines = ["# comment", "", "web-01", "db-01"]

for line in lines:
    if not line or line.startswith("#"):
        continue
    print(f"Monitoring {line}")`,
      },
    ],
    visual: {
      type: 'loop-stepper',
      title: 'Tracing a Countdown Loop',
      caption: 'Press Step to watch `retries_left` count down from 5 to 1 before stopping.',
      data: {
        items: [5, 4, 3, 2, 1],
        threshold: 1,
        varName: 'retries_left',
        counterName: 'attempts',
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting to update the counter inside a `while` loop (or putting `n -= 1` after `continue`)',
        why: 'If `continue` runs before `n -= 1`, `n` never changes and your script freezes in an infinite loop.',
        fix: 'Update the loop variable at the start of the loop body, or make sure every path updates it.',
      },
      {
        mistake: 'Using a `while` loop with a manual index `i = 0` just to walk through a list',
        why: 'It adds boilerplate and creates off-by-one bugs (`<= len(items)` crashes with `IndexError`).',
        fix: 'Use a `for item in items:` loop whenever iterating through a known collection.',
      },
      {
        mistake: 'Confusing `break` and `continue`',
        why: '`break` kills the entire loop immediately; `continue` only skips the rest of the **current** iteration.',
        fix: 'Remember: **break** = leave the building; **continue** = skip this item and move to the next.',
      },
    ],
    interviewTips: [
      'When asked "When would you pick `while` over `for`?", give a concrete ops example: polling a health endpoint until it responds `200 OK` (with a max-retry cap so it never hangs forever).',
      'In a `while True:` retry loop, ALWAYS include a safety counter (`if attempts >= MAX_RETRIES: break`) — interviewers look for defensive guardrails.',
      'Be ready to trace a small `while` loop by hand and state the exact final value of the counter variable after the loop stops.',
    ],
    styleGuide: {
      title: 'Safe, Bounded `while` Loops',
      messyCode: `n = 3
while True:
    print(n)
    n = n - 1
    if n == 0:
        break`,
      cleanCode: `retries_left = 3

while retries_left > 0:
    print(retries_left)
    retries_left -= 1`,
      whyBetter:
        'Putting the stopping rule (`retries_left > 0`) directly in the `while` header makes the exit condition visible at a glance and safely handles `0` or negative starting values.',
      rules: [
        'Put the stop condition in `while condition:` whenever possible instead of `while True:`.',
        'Always cap retry loops with a `MAX_RETRIES` limit so scripts never hang forever.',
        'Use `continue` at the top of a loop to skip blank or comment lines cleanly.',
        'Prefer `for` over `while` whenever you are looping over a list or fixed count.',
      ],
    },
    practiceQuestionIds: ['py-19'],
  },

  // ===================== 8. LISTS, INDEXING & SLICING =====================
  {
    id: 'kb-py-lists',
    track: 'python',
    topicGroupId: 'data-structures',
    title: 'Lists, Indexing & Slicing',
    subtitle: 'Store ordered items, grab single items or slices, and add or sort values cleanly.',
    readMinutes: 5,
    mentalModel:
      'Think of a Python list like a row of numbered lockers starting at **locker `0`**. Positive numbers count from the left (`0, 1, 2...`), and negative numbers count backward from the right (`-1` is always the very last locker).',
    sections: [
      {
        heading: '1. Creating Lists & Indexing (`0` and `-1`)',
        body: 'Lists use square brackets `[...]` and keep items in the exact order you add them. Because indexing starts at **`0`**, the first item is `servers[0]` and the last item is **`servers[-1]`**. You can change any slot directly because lists are **mutable** (changeable).',
        code: `servers = ["web-01", "db-01", "cache-01"]

print(servers[0])      # "web-01" (first)
print(servers[-1])     # "cache-01" (last)

servers[1] = "db-02"   # update in place
print(len(servers))    # 3`,
      },
      {
        heading: '2. Slicing (`items[start:stop]`)',
        body: 'Slicing pulls out a sub-list without modifying the original. The rule to remember: **`start` is included, `stop` is NOT included**. Leave `start` blank to begin at `0` (`[:3]` = first 3 items), or leave `stop` blank to go to the end (`[-2:]` = last 2 items).',
        code: `tasks = ["backup", "patch", "test", "deploy", "monitor"]

first_three = tasks[:3]    # ['backup', 'patch', 'test']
last_two = tasks[-2:]      # ['deploy', 'monitor']
middle = tasks[1:4]        # ['patch', 'test', 'deploy']`,
        note: 'Quick check: the length of `items[a:b]` is always `b - a` (when both are inside the list).',
      },
      {
        heading: '3. Adding Items & Built-in Helpers (`len`, `sum`, `min`, `max`)',
        body: 'Use **`.append(item)`** to add one item to the end of a list, or **`.extend(other_list)`** to add several items at once. Built-in functions like `len()`, `sum()`, `min()`, and `max()` summarize numeric lists in one line.',
        code: `latencies_ms = [42, 38, 55]
latencies_ms.append(49)

avg_ms = sum(latencies_ms) / len(latencies_ms)
print(f"Avg: {avg_ms}ms, Peak: {max(latencies_ms)}ms")`,
      },
      {
        heading: '4. `.sort()` vs `sorted()`',
        body: 'Both arrange items from smallest to largest (or A to Z), with one huge difference: **`tags.sort()`** modifies the list **in place** and returns `None`. **`sorted(tags)`** leaves the original list untouched and returns a **brand-new sorted list**.',
        code: `tags = ["sql", "linux", "python"]

# Option A: sort in place (returns None!)
tags.sort()
print(tags)                      # ['linux', 'python', 'sql']

# Option B: keep original, get a new sorted list
nums = [40, 10, 90]
top_first = sorted(nums, reverse=True)
print(top_first)                 # [90, 40, 10]`,
      },
    ],
    visual: {
      type: 'list-indices',
      title: 'Interactive List Index & Slice Explorer',
      caption: 'Adjust `start` and `stop` to see which indexed lockers fall inside `items[start:stop]`.',
      data: {
        items: ['backup', 'patch', 'test', 'deploy', 'monitor'],
        defaultStart: 0,
        defaultEnd: 3,
      },
    },
    gotchas: [
      {
        mistake: 'Writing `tags = tags.sort()` or `tags = tags.append("py")`',
        why: 'Both `.sort()` and `.append()` modify the list in place and return `None` — so assigning them wipes your variable to `None`!',
        fix: 'Call `tags.sort()` on its own line, OR use `tags = sorted(tags)`.',
      },
      {
        mistake: 'Trying to grab the first 3 items with `tasks[0:2]`',
        why: 'The stop index is exclusive, so `tasks[0:2]` only grabs indexes `0` and `1` (2 items).',
        fix: 'Use `tasks[:3]` to grab indexes `0`, `1`, and `2`.',
      },
      {
        mistake: 'Accessing `servers[len(servers)]`',
        why: 'A 3-item list only has indexes `0`, `1`, and `2`, so index `3` crashes with `IndexError`.',
        fix: 'Use `servers[-1]` to safely grab the last item.',
      },
    ],
    interviewTips: [
      'Know `.sort()` vs `sorted()` cold — interviewers frequently ask why `x = my_list.sort()` prints `None`.',
      'Mention `sorted(servers, key=lambda s: s["cpu"], reverse=True)` to show you know how to sort a list of dictionaries by a specific field.',
      'Use `items[-1]` instead of `items[len(items) - 1]` — it is cleaner and more Pythonic.',
    ],
    styleGuide: {
      title: 'Clean List Manipulation',
      messyCode: `nums = [80, 90, 100, 70]
total = 0
for i in range(len(nums)):
    total = total + nums[i]
avg = total / 4
last = nums[len(nums) - 1]`,
      cleanCode: `nums = [80, 90, 100, 70]
avg = sum(nums) / len(nums)
last = nums[-1]`,
      whyBetter:
        'Built-ins `sum()` and `len()` replace manual loops and hardcoded counts like `4`, and `nums[-1]` grabs the last element cleanly.',
      rules: [
        'Use built-ins (`sum`, `len`, `min`, `max`) instead of writing manual accumulation loops.',
        'Use `items[:3]` and `items[-1]` instead of `items[0:3]` and `items[len(items) - 1]`.',
        'Never assign the return value of `.append()` or `.sort()`.',
        'Use `sorted(items)` when you do not want to mutate the caller’s list.',
      ],
    },
    practiceQuestionIds: ['py-4', 'py-9', 'py-10'],
  },

  // ===================== 9. LIST COMPREHENSIONS =====================
  {
    id: 'kb-py-comprehensions',
    track: 'python',
    topicGroupId: 'data-structures',
    title: 'List Comprehensions',
    subtitle: 'Filter and transform lists in one clean, readable Python expression.',
    readMinutes: 4,
    mentalModel:
      'Think of a list comprehension like a factory assembly line inside square brackets `[...]`: items enter on the right (`for item in items`), pass through an optional quality inspector (`if condition`), and get shaped on the left (`result`).',
    sections: [
      {
        heading: '1. Transforming Every Item',
        body: 'The pattern `[expression for item in items]` replaces the 3-line "create empty list → loop → append" pattern. Every item from the input list gets transformed into one item in the new list.',
        code: `raw_hosts = ["  WEB-01 ", " DB-01", "CACHE-01  "]

# One-line transform
clean_hosts = [h.strip().lower() for h in raw_hosts]
print(clean_hosts)   # ['web-01', 'db-01', 'cache-01']`,
      },
      {
        heading: '2. Filtering with `if`',
        body: 'Add `if condition` at the end to keep only the items that pass your test. This is the exact same logic as an `if` block inside a `for` loop, just tighter and faster.',
        code: `cpu_values = [42, 91, 68, 88, 95]

alerts = [c for c in cpu_values if c >= 80]
print(alerts)        # [91, 88, 95]`,
      },
      {
        heading: '3. Transforming + Filtering Dictionaries Together',
        body: 'In real support scripts, you often have a list of server dictionaries and want just the hostnames of unhealthy servers. List comprehensions handle both filtering and extracting a field cleanly.',
        code: `servers = [
    {"host": "web-01", "cpu": 40},
    {"host": "db-01", "cpu": 92},
    {"host": "api-02", "cpu": 88},
]

overloaded = [s["host"] for s in servers if s.get("cpu", 0) > 85]
print(overloaded)    # ['db-01', 'api-02']`,
        note: 'If a comprehension gets longer than ~80 characters or needs nested loops, switch back to a normal `for` loop — readability always wins.',
      },
    ],
    visual: {
      type: 'loop-stepper',
      title: 'How `[c for c in cpu_values if c >= 80]` Filters',
      caption: 'Press Play to watch each CPU reading get checked and kept only when `>= 80`.',
      data: {
        items: [42, 91, 68, 88, 95],
        threshold: 80,
        varName: 'cpu',
        counterName: 'kept_in_list',
      },
    },
    gotchas: [
      {
        mistake: 'Using a list comprehension just to call `print()`: `[print(x) for x in hosts]`',
        why: 'That builds a pointless list of `[None, None, None]` in memory just to throw it away.',
        fix: 'Use a normal `for host in hosts: print(host)` loop for side effects like printing or writing files.',
      },
      {
        mistake: 'Putting `if ... else ...` at the end: `[x for x in nums if x > 0 else 0]`',
        why: 'A filtering `if` (no `else`) goes at the **end**, whereas a value-choosing `if/else` goes at the **front**.',
        fix: 'Write `[x if x > 0 else 0 for x in nums]` when you need an `else`.',
      },
      {
        mistake: 'Cramming 3 nested loops and complex math into one unreadable line',
        why: 'Clever one-liners are hard to debug under interview or incident pressure.',
        fix: 'If it feels cramped, write a clear multi-line `for` loop — interviewers prefer clarity over cleverness.',
      },
    ],
    interviewTips: [
      'A clean single-filter comprehension like `[s["host"] for s in servers if s.get("cpu", 0) > 85]` immediately signals fluent Python.',
      'Know when NOT to use one: if you need `try/except`, multiple statements, or early `break`, use a regular `for` loop.',
      'Bonus tip: swapping `[...]` for `(...)` inside `sum(x for x in nums if x > 0)` avoids building a temporary list in memory (a **generator expression**).',
    ],
    styleGuide: {
      title: 'Readable List Comprehensions',
      messyCode: `res = []
for i in range(len(servers)):
    if servers[i].get("cpu", 0) > 85:
        res.append(servers[i]["host"])`,
      cleanCode: `overloaded_hosts = [
    srv["host"]
    for srv in servers
    if srv.get("cpu", 0) > 85
]`,
      whyBetter:
        'Breaking a slightly longer comprehension across 3 indented lines keeps it effortless to read while eliminating `range(len(...))` and manual `.append()` boilerplate.',
      rules: [
        'Use comprehensions for simple map/filter transforms that build a new list.',
        'Break longer comprehensions across lines (expression / `for` / `if`) for easy reading.',
        'Never use a comprehension solely for side effects like `print()` or `.write()`.',
        'Drop back to a regular `for` loop if logic needs multiple steps or error handling.',
      ],
    },
    practiceQuestionIds: ['py-11', 'py-26'],
  },

  // ===================== 10. TUPLES & UNPACKING =====================
  {
    id: 'kb-py-tuples',
    track: 'python',
    topicGroupId: 'data-structures',
    title: 'Tuples & Unpacking',
    subtitle: 'Group fixed values safely in tuples and unpack them into named variables in one line.',
    readMinutes: 3,
    mentalModel:
      'Think of a **list** as a whiteboard you can erase and add to, and a **tuple** as a laminated ID card: once printed (`("web-01", 443)`), the fields stay locked in place so nothing can accidentally alter them.',
    sections: [
      {
        heading: '1. What Is a Tuple?',
        body: 'A **tuple** uses parentheses `(...)` instead of square brackets `[...]`. Like lists, tuples keep order and support indexing (`endpoint[0]`). Unlike lists, tuples are **immutable** — you cannot append, remove, or overwrite slots after creation.',
        code: `endpoint = ("web-01", 443)

print(endpoint[0])    # "web-01"
print(endpoint[1])    # 443
# endpoint[1] = 80    -> TypeError! Tuples cannot be changed`,
        note: 'To make a 1-item tuple, include a trailing comma: `single = ("web-01",)` — without the comma, Python just sees a string in parentheses!',
      },
      {
        heading: '2. Tuple Unpacking (The Real Superpower)',
        body: '**Unpacking** assigns every item in a tuple directly to its own variable in a single readable line. You already use unpacking whenever you loop with `for num, step in enumerate(steps):` or `for key, val in dict.items():`.',
        code: `endpoint = ("web-01", 443)
host, port = endpoint
print(f"Connecting to {host}:{port}")

# Swap two variables cleanly without a temp variable!
primary, backup = "db-01", "db-02"
primary, backup = backup, primary`,
      },
      {
        heading: '3. Returning Multiple Values & Looping Over Pairs',
        body: 'Functions can return two or more values as a tuple, and loops can unpack a list of tuples directly in the `for` header. You can also use `_` for any unpacked slot you want to ignore.',
        code: `endpoints = [
    ("web-01", 443),
    ("db-01", 5432),
    ("redis-01", 6379),
]

for host, port in endpoints:
    print(f"{host} listens on {port}")

# Ignore unused slots with _
host_only, _ = ("api-01", 8080)`,
      },
    ],
    visual: {
      type: 'variable-boxes',
      title: 'How Tuple Unpacking Fills Variables',
      caption: 'Edit `host` or `port` to see how unpacked values flow directly into an endpoint string.',
      data: {
        boxes: [
          { name: 'host', value: '"web-01"', type: 'str' },
          { name: 'port', value: '443', type: 'int' },
        ],
        template: 'host, port = ("web-01", 443)',
        result: 'web-01:443',
      },
    },
    gotchas: [
      {
        mistake: 'Mismatched count when unpacking: `host, port = ("web-01", 443, "https")`',
        why: 'Python requires the exact same number of variables on the left as values on the right, or it raises `ValueError: too many values to unpack`.',
        fix: 'Match the count (`host, port, proto = ...`) or capture extras with `*rest`: `host, *rest = ...`.',
      },
      {
        mistake: 'Writing `ports = (443)` expecting a 1-item tuple',
        why: 'Parentheses alone only group math/expressions — `type((443))` is `int`, not `tuple`.',
        fix: 'Add a trailing comma: `ports = (443,)`.',
      },
    ],
    interviewTips: [
      'When asked "List vs Tuple — what is the difference?", give two crisp points: tuples are **immutable** (safer for fixed records like `(host, port)`) and because they are immutable, tuples can be used as **dictionary keys** or put inside a **set** (lists cannot).',
      'Unpacking `for host, port in endpoints:` instead of `pair[0]` and `pair[1]` makes your interview code immediately clearer to read.',
      'Use `a, b = b, a` if you ever need to swap two values — it is a classic Python idiom.',
    ],
    styleGuide: {
      title: 'Clean Tuple Unpacking',
      messyCode: `endpoints = [("web-01", 443), ("db-01", 5432)]
for item in endpoints:
    print(item[0] + ":" + str(item[1]))`,
      cleanCode: `endpoints = [("web-01", 443), ("db-01", 5432)]

for host, port in endpoints:
    print(f"{host}:{port}")`,
      whyBetter:
        'Unpacking right in the `for` header replaces mysterious `item[0]` and `item[1]` indexes with self-explanatory names (`host`, `port`).',
      rules: [
        'Use tuples for fixed-structure records like `(host, port)` or `(lat, lon)`.',
        'Unpack tuples into named variables instead of using `[0]` and `[1]`.',
        'Use `_` as a placeholder name for unpacked values you intentionally ignore.',
        'Remember the trailing comma `(item,)` for single-item tuples.',
      ],
    },
    practiceQuestionIds: ['py-20', 'py-16'],
  },

  // ===================== 11. SETS & MEMBERSHIP (IN) =====================
  {
    id: 'kb-py-sets',
    track: 'python',
    topicGroupId: 'data-structures',
    title: 'Sets & Membership (in)',
    subtitle: 'Remove duplicates instantly, compare two groups, and check membership at lightning speed.',
    readMinutes: 4,
    mentalModel:
      'Think of a **set** like a VIP guest checklist at a club door: every name appears **at most once**, the order on the clipboard does not matter, and checking "is Maya on the list?" takes one instant glance — even with 100,000 guests.',
    sections: [
      {
        heading: '1. Checking Membership with `in` and `not in`',
        body: 'The **`in`** operator checks whether an item exists inside a list, set, string, or dictionary keys, and returns `True` or `False`. Checking `x in my_list` scans item by item, while **`x in my_set`** jumps straight to the answer in constant time (`O(1)`).',
        code: `admins = {"maya", "noah", "liam"}
user = "maya"

if user in admins:
    print("Access granted")

if "guest" not in admins:
    print("Not an admin")`,
      },
      {
        heading: '2. Removing Duplicates with `set()`',
        body: 'Wrapping any list in `set(...)` automatically drops all duplicates. Use **`.add(item)`** to add one item to a set. To create an empty set, you MUST write **`set()`** — `{}` creates an empty dictionary!',
        code: `ips = ["10.0.0.5", "10.0.0.9", "10.0.0.5", "10.0.0.14"]

unique_ips = set(ips)
print(len(unique_ips))    # 3

seen = set()
seen.add("10.0.0.5")`,
        note: 'Sets do **not** keep order and do **not** support indexing (`unique_ips[0]` raises `TypeError`).',
      },
      {
        heading: '3. Comparing Two Groups (`&`, `|`, `-`)',
        body: 'Sets shine when comparing two server inventories or permission lists: **`-`** finds what is missing (difference), **`&`** finds what is in both (intersection), and **`|`** combines both without duplicates (union).',
        code: `expected = {"web-01", "web-02", "db-01"}
running  = {"web-01", "db-01", "cache-01"}

missing = expected - running     # {'web-02'} (down!)
healthy = expected & running     # {'web-01', 'db-01'}
all_hosts = expected | running   # all 4 unique hosts`,
      },
      {
        heading: '4. Removing Duplicates While Keeping Order',
        body: 'Because `set()` scrambles item order, interviews often ask how to remove duplicates **while preserving first-seen order**. Track a `seen = set()` while appending to a result list, or use the clean shortcut `list(dict.fromkeys(items))`.',
        code: `hosts = ["web-01", "db-01", "web-01", "cache-01"]

# Shortcut in Python 3.7+ (dicts remember insertion order)
ordered_unique = list(dict.fromkeys(hosts))
print(ordered_unique)   # ['web-01', 'db-01', 'cache-01']`,
      },
    ],
    visual: {
      type: 'list-indices',
      title: 'Unique IPs Remaining After `set()`',
      caption: 'Duplicate `"10.0.0.5"` is dropped, leaving 3 unique addresses.',
      data: {
        items: ['10.0.0.5', '10.0.0.9', '10.0.0.14'],
        defaultStart: 0,
        defaultEnd: 3,
      },
    },
    gotchas: [
      {
        mistake: 'Creating an empty set with `seen = {}`',
        why: '`{}` creates an empty **dictionary**, not a set — calling `seen.add("x")` will crash with `AttributeError`.',
        fix: 'Always create an empty set with `seen = set()`.',
      },
      {
        mistake: 'Expecting `list(set(items))` to keep the original order',
        why: 'Sets are unordered, so the output order can change from run to run.',
        fix: 'Use a `seen = set()` loop or `list(dict.fromkeys(items))` when order matters.',
      },
      {
        mistake: 'Checking `if x in huge_list:` inside another loop',
        why: 'Scanning a list inside a loop takes `O(n²)` time and slows down dramatically on big logs.',
        fix: 'Convert the lookup list to a set once (`allowed_set = set(allowed)`) so each lookup is instant `O(1)`.',
      },
    ],
    interviewTips: [
      'Always explain the speed win: checking `ip in blocked_set` is **`O(1)` average** (hash lookup) vs **`O(n)`** for a list.',
      'Set difference (`expected_hosts - active_hosts`) is a killer 1-line answer for "find servers that are missing from monitoring".',
      'If asked to deduplicate **preserving order**, know both patterns: the `seen = set()` loop and `list(dict.fromkeys(items))`.',
    ],
    styleGuide: {
      title: 'Fast, Clean Deduplication & Lookups',
      messyCode: `unique = []
for host in hosts:
    if host not in unique:
        unique.append(host)`,
      cleanCode: `seen = set()
unique = []

for host in hosts:
    if host not in seen:
        seen.add(host)
        unique.append(host)`,
      whyBetter:
        'Checking `host not in unique` scans the whole growing list every time (`O(n²)`). Adding a `seen = set()` makes membership checks instant (`O(1)`) while still preserving exact first-seen order.',
      rules: [
        'Use `set()` — never `{}` — to initialize an empty set.',
        'Convert lookup lists to sets before checking `in` inside a loop.',
        'Use `-`, `&`, and `|` to diff or intersect two collections cleanly.',
        'Use `seen = set()` or `list(dict.fromkeys(...))` when deduplicating in order.',
      ],
    },
    practiceQuestionIds: ['py-14', 'py-15', 'py-30'],
  },

  // ===================== 12. DICTIONARIES =====================
  {
    id: 'kb-py-dicts',
    track: 'python',
    topicGroupId: 'data-structures',
    title: 'Dictionaries',
    subtitle: 'Store key-value pairs, read missing keys safely with `.get()`, loop `.items()`, and count frequencies.',
    readMinutes: 5,
    mentalModel:
      'Think of a dictionary like a phone contacts list: instead of remembering someone is at slot #14, you look them up directly by their **name (key)** and get their **number (value)** instantly.',
    sections: [
      {
        heading: '1. Creating, Reading & Updating Keys',
        body: 'Dictionaries use curly braces `{key: value}`. Keys must be unique (usually strings). You read or update a value with square brackets `d[key]`, and assigning to a new key adds it automatically.',
        code: `server = {"host": "db-01", "cpu": 75, "status": "ok"}

print(server["host"])       # "db-01"
server["cpu"] = 91          # update existing key
server["region"] = "us-east" # add new key`,
      },
      {
        heading: '2. Safe Lookups with `.get(key, default)`',
        body: 'Reading `server["memory"]` crashes with a **`KeyError`** if `"memory"` is missing from a JSON payload. Calling **`server.get("memory", 0)`** never crashes — it returns your fallback (`0`, or `None` if you omit the default).',
        code: `server = {"host": "api-02", "status": "ok"}

# Safe lookup — no KeyError!
cpu = server.get("cpu", 0)
print(f"{server['host']} CPU: {cpu}%")   # api-02 CPU: 0%`,
        note: 'In production scripts reading APIs or logs, `.get()` is one of the best crash-prevention habits you can build.',
      },
      {
        heading: '3. Looping Over Keys and Values with `.items()`',
        body: 'Looping directly over a dict (`for k in d:`) gives only the **keys**. Use **`.items()`** to unpack both key and value cleanly at the same time.',
        code: `services = {"nginx": "running", "postgres": "stopped", "redis": "running"}

for name, state in services.items():
    if state != "running":
        print(f"ALERT: {name} is {state}")`,
      },
      {
        heading: '4. The #1 Interview Pattern: Counting Frequencies',
        body: 'Combining a loop with `counts[item] = counts.get(item, 0) + 1` tallies words, HTTP status codes, or failed-login IPs in 3 lines. Then **`max(counts, key=counts.get)`** finds the key with the highest count.',
        code: `ips = ["10.0.0.5", "10.0.0.9", "10.0.0.5", "10.0.0.5"]
counts = {}

for ip in ips:
    counts[ip] = counts.get(ip, 0) + 1

top_ip = max(counts, key=counts.get)
print(f"Top IP: {top_ip} ({counts[top_ip]} hits)")  # 10.0.0.5 (3 hits)`,
      },
    ],
    visual: {
      type: 'dict-lookup',
      title: 'Instant Key-to-Value Dictionary Lookup',
      caption: 'Click any server hostname (key) to trace how Python jumps straight to its CPU value.',
      data: {
        name: 'server_cpu',
        entries: [
          { key: '"web-01"', value: '42' },
          { key: '"db-01"', value: '91' },
          { key: '"cache-01"', value: '18' },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Accessing `record["cpu"]` directly on external JSON where `"cpu"` might be absent',
        why: 'Missing keys raise `KeyError` and crash the entire script.',
        fix: 'Use `record.get("cpu", 0)` whenever a key might be missing.',
      },
      {
        mistake: 'Writing `counts[word] = 1` instead of adding to the existing count',
        why: 'That overwrites the tally back to `1` every time the word appears again.',
        fix: 'Use `counts[word] = counts.get(word, 0) + 1`.',
      },
      {
        mistake: 'Trying to unpack `for k, v in my_dict:` without `.items()`',
        why: 'Iterating over a dict directly yields only keys (strings), causing a `ValueError` when unpacking.',
        fix: 'Call `.items()`: `for k, v in my_dict.items():`.',
      },
    ],
    interviewTips: [
      'The frequency counter (`counts[x] = counts.get(x, 0) + 1`) shows up in more support and scripting interviews than almost any other pattern — memorize it!',
      'Mention `collections.Counter(items)` as a standard-library bonus after showing the manual dict approach — `Counter(ips).most_common(1)` does the whole tally in one line.',
      'Be ready to explain that dict lookups are **`O(1)` average** time, and since Python 3.7, dicts preserve insertion order.',
    ],
    styleGuide: {
      title: 'Clean, Crash-Proof Dictionary Code',
      messyCode: `counts = {}
for ip in ips:
    if ip in counts:
        counts[ip] = counts[ip] + 1
    else:
        counts[ip] = 1
for k in counts:
    print(k, counts[k])`,
      cleanCode: `counts = {}
for ip in ips:
    counts[ip] = counts.get(ip, 0) + 1

for ip, total in counts.items():
    print(f"{ip}: {total}")`,
      whyBetter:
        '`.get(ip, 0) + 1` replaces the 4-line `if/else` check with one idiomatic line, and `.items()` avoids looking up `counts[k]` a second time inside the loop.',
      rules: [
        'Use `d.get(key, default)` when reading keys that might not exist.',
        'Use `counts[k] = counts.get(k, 0) + 1` for clean frequency counting.',
        'Use `for key, val in d.items():` when you need both keys and values.',
        'Check key presence with `if key in d:` (never `if key in d.keys():`).',
      ],
    },
    practiceQuestionIds: ['py-5', 'py-12', 'py-25'],
  },

  // ===================== 13. FUNCTIONS, PARAMETERS & RETURN =====================
  {
    id: 'kb-py-functions',
    track: 'python',
    topicGroupId: 'functions-errors',
    title: 'Functions, Parameters & Return',
    subtitle: 'Package reusable logic with clear inputs, default values, safe edge cases, and `return`.',
    readMinutes: 5,
    mentalModel:
      'Think of a function like a vending machine: you feed in **inputs (arguments)** at the top, the hidden steps run inside, and the finished result drops out the tray via **`return`**. Without `return`, the tray is empty (`None`).',
    sections: [
      {
        heading: '1. Defining a Function with `def` and `return`',
        body: 'Start with `def`, a clear verb-first name in `snake_case`, and parameters in parentheses. Use **`return`** to hand the answer back to the caller so it can be saved, tested, or passed to another function. Avoid only calling `print()` inside helper functions.',
        code: `def apply_discount(price, percent):
    return price - (price * percent / 100)

final_price = apply_discount(100, 20)
print(final_price)   # 80.0`,
        note: 'As soon as Python hits `return`, the function stops immediately and hands back that value.',
      },
      {
        heading: '2. Default Parameters & Keyword Arguments',
        body: 'Give optional parameters a **default value** like `limit=80`. Callers can skip it to use the default, or override it by position or by name (`limit=90`). Keyword arguments make calls self-documenting.',
        code: `def is_overloaded(cpu, limit=80):
    return cpu >= limit

print(is_overloaded(85))            # True (uses default 80)
print(is_overloaded(85, limit=90))  # False (overrides default)`,
      },
      {
        heading: '3. Handling Edge Cases Defensively',
        body: 'Interviewers rarely test only happy-path inputs. Always think: what happens if the input list is **empty `[]`**, a key is **missing**, or a number is **`None`**? Guard against bad values before doing math or comparisons.',
        code: `def get_high_cpu(records, limit=80):
    hits = []
    for rec in records:
        cpu = rec.get("cpu")
        if isinstance(cpu, (int, float)) and cpu >= limit:
            hits.append(rec["host"])
    return hits

print(get_high_cpu([]))  # [] — never crashes`,
      },
    ],
    visual: {
      type: 'function-machine',
      title: 'Inputs → Function → Return Value',
      caption: 'Change `price` or `percent` to watch `apply_discount()` compute and return a new value.',
      data: {
        fnName: 'apply_discount',
        defaultPrice: 100,
        defaultPercent: 20,
      },
    },
    gotchas: [
      {
        mistake: 'Using `print()` instead of `return` inside a function',
        why: 'A function without `return` hands back `None`, so `result = calc(10)` stores `None` and breaks downstream code.',
        fix: 'Use `return result` inside the function, and call `print(...)` outside where you display it.',
      },
      {
        mistake: 'Using a mutable default argument like `def add_tag(tag, tags=[]):`',
        why: 'Python creates that default list **once** when the function is defined, so every call secretly shares and mutates the same list!',
        fix: 'Default to `None` and create a fresh list inside: `if tags is None: tags = []`.',
      },
      {
        mistake: 'Comparing `None >= 80` when a dictionary key holds `None`',
        why: 'Python 3 raises `TypeError` if you compare `None` with a number using `<` or `>=`.',
        fix: 'Check `if cpu is not None and cpu >= limit:` (or `isinstance(cpu, (int, float))`).',
      },
    ],
    interviewTips: [
      'Before coding a function in an interview, say out loud: "Let me check edge cases — empty list, missing keys, and `None` values." Interviewers love hearing this.',
      'Know the classic `def f(items=[]):` mutable-default trap — it is one of the most common Python trivia questions.',
      'Keep each function focused on **one clear job** with a verb-first name (`parse_logs`, `get_high_cpu`, `safe_divide`).',
    ],
    styleGuide: {
      title: 'Clean, Reusable Functions',
      messyCode: `def f(d, l=80):
    r = []
    for x in d:
        if x["cpu"] >= l:
            r.append(x["host"])
    print(r)`,
      cleanCode: `def get_high_cpu(records, limit=80):
    hits = []
    for record in records:
        cpu = record.get("cpu")
        if isinstance(cpu, (int, float)) and cpu >= limit:
            hits.append(record["host"])
    return hits`,
      whyBetter:
        'A descriptive verb-first name (`get_high_cpu`), readable parameter names, defensive `isinstance` guards against `None`/missing keys, and `return` instead of `print` make this function production-ready.',
      rules: [
        'Name functions with clear action verbs in `snake_case` (`get_high_cpu`, `parse_csv`).',
        'Return results instead of printing inside computation functions.',
        'Never use `[]` or `{}` as a default parameter value — use `None` instead.',
        'Guard against empty inputs, missing keys, and `None` values.',
      ],
    },
    practiceQuestionIds: ['py-6', 'py-29'],
  },

  // ===================== 14. ERROR HANDLING =====================
  {
    id: 'kb-py-errors',
    track: 'python',
    topicGroupId: 'functions-errors',
    title: 'Error Handling (try / except)',
    subtitle: 'Catch expected runtime errors cleanly so one bad line never crashes your whole script.',
    readMinutes: 4,
    mentalModel:
      'Think of `try / except` like a safety net under a tightrope walker: put only the risky step on the wire (`try`), catch the specific slip you expect (`except ValueError`), and use `finally` for cleanup that must happen either way.',
    sections: [
      {
        heading: '1. Catching Specific Exceptions (`try` / `except`)',
        body: 'Put risky code inside `try:`, and name the **exact error type** you expect inside `except`. Common exceptions you will meet in ops scripts are `ZeroDivisionError`, `ValueError` (bad number conversion), `KeyError` (missing dict key), and `FileNotFoundError`.',
        code: `def safe_divide(total, count):
    try:
        return total / count
    except ZeroDivisionError:
        return 0

print(safe_divide(100, 4))   # 25.0
print(safe_divide(100, 0))   # 0 (no crash!)`,
      },
      {
        heading: '2. Handling Bad Data & Inspecting the Error (`as err`)',
        body: 'You can catch more than one exception type, and capture the error message with `as err` so you can log **why** something failed instead of failing silently.',
        code: `raw_values = ["42", "N/A", "88"]
parsed = []

for val in raw_values:
    try:
        parsed.append(int(val))
    except ValueError as err:
        print(f"Skipping bad value {val!r}: {err}")

print(parsed)   # [42, 88]`,
      },
      {
        heading: '3. `else` and `finally`',
        body: 'An optional **`else:`** block runs only if `try` succeeded with zero errors. An optional **`finally:`** block **always** runs at the end — whether an error happened or not — which makes it ideal for closing connections or releasing locks.',
        code: `try:
    with open("config.txt", "r") as f:
        data = f.read()
except FileNotFoundError:
    print("Config missing — using defaults")
    data = ""
else:
    print("Config loaded cleanly")
finally:
    print("Startup check complete")`,
      },
    ],
    visual: {
      type: 'flow-branch',
      title: 'How `try / except` Catches Division by Zero',
      caption: 'Slide `divisor` down to `0` to see execution jump into the `except ZeroDivisionError` branch.',
      data: {
        variable: 'divisor',
        min: 0,
        max: 5,
        initial: 0,
        threshold: 1,
        conditionLabel: 'divisor < 1 (hits 0)',
        trueBranch: 'except ZeroDivisionError → return 0',
        falseBranch: 'try → return total / divisor',
      },
    },
    gotchas: [
      {
        mistake: 'Writing a bare `except:` with `pass`',
        why: 'Bare `except:` catches EVERYTHING — including typos (`NameError`) and even `Ctrl+C` (`KeyboardInterrupt`), hiding real bugs silently!',
        fix: 'Always name the specific exception (like `except ValueError:`) and log or handle it cleanly.',
      },
      {
        mistake: 'Wrapping 50 lines of code inside one giant `try:` block',
        why: 'When an error happens, you cannot tell which line caused it, and unrelated bugs get swallowed.',
        fix: 'Keep the `try:` block tiny — wrap only the 1-3 lines that can actually raise that error.',
      },
      {
        mistake: 'Using `try/except` where a simple check is cleaner (like dict lookups)',
        why: 'Catching `KeyError` around `d["cpu"]` is noisier than a single `.get("cpu", 0)` call.',
        fix: 'Use `.get()` for optional dict keys, and reserve `try/except` for file I/O, parsing, or division.',
      },
    ],
    interviewTips: [
      'Never write bare `except:` in an interview — naming `ZeroDivisionError`, `FileNotFoundError`, or `ValueError` shows production discipline.',
      'Be ready to explain what `finally` is for: cleanup that **must** run whether the `try` block succeeded or raised an exception.',
      'If writing a library function where bad input should NOT be hidden, mention you can `raise ValueError("limit must be positive")` explicitly.',
    ],
    styleGuide: {
      title: 'Clean, Targeted Error Handling',
      messyCode: `def parse_port(raw):
    try:
        p = int(raw.strip())
        return p
    except:
        pass`,
      cleanCode: `def parse_port(raw, default=80):
    try:
        return int(raw.strip())
    except (ValueError, AttributeError):
        return default`,
      whyBetter:
        'Catching exact exceptions (`ValueError`, `AttributeError`) avoids hiding real code bugs, and returning an explicit `default` prevents mysterious `None` return values.',
      rules: [
        'Always catch specific exception types — never bare `except:`.',
        'Never swallow errors silently with `except: pass` — log or return a clear fallback.',
        'Keep `try:` blocks as small and focused as possible.',
        'Use `finally:` for cleanup (or better yet, `with` context managers for files).',
      ],
    },
    practiceQuestionIds: ['py-17', 'py-31', 'py-32', 'py-33'],
  },

  // ===================== 15. FILE HANDLING =====================
  {
    id: 'kb-py-files',
    track: 'python',
    topicGroupId: 'files-stdlib',
    title: 'File Handling & CSVs',
    subtitle: 'Read, write, and append files safely with `with open()` and parse CSV tables with `csv.DictReader`.',
    readMinutes: 5,
    mentalModel:
      'Think of `with open(...) as f:` like a library book with an automatic return chute: as soon as you step out of the indented block — even if an error happens — Python closes the file handle for you.',
    sections: [
      {
        heading: '1. Always Use `with open()` & Know the 3 Modes',
        body: 'Pass the filename and a mode letter to `open()`: **`"r"`** reads an existing file, **`"w"`** creates a new file or **wipes and overwrites** an existing one, and **`"a"`** appends to the end without erasing previous lines.',
        code: `# Write a fresh status file
with open("status.txt", "w", encoding="utf-8") as f:
    f.write("System OK\\n")

# Append a second line safely
with open("status.txt", "a", encoding="utf-8") as f:
    f.write("Backup Complete\\n")

# Read it back
with open("status.txt", "r", encoding="utf-8") as f:
    content = f.read()
print(content)`,
        note: 'Be careful with `"w"` mode — opening an existing log in `"w"` mode erases its contents immediately!',
      },
      {
        heading: '2. Reading Large Log Files Line by Line',
        body: 'Calling `f.read()` loads the entire file into RAM at once, which can crash on a 5 GB server log. Instead, loop directly **`for line in f:`** — Python streams one line at a time using tiny memory. Call `.strip()` to remove the trailing `\\n`.',
        code: `error_count = 0

with open("server.log", "r", encoding="utf-8") as f:
    for line in f:
        clean_line = line.strip()
        if "ERROR" in clean_line:
            error_count += 1

print(f"Total errors: {error_count}")`,
      },
      {
        heading: '3. Parsing CSV Tables with `csv.DictReader`',
        body: 'Never parse real CSV files with `.split(",")` when Python’s built-in **`csv.DictReader`** turns every row into a clean dictionary keyed by column header. Remember: **all CSV values arrive as strings**, so convert numbers with `int()` or `float()`.',
        code: `import csv

totals = {}
with open("disks.csv", "r", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        env = row["env"]
        totals[env] = totals.get(env, 0) + int(row["used_gb"])

print(totals)   # e.g. {'prod': 205, 'dev': 40}`,
        note: 'To test `csv.DictReader` on an in-memory string (common in interviews), wrap the string in `io.StringIO(csv_text)`.',
      },
    ],
    visual: {
      type: 'variable-boxes',
      title: 'Writing a File Safely with `with open()`',
      caption: 'Edit the filename or message to see what gets saved inside the `with` block.',
      data: {
        boxes: [
          { name: 'filename', value: '"status.txt"', type: 'str' },
          { name: 'message', value: '"System OK"', type: 'str' },
        ],
        template: 'with open(filename, "w") as f: f.write(message)',
        result: 'Saved "System OK" to status.txt',
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting `int()` when summing a column from `csv.DictReader`',
        why: 'CSV columns are always strings (`"120"`), so adding them gives `"12085"` or crashes with `TypeError` against `0`.',
        fix: 'Convert numeric columns right away: `int(row["used_gb"])`.',
      },
      {
        mistake: 'Opening an existing log in `"w"` mode when you meant to add a line',
        why: '`"w"` truncates (erases) the file to zero bytes the moment it opens.',
        fix: 'Use `"a"` (append) mode whenever you want to keep existing file content.',
      },
      {
        mistake: 'Calling `f = open("log.txt")` without `with` and forgetting `f.close()`',
        why: 'Leaked file handles can lock files on Windows or hit the OS open-file limit in long-running scripts.',
        fix: 'Always use `with open(...) as f:` — Python closes the file automatically.',
      },
    ],
    interviewTips: [
      'When asked how to process a huge 10 GB log file in Python, immediately answer: "Stream it line by line with `for line in f:` inside `with open(...)` so memory stays `O(1)`."',
      'Always reach for `csv.DictReader` over `.split(",")` for CSV data — it handles header names and quoted commas automatically.',
      'Wrap file opens in `try / except FileNotFoundError:` when the file path comes from user input or CLI arguments.',
    ],
    styleGuide: {
      title: 'Clean File & CSV Processing',
      messyCode: `f = open("disks.csv")
lines = f.read().split("\\n")
total = 0
for i in range(1, len(lines)):
    cols = lines[i].split(",")
    total += int(cols[2])
f.close()`,
      cleanCode: `import csv

total_gb = 0
with open("disks.csv", "r", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        total_gb += int(row["used_gb"])`,
      whyBetter:
        '`with open()` guarantees the file closes, streaming avoids loading the whole file into memory, and `csv.DictReader` reads `"used_gb"` by column name instead of fragile index `cols[2]`.',
      rules: [
        'Always open files using `with open(...) as f:` — never manual `open()` / `close()`.',
        'Iterate `for line in f:` instead of `f.read().splitlines()` on large files.',
        'Use `csv.DictReader` for CSV files and convert numeric columns with `int()`/`float()`.',
        'Double-check `"w"` (overwrite) vs `"a"` (append) before writing to files.',
      ],
    },
    practiceQuestionIds: ['py-21', 'py-25', 'py-28'],
  },

  // ===================== 16. JSON & RE STANDARD LIBRARY =====================
  {
    id: 'kb-py-json-regex',
    track: 'python',
    topicGroupId: 'files-stdlib',
    title: 'json & re Standard Library',
    subtitle: 'Parse API payloads with `json` and pull structured patterns out of messy text with `re`.',
    readMinutes: 5,
    mentalModel:
      'Think of `json` as a translator between web API text and Python dictionaries/lists. Think of `re` (regular expressions) as a smart highlighter that finds every match to a pattern (like `ERR-503` or an IP address) inside free-form logs.',
    sections: [
      {
        heading: '1. Parsing & Creating JSON (`loads` / `dumps`)',
        body: 'The built-in `json` module converts between JSON text and Python dicts/lists. Remember the **`s`** stands for **string**: **`json.loads(text)`** parses a JSON string into Python data, and **`json.dumps(obj)`** turns Python data back into a JSON string. Notice JSON `true`/`false`/`null` automatically become Python `True`/`False`/`None`.',
        code: `import json

raw = '{"host": "db-01", "cpu": 92, "active": true}'
server = json.loads(raw)

print(server["host"])             # "db-01"
print(server["active"] is True)   # True

# Convert back to pretty JSON string
pretty = json.dumps(server, indent=2)
print(pretty)`,
        note: 'Reading or writing a JSON **file** directly? Drop the `s`: use `json.load(f)` and `json.dump(obj, f)`.',
      },
      {
        heading: '2. Auditing Nested JSON Payloads Safely',
        body: 'Real API responses are often a list of dictionaries where some keys are missing. Combine `json.loads()` with `.get(key, default)` so missing fields never crash your audit script.',
        code: `import json

payload = '[{"host": "db-01", "cpu": 92}, {"host": "api-02"}]'
servers = json.loads(payload)

alerts = [s["host"] for s in servers if s.get("cpu", 0) > 85]
print(alerts)   # ['db-01']`,
      },
      {
        heading: '3. Extracting Patterns with `re.findall()`',
        body: 'The built-in `re` module searches text for patterns. Always prefix regex patterns with **`r"..."`** (a **raw string**) so backslashes like `\\d` are passed straight to the regex engine. Key building blocks: `\\d` = digit, `+` = one or more, `\\w` = word character.',
        code: `import re

note = "Gateway saw ERR-503 then ERR-104; retry hit ERR-503."
codes = re.findall(r"ERR-\\d+", note)
print(codes)                  # ['ERR-503', 'ERR-104', 'ERR-503']

unique_sorted = sorted(set(codes))
print(unique_sorted)          # ['ERR-104', 'ERR-503']`,
      },
      {
        heading: '4. `re.search()` vs `re.findall()` vs `re.sub()`',
        body: 'Use **`re.findall()`** to get a list of **all** matches, **`re.search()`** to find just the **first** match (check `if match:` before reading `match.group()`), and **`re.sub()`** to find-and-replace patterns (great for redacting secrets in logs).',
        code: `import re

line = "User login failed from 192.168.1.44"
match = re.search(r"\\d+\\.\\d+\\.\\d+\\.\\d+", line)
if match:
    print(f"Found IP: {match.group()}")

# Redact digits in a ticket note
masked = re.sub(r"\\d+", "X", "Token 98421 expired")
print(masked)   # "Token X expired"`,
      },
    ],
    visual: {
      type: 'dict-lookup',
      title: 'JSON String Parsed Into a Python Dict',
      caption: 'Click any key to inspect the Python values produced by `json.loads()`.',
      data: {
        name: 'server',
        entries: [
          { key: '"host"', value: '"db-01"' },
          { key: '"cpu"', value: '92' },
          { key: '"active"', value: 'True' },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Confusing `json.load()` (for files) with `json.loads()` (for strings)',
        why: 'Calling `json.load(raw_string)` crashes with `AttributeError: str object has no attribute read`.',
        fix: 'Remember: the **`s`** in `loads` / `dumps` stands for **string**.',
      },
      {
        mistake: 'Calling `re.search(...).group()` without checking if a match was found',
        why: 'When no match exists, `re.search()` returns `None`, so `.group()` crashes with `AttributeError`.',
        fix: 'Save `match = re.search(...)` and check `if match:` before calling `match.group()`.',
      },
      {
        mistake: 'Forgetting the raw string prefix `r"..."` on regex patterns like `"\\d+"`',
        why: 'Without `r`, Python interprets backslashes like `\\b` or `\\n` before `re` ever sees them.',
        fix: 'Always write regex patterns as raw strings: `r"ERR-\\d+"`.',
      },
    ],
    interviewTips: [
      'When parsing JSON from an API or file, mention catching `json.JSONDecodeError` in case the payload is truncated or malformed.',
      'Combine `sorted(set(re.findall(r"ERR-\\d+", text)))` to extract, deduplicate, and sort codes in one clean expression.',
      'In regex, remember `.` matches ANY character — to match a literal dot in an IP address, escape it as `\\.` inside a raw string `r"\\."`.',
    ],
    styleGuide: {
      title: 'Clean JSON & Regex Parsing',
      messyCode: `import json, re
d = json.loads(raw)
for s in d:
    if s["cpu"] > 85:
        print(s["host"])
m = re.search("ERR-\\d+", note).group()`,
      cleanCode: `import json
import re

servers = json.loads(raw)
alerts = [s["host"] for s in servers if s.get("cpu", 0) > 85]

match = re.search(r"ERR-\\d+", note)
first_code = match.group() if match else None`,
      whyBetter:
        'Separate imports follow PEP 8, `.get("cpu", 0)` prevents crashes on incomplete JSON objects, raw string `r"..."` protects regex escapes, and guarding `if match` avoids `NoneType` crashes.',
      rules: [
        'Use `json.loads()`/`dumps()` for strings and `json.load()`/`dump()` for files.',
        'Always use `.get(key, default)` when reading keys from parsed JSON.',
        'Always write regex patterns with a raw string prefix `r"..."`.',
        'Check `if match:` before calling `match.group()` on `re.search()`.',
      ],
    },
    practiceQuestionIds: ['py-18', 'py-26', 'py-27'],
  },

  // ===================== 17. OOP: CLASSES, __INIT__, METHODS & __STR__ =====================
  {
    id: 'kb-py-oop-classes',
    track: 'python',
    topicGroupId: 'oop',
    title: 'OOP: Classes, __init__, Methods & __str__',
    subtitle: 'Bundle related data and actions together into reusable blueprints called classes.',
    readMinutes: 5,
    mentalModel:
      'Think of a **`class`** like a factory blueprint for a `Server`, and each **object (instance)** you create from it (`web = Server("web-01")`, `db = Server("db-01")`) is an actual machine built from that blueprint, each holding its own name, IP, and on/off switch.',
    sections: [
      {
        heading: '1. Creating a Class & `__init__`',
        body: 'Define a class with `class Name:` using **`PascalCase`** (capitalized words). **`__init__`** is a special setup method that runs automatically every time you create a new object. **`self`** simply means "this specific object" — setting `self.name = name` attaches `name` onto that object.',
        code: `class Server:
    def __init__(self, name, ip):
        self.name = name
        self.ip = ip
        self.running = False

web = Server("web-01", "10.0.0.5")
print(f"{web.name} ({web.ip})")   # web-01 (10.0.0.5)`,
        note: 'You define `self` as the first parameter in every method, but you do **not** pass `self` when calling the method — Python fills it in automatically.',
      },
      {
        heading: '2. Adding Behavior with Methods',
        body: 'A **method** is just a function living inside a class. Because it receives `self`, it can read or update that object’s own state (like turning a server on or off).',
        code: `class Server:
    def __init__(self, name):
        self.name = name
        self.running = False

    def start(self):
        self.running = True

    def stop(self):
        self.running = False

db = Server("db-01")
db.start()
print(db.running)   # True`,
      },
      {
        heading: '3. Friendly Printing with `__str__`',
        body: 'By default, `print(db)` outputs something ugly like `<__main__.Server object at 0x01A2>`. Defining **`__str__(self)`** lets you return a clean human-readable string whenever someone runs `print(db)` or `str(db)`.',
        code: `class Server:
    def __init__(self, name):
        self.name = name
        self.running = False

    def start(self):
        self.running = True

    def __str__(self):
        state = "ON" if self.running else "OFF"
        return f"{self.name}: {state}"

db = Server("db-01")
db.start()
print(db)   # db-01: ON`,
      },
    ],
    visual: {
      type: 'dict-lookup',
      title: 'Inside a `Server` Object (`self`)',
      caption: 'Click any attribute stored on `self` to inspect this `Server` instance’s state.',
      data: {
        name: 'db (Server)',
        entries: [
          { key: 'self.name', value: '"db-01"' },
          { key: 'self.ip', value: '"10.0.0.12"' },
          { key: 'self.running', value: 'True' },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting `self` in a method definition: `def start():`',
        why: 'When you call `s.start()`, Python automatically passes `s` as the first argument — without `self`, it crashes with `TypeError: start() takes 0 positional arguments but 1 was given`.',
        fix: 'Always include `self` first: `def start(self):`.',
      },
      {
        mistake: 'Calling `print(...)` inside `__str__` instead of `return`',
        why: '`__str__` MUST return a `str` object — printing inside it returns `None` and causes `TypeError: __str__ returned non-string`.',
        fix: 'Always `return f"{self.name}: {state}"` from `__str__`.',
      },
      {
        mistake: 'Writing `name = name` inside `__init__` instead of `self.name = name`',
        why: 'Without `self.`, `name` is just a temporary local variable that vanishes as soon as `__init__` finishes.',
        fix: 'Attach attributes to the instance with `self.name = name`.',
      },
    ],
    interviewTips: [
      'When asked "What is `self`?", keep it crystal clear: "`self` is a reference to the specific object instance being created or used, so each instance keeps its own separate attributes."',
      'Know the difference between **class vs instance**: a class is the blueprint (`Server`); an instance is a concrete object created from it (`Server("db-01")`).',
      'Mention `__str__` (human-friendly display) and that you should only build a class when bundling state + actions makes code clearer than a plain dict.',
    ],
    styleGuide: {
      title: 'Clean, Idiomatic Python Classes',
      messyCode: `class server:
    def __init__(self, n, i):
        self.n = n; self.i = i; self.r = False
    def go(self):
        self.r = True`,
      cleanCode: `class Server:
    def __init__(self, name, ip):
        self.name = name
        self.ip = ip
        self.running = False

    def start(self):
        self.running = True

    def __str__(self):
        state = "ON" if self.running else "OFF"
        return f"{self.name} ({self.ip}): {state}"`,
      whyBetter:
        '`PascalCase` class naming (`Server`), full attribute words (`name`, `ip`, `running`), one statement per line, a clear action method (`start`), and `__str__` make the class effortless for teammates to use.',
      rules: [
        'Use `PascalCase` for class names (`Server`, `AlertRule`) and `snake_case` for methods/attributes.',
        'Initialize all core attributes inside `__init__` so every instance has a predictable shape.',
        'Always `return` a string from `__str__` (never `print` inside it).',
        'Put one attribute assignment per line — avoid semicolons `;`.',
      ],
    },
    practiceQuestionIds: ['py-22', 'py-23'],
  },

  // ===================== 18. OOP: INHERITANCE & SUPER() =====================
  {
    id: 'kb-py-oop-inheritance',
    track: 'python',
    topicGroupId: 'oop',
    title: 'OOP: Inheritance & super()',
    subtitle: 'Build specialized child classes that reuse and extend a parent class cleanly.',
    readMinutes: 4,
    mentalModel:
      'Think of inheritance like a specialized vehicle: every `WebServer` **is a** `Server` (it already has a `name` and can `.start()`), plus it adds its own extra feature (`port`). You inherit the shared foundation instead of copy-pasting it.',
    sections: [
      {
        heading: '1. Inheriting From a Parent Class',
        body: 'Put the parent class name in parentheses after the child class name: **`class WebServer(Server):`**. The child automatically gets every attribute and method from the parent without repeating a single line of code.',
        code: `class Server:
    def __init__(self, name):
        self.name = name
        self.running = False

    def start(self):
        self.running = True

class DatabaseServer(Server):
    pass   # inherits __init__ and start() automatically!

db = DatabaseServer("pg-01")
db.start()
print(db.name, db.running)   # pg-01 True`,
      },
      {
        heading: '2. Extending `__init__` with `super()`',
        body: 'When a child needs extra attributes (like `port`), define `__init__` on the child and call **`super().__init__(name)`** first. That runs the parent’s setup cleanly, and then you attach the child’s new attributes.',
        code: `class Server:
    def __init__(self, name):
        self.name = name

class WebServer(Server):
    def __init__(self, name, port):
        super().__init__(name)   # reuse Server setup
        self.port = port         # add WebServer-only field

api = WebServer("api-01", 443)
print(f"{api.name}:{api.port}")  # api-01:443`,
        note: 'Notice you do **not** pass `self` inside `super().__init__(name)` — Python handles `self` automatically.',
      },
      {
        heading: '3. Overriding Methods & Checking Types (`isinstance`)',
        body: 'A child class can **override** (replace) a parent method like `__str__` to customize its behavior while keeping the same method name. Use **`isinstance(obj, Class)`** to check types — a `WebServer` is an instance of **both** `WebServer` and `Server`!',
        code: `class Server:
    def __init__(self, name):
        self.name = name

    def __str__(self):
        return self.name

class WebServer(Server):
    def __init__(self, name, port):
        super().__init__(name)
        self.port = port

    def __str__(self):
        return f"{self.name}:{self.port}"

w = WebServer("api-01", 443)
print(w)                          # api-01:443
print(isinstance(w, Server))      # True
print(isinstance(w, WebServer))   # True`,
      },
    ],
    visual: {
      type: 'dict-lookup',
      title: 'Inherited + Added Attributes on `WebServer`',
      caption: '`WebServer` inherits `name` via `super().__init__()` and adds its own `port` and `tls`.',
      data: {
        name: 'api (WebServer → Server)',
        entries: [
          { key: 'self.name (from Server)', value: '"api-01"' },
          { key: 'self.port (WebServer)', value: '443' },
          { key: 'self.tls (WebServer)', value: 'True' },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Overriding `__init__` in a child class and forgetting to call `super().__init__(...)`',
        why: 'If you skip `super().__init__()`, the parent’s setup never runs, so `self.name` or `self.running` will not exist and accessing them raises `AttributeError`.',
        fix: 'Call `super().__init__(...)` as the first line of the child’s `__init__`.',
      },
      {
        mistake: 'Passing `self` to `super()`: `super().__init__(self, name)`',
        why: '`super()` already binds `self` automatically, so passing it again causes a `TypeError` for too many arguments.',
        fix: 'Write `super().__init__(name)` without `self`.',
      },
      {
        mistake: 'Using `type(w) == Server` instead of `isinstance(w, Server)`',
        why: '`type(w) == Server` returns `False` for subclasses like `WebServer`!',
        fix: 'Use `isinstance(w, Server)` so subclasses are recognized properly.',
      },
    ],
    interviewTips: [
      'Explain inheritance with the **"is-a" rule**: `WebServer` **is a** `Server`, so inheritance fits. If a `Server` **has a** `Disk`, store a `Disk` attribute instead (composition) rather than inheriting.',
      'Be ready to explain why `super().__init__()` is better than copying `self.name = name`: if `Server` later adds validation or default fields, every child class inherits the fix automatically.',
      'Know that `isinstance(child, Parent)` is `True`, whereas `isinstance(parent, Child)` is `False`.',
    ],
    styleGuide: {
      title: 'Clean Inheritance With `super()`',
      messyCode: `class WebServer(Server):
    def __init__(self, name, port):
        self.name = name
        self.running = False
        self.port = port`,
      cleanCode: `class WebServer(Server):
    def __init__(self, name, port):
        super().__init__(name)
        self.port = port`,
      whyBetter:
        'Calling `super().__init__(name)` avoids duplicating `Server`’s initialization logic so future updates to `Server` automatically flow down to `WebServer`.',
      rules: [
        'Use inheritance only for genuine "is-a" relationships (`WebServer` is a `Server`).',
        'Always call `super().__init__(...)` when overriding `__init__` in a child class.',
        'Keep inheritance trees shallow (1-2 levels) so code stays easy to trace.',
        'Use `isinstance(obj, Class)` instead of `type(obj) == Class`.',
      ],
    },
    practiceQuestionIds: ['py-24'],
  },
];
