import type { KnowledgeArticle } from '../knowledgeBase';

export const POWERSHELL_ARTICLES: KnowledgeArticle[] = [
  // 1. Variables & Output
  {
    id: 'kb-ps-variables',
    track: 'powershell',
    topicGroupId: 'basics-discovery',
    title: 'Variables & Output',
    subtitle: 'Store server values in `$variables`, format text cleanly, and know when to use `Write-Output` vs `Write-Host`.',
    readMinutes: 4,
    mentalModel:
      'Think of a variable like a labeled storage box with a `$` price tag stuck to the front (`$server`). Double quotes `"..."` are clear glass windows that let you see what is inside the box; single quotes `\'...\'` are solid cardboard that shows the literal label text instead.',
    sections: [
      {
        heading: '1. Creating Variables with `$`',
        body: 'In PowerShell, every variable name starts with a dollar sign (`$`). You assign a value with `=` and PowerShell figures out the data type automatically — text (string), whole number (integer), decimal, or true/false (`$true` / `$false`). Variable names are **case-insensitive**, so `$server` and `$Server` refer to the exact same box.',
        code: `$server = "web-01"
$cpuPercent = 42
$isHealthy = $true

Write-Output $server`,
        note: 'Boolean values in PowerShell always have a dollar sign: `$true` and `$false` (not `True` or `true`).',
      },
      {
        heading: '2. Double Quotes vs Single Quotes',
        body: 'Inside **double quotes** `"..."`, PowerShell replaces `$server` with its stored value. Inside **single quotes** `\'...\'`, PowerShell prints the exact characters you typed without replacing anything. When you want to insert an object property like `$svc.Status` inside double quotes, wrap it in `$()` — called a **subexpression** — so PowerShell evaluates the whole expression first.',
        code: `$server = "web-01"
$status = "Online"

# Double quotes expand variables -> web-01 is Online
Write-Output "$server is $status"

# Single quotes stay literal -> $server is $status
Write-Output '$server is $status'

# Use $() for object properties or math inside strings
$svc = Get-Service -Name "Dhcp"
Write-Output "Service $($svc.Name) is $($svc.Status)"`,
        note: 'Default to single quotes `\'...\'` for plain text, and switch to double quotes `"..."` whenever you want `$variables` to expand.',
      },
      {
        heading: '3. `Write-Output` vs `Write-Host`',
        body: '`Write-Output` sends data down the **pipeline** so the next command, a variable, or a file redirect (`>`) can capture it. `Write-Host` paints text directly onto the screen and sends **nothing** down the pipeline — downstream commands see empty air. Use `Write-Output` for real script results and save `Write-Host` only for colored banners meant purely for human eyes.',
        code: `# Good: Write-Output can be captured or piped
$banner = Write-Output "web-01 is Online"
$banner.ToUpper()

# Trap: Write-Host returns nothing to $msg ($msg stays empty!)
$msg = Write-Host "Checking disk space..." -ForegroundColor Yellow`,
        note: 'In PowerShell, putting a string or variable on its own line (`"$server is $status"`) implicitly calls `Write-Output`, though writing `Write-Output` explicitly makes scripts clearer for beginners.',
      },
    ],
    visual: {
      type: 'variable-boxes',
      title: 'Double-Quote Expansion in PowerShell',
      caption: 'Edit either variable box to watch how `"$server is $status"` updates live.',
      data: {
        boxes: [
          { name: '$server', value: '"web-01"', type: 'string' },
          { name: '$status', value: '"Online"', type: 'string' },
        ],
        template: 'Write-Output "$server is $status"',
        result: 'web-01 is Online',
      },
    },
    gotchas: [
      {
        mistake: 'Using single quotes when trying to print a variable: `Write-Output \'$server is Online\'`',
        why: 'Single quotes disable variable expansion, so the screen prints the literal text `$server is Online` instead of `web-01 is Online`.',
        fix: 'Switch to double quotes: `Write-Output "$server is Online"`.',
      },
      {
        mistake: 'Writing `Write-Output "$svc.Name is running"` without `$()`',
        why: 'PowerShell stops reading the variable name at the dot `.`, so it expands `$svc` and glues the literal word `.Name` onto the end.',
        fix: 'Wrap property lookups in a subexpression: `Write-Output "$($svc.Name) is running"`.',
      },
      {
        mistake: 'Using `Write-Host` to return data from a script or function',
        why: '`Write-Host` bypasses the pipeline, so piping to `Export-Csv`, `Out-File`, or capturing into `$result = ...` produces empty output.',
        fix: 'Use `Write-Output` (or emit an object directly) for any data that might be logged, filtered, or saved.',
      },
    ],
    interviewTips: [
      'When asked **"What is the difference between `Write-Output` and `Write-Host`?"**, answer crisply: "`Write-Output` writes objects to the success pipeline so other commands or variables can consume them; `Write-Host` writes straight to the console screen only, so it cannot be piped or captured."',
      'If asked **"Single quotes vs double quotes in PowerShell?"**, explain that double quotes expand `$variables` and `$()` subexpressions, while single quotes treat everything as literal text (which also prevents accidental `$` expansion in passwords or regexes).',
      'Remember PowerShell is case-insensitive by default — `$hostName` and `$hostname` are the same variable, and built-in automatic variables like `$null`, `$true`, `$false`, and `$env:COMPUTERNAME` should never be overwritten.',
    ],
    styleGuide: {
      title: 'Clean Variables & Readable Output',
      messyCode: `$s="web-01"
$st="Online"
Write-Host ($s + " is " + $st)`,
      cleanCode: `$serverName = "web-01"
$serverStatus = "Online"

Write-Output "$serverName is $serverStatus"`,
      whyBetter:
        'Clear camelCase names explain what each variable holds, spaces around `=` improve scannability, double-quoted interpolation removes clunky `+` concatenation, and `Write-Output` keeps the output pipe-friendly.',
      rules: [
        'Use descriptive variable names (`$serverName`, `$errorCount`) instead of single letters (`$s`, `$x`).',
        'Use `Write-Output` for data and reserve `Write-Host` only for visual status banners.',
        'Use double quotes `"..."` for variable expansion and single quotes `\'...\'` for literal strings.',
        'Wrap property access inside double quotes with `$($obj.Property)`.',
      ],
    },
    practiceQuestionIds: ['ps-1'],
  },

  // 2. Discovery: Get-Command, Get-Help, Get-Member
  {
    id: 'kb-ps-discovery',
    track: 'powershell',
    topicGroupId: 'basics-discovery',
    title: 'Discovery: Get-Command, Get-Help, Get-Member',
    subtitle: 'Find any cmdlet, read real examples, and inspect every object property without memorizing a thing.',
    readMinutes: 4,
    mentalModel:
      'PowerShell comes with a built-in user manual and X-ray machine. **`Get-Command`** is the store directory ("what tools exist?"), **`Get-Help`** is the instruction booklet ("how do I use this tool?"), and **`Get-Member`** is the X-ray ("what parts are inside this object?").',
    sections: [
      {
        heading: '1. Find Any Tool with `Get-Command`',
        body: 'PowerShell commands (called **cmdlets**) follow a strict `Verb-Noun` pattern such as `Get-Service`, `Restart-Service`, or `Test-Path`. If you forget a command name during an outage or interview, search by noun or verb with wildcards (`*`) using `Get-Command`.',
        code: `# Find every command that works with Windows services
Get-Command -Noun Service

# Search by keyword using wildcards
Get-Command *Json*

# List all commands that only inspect (read-only Get verbs)
Get-Command -Verb Get -Noun *Process*`,
        note: 'Sticking to `Get-` cmdlets first guarantees safe, read-only troubleshooting before you touch anything on a server.',
      },
      {
        heading: '2. See Real Usage with `Get-Help`',
        body: 'Instead of hunting through web pages, ask PowerShell how a cmdlet works using `Get-Help`. Adding **`-Examples`** jumps straight to copy-pasteable commands, and **`-Online`** opens the official Microsoft documentation page in your browser.',
        code: `# Read practical examples right in the terminal
Get-Help Get-ChildItem -Examples

# Inspect one specific parameter
Get-Help Select-String -Parameter Pattern

# Open full web docs if you have internet access
Get-Help Get-Process -Online`,
        note: 'Run `Update-Help` once as an administrator on a fresh machine so local help files are populated.',
      },
      {
        heading: '3. X-Ray Any Object with `Get-Member`',
        body: 'What you see on screen when you run `Get-Process` or `Get-Service` is only a small summary table — most objects have dozens of hidden properties. Pipe any command into **`Get-Member`** to see its exact type name, every **Property** (data you can read), and every **Method** (action you can call).',
        code: `# List all properties and methods on process objects
Get-Process | Get-Member

# Show only data properties (hide methods)
Get-Service | Get-Member -MemberType Property

# Inspect a single file object's available fields
Get-Item "C:\\Logs\\app.log" | Get-Member`,
        note: 'When `Where-Object` fails because you guessed `.Size` instead of `.Length`, `Get-Member` gives you the exact spelling in two seconds.',
      },
    ],
    visual: {
      type: 'dict-lookup',
      title: 'X-Raying a Process Object with Get-Member',
      caption: 'Click any discovered property to see the data type `Get-Member` reports for it.',
      data: {
        name: 'Process Object',
        entries: [
          { key: 'Name', value: 'String' },
          { key: 'CPU', value: 'Double' },
          { key: 'MemoryMB', value: 'Double' },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Assuming table column headers on screen are always the real property names',
        why: 'PowerShell formatting views sometimes shorten headers (for example, displaying `WS(K)` when the real property is `WorkingSet64`).',
        fix: 'Pipe the command to `Get-Member` (or `Select-Object -First 1 | Format-List *`) to verify the exact property name.',
      },
      {
        mistake: 'Running `Get-Member` with no piped input: `Get-Member Get-Process`',
        why: '`Get-Member` inspects the **output objects** of a command, not the command name itself.',
        fix: 'Always pipe the command into it: `Get-Process | Get-Member`.',
      },
      {
        mistake: 'Trying to memorize hundreds of cmdlet flags instead of checking `Get-Help`',
        why: 'Even senior Windows engineers do not memorize every flag — guessing wrong parameters wastes time during incidents.',
        fix: 'Use `Get-Help <Cmdlet> -Examples` and Tab-completion (`Get-Process -<Tab>`) to get exact flags fast.',
      },
    ],
    interviewTips: [
      'A classic interview question is **"You land on an unfamiliar Windows server with no Google — how do you figure out what cmdlets and properties exist?"** Name the **Discovery Triad**: `Get-Command` (find commands), `Get-Help -Examples` (learn syntax), and `Get-Member` (inspect object properties).',
      'Mention `Get-Verb` or the `Verb-Noun` convention — interviewers love hearing that you know `Get-` is read-only, `Test-` checks state safely, and `Set-` / `Remove-` make changes.',
      'Bonus tip to impress: mention `Select-Object -First 1 | Format-List *` alongside `Get-Member` to see both property names AND real sample values at once.',
    ],
    styleGuide: {
      title: 'Systematic Discovery Over Guessing',
      messyCode: `# Guessing property names by trial and error
Get-ChildItem | Where-Object { $_.Size -gt 1000 }
gcm *serv*
gps | gm`,
      cleanCode: `# 1. Discover exact cmdlet and properties first
Get-Command -Noun Service
Get-ChildItem | Get-Member -MemberType Property

# 2. Use the verified property name (Length, not Size)
Get-ChildItem | Where-Object { $_.Length -gt 1000 }`,
      whyBetter:
        'Checking `Get-Member` reveals that file objects use `Length` (not `Size`), preventing silent empty results, and writing full cmdlet names (`Get-Command`, `Get-Member`) keeps notes and runbooks readable.',
      rules: [
        'Run `Get-Member` whenever you work with a new cmdlet or unfamiliar JSON/CSV object.',
        'Use `Get-Help <Cmdlet> -Examples` before searching online.',
        'Avoid cryptic aliases (`gcm`, `gm`, `gps`) in documentation, runbooks, and saved scripts.',
      ],
    },
    practiceQuestionIds: ['ps-13'],
  },

  // 3. The Object Pipeline
  {
    id: 'kb-ps-pipeline',
    track: 'powershell',
    topicGroupId: 'pipeline',
    title: 'The Object Pipeline',
    subtitle: 'Understand why PowerShell pipes carry structured objects with named fields instead of plain text lines.',
    readMinutes: 4,
    mentalModel:
      'A Linux pipe is a conveyor belt carrying slips of plain paper — if you want the 4th column, you cut the paper with `awk` or `cut`. A PowerShell pipe is a conveyor belt carrying **labeled shipping crates** — every crate arrives with clearly tagged compartments like `.Name`, `.CPU`, and `.Status`, ready to read by name.',
    sections: [
      {
        heading: '1. Objects, Not Plain Text',
        body: 'When `Get-Process` runs, it does **not** send formatted text columns down the pipe `|`. It streams live **.NET objects** one by one, each carrying typed fields (numbers stay numbers, dates stay dates, text stays text). That means you never have to split spaces or worry about column alignment breaking your script.',
        code: `# Every item entering the pipe is a rich Process object
Get-Process |
    Where-Object { $_.CPU -gt 50 } |
    Select-Object Name, CPU, MemoryMB`,
        note: 'Because `CPU` is still a real number (not the text `"95.0"`), `-gt 50` compares numerically without needing any text parsing.',
      },
      {
        heading: '2. How Objects Stream One at a Time',
        body: 'The pipeline streams objects **one by one** from left to right rather than waiting for the first command to finish collecting everything in memory. Each stage does one clear job — fetch, filter, sort, select, or export — and hands the surviving objects to the next stage.',
        code: `# Stage 1: fetch services -> Stage 2: filter -> Stage 3: sort -> Stage 4: export
Get-Service |
    Where-Object { $_.Status -eq "Stopped" } |
    Sort-Object Name |
    Select-Object Name, DisplayName |
    ConvertTo-Json`,
      },
      {
        heading: '3. The Golden Rule: Filter Left, Format Right',
        body: '**Filter Left** means narrowing your data as early as possible (for example, `Get-ChildItem -Filter "*.log"` instead of grabbing 50,000 files first and filtering later). **Format Right** means putting display cmdlets like `Format-Table` or `Format-List` only at the **very end**, because formatting converts structured objects into display-only layout instructions that break any command after them.',
        code: `# GOOD: Filter early, format only at the end (or not at all)
Get-ChildItem -Path "C:\\Logs" -Filter "*.log" |
    Sort-Object Length -Descending |
    Select-Object Name, Length -First 5 |
    Format-Table -AutoSize

# BAD: Piping after Format-Table breaks Export-Csv / Where-Object!
# Get-Process | Format-Table | Export-Csv procs.csv`,
        note: 'If you are piping to `Export-Csv` or `ConvertTo-Json`, do not use `Format-Table` at all — keep the objects intact.',
      },
    ],
    visual: {
      type: 'ps-pipeline',
      title: 'Structured Objects Flowing Through a Pipeline',
      caption: 'Toggle between stages to see live process objects inspected by `.CPU` without text parsing.',
      data: {
        stage1: 'Get-Process',
        stage2: 'Where-Object { $_.CPU -gt 50 }',
        objects: [
          { name: 'sqlservr', metric: 'CPU: 95.0', pass: true },
          { name: 'chrome', metric: 'CPU: 84.2', pass: true },
          { name: 'code', metric: 'CPU: 62.5', pass: true },
          { name: 'explorer', metric: 'CPU: 18.3', pass: false },
          { name: 'notepad', metric: 'CPU: 1.4', pass: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Putting `Format-Table` in the middle of a pipeline before `Export-Csv` or `Where-Object`',
        why: '`Format-Table` destroys your original objects and replaces them with internal formatting objects, turning CSV exports into gibberish GUIDs.',
        fix: 'Remove `Format-Table` (use `Select-Object Name, CPU` to choose columns instead) and only format at the final screen output.',
      },
      {
        mistake: 'Trying to parse PowerShell output with string splitting (`-split`) like Bash text',
        why: 'Converting objects to strings throws away types, dates, and nested properties, making scripts fragile.',
        fix: 'Keep data as objects and access properties directly (`$_.Status`, `$_.Length`, `$_.CPU`).',
      },
      {
        mistake: 'Putting the pipe `|` at the start of the next line in older habits without care',
        why: 'Ending a line with `|` is always safe and immediately tells readers the pipeline continues.',
        fix: 'Place `|` at the end of each line and indent the next stage by 4 spaces.',
      },
    ],
    interviewTips: [
      'When asked **"How is PowerShell\'s pipeline different from Linux Bash\'s pipe?"**, lead with: "Bash pipes plain text streams, so you parse columns with `awk`/`cut`; PowerShell pipes structured .NET objects with named, typed properties, so you filter and sort directly by property name."',
      'Always drop the phrase **"Filter Left, Format Right"** — explain that filtering early reduces memory/network load, and formatting only at the end preserves objects for downstream cmdlets like `Export-Csv` or `ConvertTo-Json`.',
      'If asked how one cmdlet knows which parameter accepts piped input, mention **pipeline parameter binding** (`ByValue` by matching type, or `ByPropertyName` by matching property name) — verifiable with `Get-Help <Cmdlet> -Full`.',
    ],
    styleGuide: {
      title: 'Clean Multi-Stage Pipelines',
      messyCode: `gps | ft Name,CPU | ? { $_.CPU -gt 50 }`,
      cleanCode: `Get-Process |
    Where-Object { $_.CPU -gt 50 } |
    Select-Object Name, CPU`,
      whyBetter:
        'Filtering happens while objects are still intact (before choosing columns), full `Verb-Noun` cmdlets replace unreadable aliases (`gps`, `ft`, `?`), and one stage per line reads like a clear checklist.',
      rules: [
        'Use full `Verb-Noun` cmdlet names in saved scripts — never aliases like `gps`, `?`, or `ft`.',
        'Break long pipelines right after `|` with 4 spaces of indentation.',
        'Never pipe into another data command after `Format-Table` or `Format-List`.',
        'Filter as far left as possible using built-in cmdlet parameters like `-Name` or `-Filter`.',
      ],
    },
    practiceQuestionIds: ['ps-2', 'ps-8', 'ps-20'],
  },

  // 4. Filtering with Where-Object & Dash Operators
  {
    id: 'kb-ps-where-object',
    track: 'powershell',
    topicGroupId: 'pipeline',
    title: 'Filtering with Where-Object & Dash Operators',
    subtitle: 'Keep only the objects you care about using `Where-Object`, `$_`, and PowerShell\'s dash comparison operators.',
    readMinutes: 5,
    mentalModel:
      'Imagine a nightclub bouncer checking every guest walking through the door. `Where-Object` is the bouncer, `$_` (or `$PSItem`) means **"the object standing in front of me right now"**, and the curly braces `{ ... }` hold the entry rule.',
    sections: [
      {
        heading: '1. Why Comparisons Use Dashes (`-eq`, `-gt`, `-lt`)',
        body: 'Because PowerShell already uses `>` and `>>` to write output to files, it **cannot** use `>` for greater-than. Instead, every comparison uses a dash word: **`-eq`** (equal), **`-ne`** (not equal), **`-gt`** (greater than), **`-ge`** (greater or equal), **`-lt`** (less than), and **`-le`** (less or equal). String checks are **case-insensitive** by default.',
        code: `# Find stopped services
Get-Service | Where-Object { $_.Status -eq "Stopped" }

# Find processes using more than 50 CPU seconds
Get-Process | Where-Object { $_.CPU -gt 50 }`,
        note: 'Need a case-sensitive match? Prefix the operator with `c`: `-ceq`, `-cne`, or `-clike`.',
      },
      {
        heading: '2. Wildcards (`-like`) and Pattern Matching (`-match`)',
        body: 'Use **`-like`** for simple filename-style wildcards (`*` matches any characters, `?` matches one character). Use **`-match`** when you need regular expressions (regex) like digits or anchored patterns. Always remember `-like` requires `*` wildcards if you want a partial match.',
        code: `# Services whose DisplayName mentions "Windows"
Get-Service | Where-Object { $_.DisplayName -like "*Windows*" }

# Servers matching pattern web-01, web-02, web-99
$hosts = @("web-01", "db-01", "web-02", "cache-01")
$hosts | Where-Object { $_ -match "^web-\\d+$" }`,
      },
      {
        heading: '3. Combining Conditions with `-and`, `-or`, `-not`',
        body: 'Real troubleshooting rarely relies on a single condition. Combine checks inside `{ ... }` with **`-and`** (both must be true), **`-or`** (either can be true), or **`-not`** (flips true/false). Repeat `$_` before each property name.',
        code: `# Isolate processes burning BOTH heavy CPU and heavy RAM
Get-Process | Where-Object {
    $_.CPU -gt 50 -and $_.MemoryMB -gt 800
}

# Find services that are Stopped OR start with "Win"
Get-Service | Where-Object {
    $_.Status -eq "Stopped" -or $_.Name -like "Win*"
}`,
      },
      {
        heading: '4. Simplified Syntax vs Script Block `{ ... }`',
        body: 'For a single simple condition, PowerShell lets you drop the braces and `$_`: `Where-Object Status -eq "Running"`. However, as soon as you combine conditions with `-and` / `-or`, you **must** use the full script block `{ $_.Status -eq "Running" -and ... }`.',
        code: `# Simplified syntax (works for ONE condition only)
Get-Service | Where-Object Status -eq "Running"

# Full script block (works for single AND multi-condition filters)
Get-Service | Where-Object { $_.Status -eq "Running" -and $_.Name -like "D*" }`,
      },
    ],
    visual: {
      type: 'ps-pipeline',
      title: 'Compound Filter with -and',
      caption: 'Toggle to see how `-and` keeps only processes above BOTH 50 CPU and 800 MB RAM (`code` is dropped).',
      data: {
        stage1: 'Where-Object { $_.CPU -gt 50 -and $_.MemoryMB -gt 800 }',
        stage2: 'Sort-Object MemoryMB -Descending',
        objects: [
          { name: 'sqlservr', metric: 'CPU 95 | 1420 MB', pass: true },
          { name: 'chrome', metric: 'CPU 84.2 | 920 MB', pass: true },
          { name: 'code', metric: 'CPU 62.5 | 640 MB', pass: false },
          { name: 'explorer', metric: 'CPU 18.3 | 210 MB', pass: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Writing `Where-Object { $_.CPU > 50 }` or `Where-Object { $_.Status == "Stopped" }`',
        why: '`>` redirects output into a file literally named `50` instead of comparing numbers, and `==` is a syntax error in PowerShell.',
        fix: 'Always use dash operators: `-gt` instead of `>` and `-eq` instead of `==`.',
      },
      {
        mistake: 'Writing `&&` or `and` instead of `-and` inside `Where-Object`',
        why: 'In PowerShell 7, `&&` chains separate commands based on exit codes — it is NOT a boolean operator inside conditions.',
        fix: 'Use `-and`, `-or`, and `-not` inside `Where-Object` and `if` blocks.',
      },
      {
        mistake: 'Forgetting wildcards with `-like`: `$_.Name -like "sql"`',
        why: 'Without `*`, `-like` behaves just like `-eq` and only matches the exact word `"sql"`, missing `"sqlservr"`.',
        fix: 'Wrap partial text with wildcards: `$_.Name -like "*sql*"`.',
      },
    ],
    interviewTips: [
      'Interviewers love testing whether you catch `>` vs `-gt` and `==` vs `-eq` in a live buggy snippet — explain that `>` is reserved for file redirection.',
      'Be ready to explain **`$_`** (also written **`$PSItem`**): it represents the current object passing through the pipeline at that exact moment.',
      'Know the difference between **`-like`** (wildcards `*`, `?`) and **`-match`** (regular expressions, partial match by default) — plus `-contains` / `-in` for checking membership in an array.',
    ],
    styleGuide: {
      title: 'Readable Where-Object Filters',
      messyCode: `Get-Process | ? { $_.CPU -gt 50 -and $_.MemoryMB -gt 800 }`,
      cleanCode: `Get-Process |
    Where-Object {
        $_.CPU -gt 50 -and $_.MemoryMB -gt 800
    }`,
      whyBetter:
        'Spelling out `Where-Object` removes the cryptic `?` alias, and splitting multi-condition filters across lines makes every threshold effortless to verify during an incident.',
      rules: [
        'Always write `Where-Object` (never `?` or `where`) in saved scripts.',
        'Use dash operators (`-eq`, `-ne`, `-gt`, `-ge`, `-lt`, `-le`, `-and`, `-or`).',
        'Remember `$_.` before every property inside `{ ... }`.',
        'Use `-like "*text*"` for wildcards and `-match` when you need regex.',
      ],
    },
    practiceQuestionIds: ['ps-7', 'ps-2', 'ps-4', 'ps-19'],
  },

  // 5. Sort-Object & Select-Object
  {
    id: 'kb-ps-sort-select',
    track: 'powershell',
    topicGroupId: 'pipeline',
    title: 'Sort-Object & Select-Object',
    subtitle: 'Rank objects by any property, pick only the columns you need, and slice the top or bottom N results.',
    readMinutes: 4,
    mentalModel:
      'Think of a spreadsheet report: **`Sort-Object`** clicks the column header to rank rows from smallest to largest (or largest to smallest with `-Descending`), and **`Select-Object`** hides cluttered columns and keeps only the top 3 rows.',
    sections: [
      {
        heading: '1. Ranking Objects with `Sort-Object`',
        body: 'By default, `Sort-Object` sorts **ascending** (A to Z, or smallest number to largest). Add **`-Descending`** to put the biggest resource hogs or newest timestamps at the top. You can even pass multiple properties to break ties cleanly.',
        code: `# Smallest files first (ascending by default)
Get-ChildItem | Sort-Object Length

# Heaviest memory users first (descending)
Get-Process | Sort-Object MemoryMB -Descending

# Sort by Status first, then alphabetically by Name
Get-Service | Sort-Object Status, Name`,
        note: '`Sort-Object -Unique` also removes duplicate values, similar to `sort -u` in Linux.',
      },
      {
        heading: '2. Picking Columns with `Select-Object`',
        body: 'Cmdlets often return more columns than you need. Pass comma-separated property names to **`Select-Object`** to build clean objects with only the columns you care about. Unlike `Format-Table`, `Select-Object` returns **real objects** you can still export or pipe further.',
        code: `# Keep only Name and CPU columns
Get-Process | Select-Object Name, CPU

# Remove duplicate server names from a list
$hosts = @("web-01", "db-01", "web-01", "api-01")
$hosts | Select-Object -Unique`,
      },
      {
        heading: '3. Slicing Top or Bottom Rows (`-First` / `-Last`)',
        body: 'Pair `Sort-Object` with `Select-Object -First N` (or `-Last N`) to answer the most common support questions: "What are the top 3 memory users?" or "What are the 2 smallest files?" Always sort **before** slicing with `-First` so you pick the true top items.',
        code: `# Top 3 memory-hungry processes
Get-Process |
    Sort-Object MemoryMB -Descending |
    Select-Object Name, MemoryMB -First 3

# Smallest 2 files in the current folder
Get-ChildItem |
    Sort-Object Length |
    Select-Object Name, Length -First 2`,
      },
      {
        heading: '4. Unwrapping Raw Values with `-ExpandProperty`',
        body: 'Sometimes you want a plain list of strings (like server names) rather than objects with a `Name` column header. Use **`Select-Object -ExpandProperty Name`** to pull the raw value out of each object.',
        code: `# Returns objects with a "Name" column header
Get-Service | Select-Object Name -First 2

# Returns plain strings: "BITS", "Dhcp"
Get-Service | Select-Object -ExpandProperty Name -First 2`,
        note: '`-ExpandProperty` is a lifesaver when feeding service or server names into another command that expects plain strings.',
      },
    ],
    visual: {
      type: 'ps-pipeline',
      title: 'Sort Descending + Select Top 3',
      caption: 'Toggle to see how `Select-Object -First 3` trims the sorted process list to the top 3.',
      data: {
        stage1: 'Sort-Object MemoryMB -Descending',
        stage2: 'Select-Object Name, MemoryMB -First 3',
        objects: [
          { name: 'sqlservr', metric: '1420 MB', pass: true },
          { name: 'chrome', metric: '920 MB', pass: true },
          { name: 'code', metric: '640 MB', pass: true },
          { name: 'explorer', metric: '210 MB', pass: false },
          { name: 'pwsh', metric: '115 MB', pass: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Slicing `-First 3` BEFORE `Sort-Object`',
        why: 'If you run `Get-Process | Select-Object -First 3 | Sort-Object CPU -Descending`, you only sort the first 3 arbitrary processes instead of finding the top 3 overall.',
        fix: 'Always sort first, then slice: `Get-Process | Sort-Object CPU -Descending | Select-Object Name, CPU -First 3`.',
      },
      {
        mistake: 'Forgetting commas between property names: `Select-Object Name CPU`',
        why: 'Without a comma, PowerShell treats `CPU` as a second separate parameter and throws a positional parameter error.',
        fix: 'Separate column names with commas: `Select-Object Name, CPU`.',
      },
      {
        mistake: 'Using `Select-Object Name` when a cmdlet needs plain strings instead of objects',
        why: '`Select-Object Name` outputs objects shaped like `@{Name="web-01"}`, which prints awkwardly inside strings.',
        fix: 'Use `Select-Object -ExpandProperty Name` to extract plain string values.',
      },
    ],
    interviewTips: [
      'When asked **"How do you find the top 5 CPU-consuming processes in PowerShell?"**, answer cleanly: `Get-Process | Sort-Object CPU -Descending | Select-Object Name, CPU -First 5`.',
      'Explain why `Select-Object` beats `Format-Table` in scripts: `Select-Object` creates new structured objects that can still be piped to `Export-Csv` or `ConvertTo-Json`, whereas `Format-Table` only formats for display.',
      'Mention `-ExpandProperty` when asked how to extract a single property as a plain array of values.',
    ],
    styleGuide: {
      title: 'Clean Ranking & Column Selection',
      messyCode: `gps | sort MemoryMB -desc | select Name,MemoryMB -first 3`,
      cleanCode: `Get-Process |
    Sort-Object MemoryMB -Descending |
    Select-Object Name, MemoryMB -First 3`,
      whyBetter:
        'Full cmdlet names (`Sort-Object`, `Select-Object`) and full parameter names (`-Descending`, `-First`) make intent unmistakable at a glance.',
      rules: [
        'Always place `Sort-Object` before `Select-Object -First N`.',
        'Separate multiple properties with a comma and space (`Name, MemoryMB`).',
        'Write full parameter names (`-Descending`, `-First`, `-Unique`) in scripts.',
        'Use `Select-Object` (not `Format-Table`) whenever downstream commands still need the data.',
      ],
    },
    practiceQuestionIds: ['ps-8', 'ps-3', 'ps-10'],
  },

  // 6. Measure-Object & Group-Object
  {
    id: 'kb-ps-measure-group',
    track: 'powershell',
    topicGroupId: 'pipeline',
    title: 'Measure-Object & Group-Object',
    subtitle: 'Count objects, sum or average numeric metrics, and group items into buckets like SQL `GROUP BY`.',
    readMinutes: 4,
    mentalModel:
      '**`Measure-Object`** is your pocket calculator for the pipeline — it counts items or adds up a column like `Length` or `MemoryMB`. **`Group-Object`** is a set of labeled sorting bins — drop all services in, and it puts `Running` in one bin and `Stopped` in another with a tally on each lid.',
    sections: [
      {
        heading: '1. Counting Objects with `Measure-Object`',
        body: 'Pipe any command into `Measure-Object` with no flags to get an exact **`Count`** of objects — PowerShell\'s object-aware equivalent of Linux `wc -l`. You can grab just the number directly by reading `.Count`.',
        code: `# Count how many .log files exist in the folder
Get-ChildItem -Filter "*.log" | Measure-Object

# Get only the raw number
(Get-ChildItem -Filter "*.log" | Measure-Object).Count`,
        note: 'Unlike `($items).Count`, `Measure-Object` works safely even when the pipeline returns 0 or 1 object.',
      },
      {
        heading: '2. Summing, Averaging & Finding Min/Max',
        body: 'To calculate statistics on a numeric column, pass **`-Property`** plus any mix of **`-Sum`**, **`-Average`**, **`-Minimum`**, and **`-Maximum`**. This turns multi-line loops into a single clean pipeline.',
        code: `# Total memory used by heavy processes (CPU > 50)
Get-Process |
    Where-Object { $_.CPU -gt 50 } |
    Measure-Object -Property MemoryMB -Sum

# Total and average log file size in bytes
Get-ChildItem -Filter "*.log" |
    Measure-Object -Property Length -Sum -Average -Maximum`,
      },
      {
        heading: '3. Bucketing Objects with `Group-Object`',
        body: '`Group-Object <Property>` groups pipeline objects that share the same value — just like `GROUP BY` in SQL or `sort | uniq -c` in Linux. Each resulting group object has **`Count`**, **`Name`** (the bucket value), and **`Group`** (the actual items inside that bucket).',
        code: `# How many services are Running vs Stopped?
Get-Service | Group-Object Status

# Count files by extension (.log, .txt, .json) without printing every item
Get-ChildItem -File |
    Group-Object Extension -NoElement |
    Sort-Object Count -Descending`,
        note: 'Add `-NoElement` when you only want the counts and do not need PowerShell to keep every original item in memory.',
      },
    ],
    visual: {
      type: 'sql-group',
      title: 'Grouping Services by Status',
      caption: 'Toggle to see how `Group-Object Status` buckets individual service objects into `Stopped (3)` and `Running (3)`.',
      data: {
        buckets: [
          { label: 'Stopped', items: ['Spooler', 'WinRM', 'BITS'] },
          { label: 'Running', items: ['wuauserv', 'Dhcp', 'Dnscache'] },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Passing `-Sum` without `-Property`: `Get-Process | Measure-Object -Sum`',
        why: 'Process objects have dozens of properties — PowerShell does not know whether you want to sum `CPU`, `MemoryMB`, or `Id` unless you tell it.',
        fix: 'Specify the property: `Get-Process | Measure-Object -Property MemoryMB -Sum`.',
      },
      {
        mistake: 'Trying to sum a property that is text instead of a number',
        why: '`Measure-Object -Sum` only works on numeric values; string columns throw an error.',
        fix: 'Verify the property type with `Get-Member` first, or convert text numbers using `[int]` / `[double]`.',
      },
      {
        mistake: 'Forgetting that `Group-Object` renames the grouping key to `Name`',
        why: 'After `Get-Service | Group-Object Status`, the output columns are `Count`, `Name`, and `Group` — NOT `Status`.',
        fix: 'Select `Name, Count` (or inspect with `Get-Member`) after `Group-Object`.',
      },
    ],
    interviewTips: [
      'When asked **"How do you count errors in a log or total disk usage of `.log` files in PowerShell?"**, show the clean pipeline: `Get-ChildItem -Filter "*.log" | Measure-Object -Property Length -Sum`.',
      'Compare `Group-Object` to SQL `GROUP BY` or Linux `sort | uniq -c` — and mention `-NoElement` for memory efficiency on large datasets (like grouping 100,000 log entries).',
      'If asked for a clean summary report of file extensions sorted by frequency, chain: `Get-ChildItem -File | Group-Object Extension -NoElement | Sort-Object Count -Descending`.',
    ],
    styleGuide: {
      title: 'Pipeline Metrics Over Manual Counter Loops',
      messyCode: `$total = 0
foreach ($p in (Get-Process)) {
    if ($p.CPU -gt 50) {
        $total = $total + $p.MemoryMB
    }
}
Write-Output $total`,
      cleanCode: `$summary = Get-Process |
    Where-Object { $_.CPU -gt 50 } |
    Measure-Object -Property MemoryMB -Sum

Write-Output "Heavy process memory: $($summary.Sum) MB"`,
      whyBetter:
        'A two-stage pipeline (`Where-Object | Measure-Object`) replaces 7 lines of manual counter boilerplate, is easier to read, and also gives you `.Count` for free.',
      rules: [
        'Use `Measure-Object` instead of writing manual `$count++` or `$sum +=` loops.',
        'Always pass `-Property <Name>` when using `-Sum`, `-Average`, `-Minimum`, or `-Maximum`.',
        'Add `-NoElement` to `Group-Object` when you only need totals and not the raw member lists.',
      ],
    },
    practiceQuestionIds: ['ps-9', 'ps-11', 'ps-12'],
  },

  // 7. Files: Get-ChildItem & Test-Path
  {
    id: 'kb-ps-files',
    track: 'powershell',
    topicGroupId: 'files-logs',
    title: 'Files: Get-ChildItem & Test-Path',
    subtitle: 'List folders safely, filter files fast with `-Filter`, and check paths with `Test-Path` before touching disk.',
    readMinutes: 4,
    mentalModel:
      '**`Get-ChildItem`** is your flashlight inside a folder (the real cmdlet behind `dir` and `ls`), returning rich file objects with `.Name`, `.Length`, and `.LastWriteTime`. **`Test-Path`** is knocking on a door before walking in — it returns `$true` or `$false` so your script never crashes on a missing file.',
    sections: [
      {
        heading: '1. Listing Files with `Get-ChildItem`',
        body: '`Get-ChildItem` lists files and subfolders in a directory. Use **`-File`** to return only files (skipping folders), **`-Directory`** for folders only, **`-Recurse`** to walk all subfolders, and **`-Filter`** to narrow results directly at the filesystem level.',
        code: `# List only .log files in the current folder
Get-ChildItem -Filter "*.log"

# Recursively find all .log files under C:\\Logs (files only)
Get-ChildItem -Path "C:\\Logs" -Filter "*.log" -File -Recurse

# Find log files larger than 10 MB
Get-ChildItem -Path "C:\\Logs" -Filter "*.log" |
    Where-Object { $_.Length -gt 10MB }`,
        note: 'PowerShell understands size units natively: `1KB`, `10MB`, and `2GB` all work right in your math and comparisons!',
      },
      {
        heading: '2. Checking Before You Act with `Test-Path`',
        body: 'Before reading a config file, creating a backup folder, or deleting an old temp file, check whether it exists with **`Test-Path`**. It returns `$true` if the path exists and `$false` if not, keeping your scripts calm and crash-free.',
        code: `# Check if config.json exists before reading it
if (Test-Path -Path "config.json") {
    Write-Output "Config found!"
} else {
    Write-Output "Missing config.json — using defaults"
}

# Create a backup folder only if it does not exist yet
$backupDir = "C:\\Backups"
if (-not (Test-Path -Path $backupDir)) {
    New-Item -Path $backupDir -ItemType Directory
}`,
        note: 'Add `-PathType Leaf` to verify a path is a file, or `-PathType Container` to verify it is a folder.',
      },
      {
        heading: '3. Safe Dry Runs with `-WhatIf`',
        body: 'When your file task moves from inspecting to modifying (`Copy-Item`, `Move-Item`, `Remove-Item`), append **`-WhatIf`** first. PowerShell prints exactly what it *would* delete or move without touching a single byte on disk.',
        code: `# Preview which old logs would be deleted — deletes NOTHING!
Get-ChildItem -Path "C:\\Logs" -Filter "*.log" |
    Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-30) } |
    Remove-Item -WhatIf`,
      },
    ],
    visual: {
      type: 'linux-tree',
      title: 'Filtering Folder Items with Get-ChildItem',
      caption: 'Toggle `-Filter "*.log"` to see which file objects are returned from `C:\\Logs`.',
      data: {
        mode: 'find',
        root: 'C:\\Logs',
        items: [
          { name: 'app.log', type: 'file', match: true },
          { name: 'error.log', type: 'file', match: true },
          { name: 'notes.txt', type: 'file', match: false },
          { name: 'deploy.ps1', type: 'file', match: false },
          { name: 'audit.log', type: 'file', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Using `Where-Object { $_.Name -like "*.log" }` instead of `Get-ChildItem -Filter "*.log"` on huge folders',
        why: '`Where-Object` pulls every single file object into PowerShell first before discarding non-logs, which is much slower on folders with 50,000 files.',
        fix: 'Filter Left with `-Filter "*.log"` so the filesystem provider filters files before creating objects.',
      },
      {
        mistake: 'Using `dir` or `ls` with Linux flags like `ls -la` inside PowerShell',
        why: 'On Windows PowerShell, `ls` and `dir` are aliases for `Get-ChildItem`, which does not understand `-la`.',
        fix: 'Use `Get-ChildItem -Force` to include hidden files and folders.',
      },
      {
        mistake: 'Reading or removing a file without checking `Test-Path` first',
        why: 'Missing files trigger noisy red errors and can leave half-finished automation jobs.',
        fix: 'Guard file operations with `if (Test-Path -Path $filePath) { ... }`.',
      },
    ],
    interviewTips: [
      'When asked **"How would you safely clean up `.log` files older than 30 days on a Windows server?"**, show `Get-ChildItem -Path ... -Filter "*.log" -File | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-30) } | Remove-Item -WhatIf` and emphasize testing with **`-WhatIf`** first!',
      'Explain **Filter Left**: `-Filter "*.log"` runs inside the filesystem provider (fast), whereas `Where-Object` filters afterward in PowerShell memory (slower on large trees).',
      'Mention native size suffixes (`10MB`, `1GB`) and `Test-Path` — both show practical Windows support experience.',
    ],
    styleGuide: {
      title: 'Safe, Fast File Operations',
      messyCode: `ls C:\\Logs | ? { $_.Name -like "*.log" } | rm`,
      cleanCode: `$logPath = "C:\\Logs"

if (Test-Path -Path $logPath) {
    Get-ChildItem -Path $logPath -Filter "*.log" -File |
        Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-30) } |
        Remove-Item -WhatIf
}`,
      whyBetter:
        'Checking `Test-Path` avoids crashing if the folder is missing, `-Filter "*.log" -File` filters early and skips folders, and `-WhatIf` previews destructive deletes before removing a single file.',
      rules: [
        'Use `Get-ChildItem` (not `dir` or `ls`) in scripts.',
        'Prefer `-Filter "*.log"` over piping everything into `Where-Object`.',
        'Check `Test-Path` before reading, creating, or deleting files.',
        'Always preview destructive commands (`Remove-Item`, `Move-Item`) with `-WhatIf` first.',
      ],
    },
    practiceQuestionIds: ['ps-5', 'ps-14', 'ps-9', 'ps-10'],
  },

  // 8. Logs: Get-Content & Select-String
  {
    id: 'kb-ps-logs',
    track: 'powershell',
    topicGroupId: 'files-logs',
    title: 'Logs: Get-Content & Select-String',
    subtitle: 'Read log files efficiently, tail live output, and search for errors with PowerShell\'s built-in `grep`.',
    readMinutes: 4,
    mentalModel:
      '**`Get-Content`** opens a log file and hands you its lines like pages from a printer — use `-Tail 20` to grab only the latest lines. **`Select-String`** is PowerShell\'s version of Linux `grep`, highlighting matching lines along with their filename and line number.',
    sections: [
      {
        heading: '1. Reading & Tailing Logs with `Get-Content`',
        body: '`Get-Content` reads a text file line by line into the pipeline. For big production logs, never dump the entire file to your screen — use **`-Tail 20`** to read just the last 20 lines, **`-TotalCount 10`** for the first 10 lines, or **`-Wait`** to watch new lines appear live (just like `tail -f`).',
        code: `# Read all lines of a small log
Get-Content -Path "app.log"

# Grab only the latest 20 lines (fast even on 2 GB files!)
Get-Content -Path "app.log" -Tail 20

# Watch a live log stream in real time (Ctrl+C to stop)
Get-Content -Path "app.log" -Tail 10 -Wait`,
        note: 'Need the entire file as ONE single string (for example, to parse JSON)? Add **`-Raw`**: `Get-Content "config.json" -Raw`.',
      },
      {
        heading: '2. Searching Logs with `Select-String`',
        body: '**`Select-String`** scans files or piped text for a pattern and returns rich `MatchInfo` objects containing `Filename`, `LineNumber`, and `Line`. It is case-insensitive by default and supports regular expressions (or plain literal text with **`-SimpleMatch`**).',
        code: `# Pipe Get-Content into Select-String
Get-Content -Path "app.log" | Select-String -Pattern "ERROR"

# Even faster: let Select-String read the files directly!
Select-String -Path "C:\\Logs\\*.log" -Pattern "ERROR"

# Show 2 lines before and 2 lines after each match for context
Select-String -Path "app.log" -Pattern "Timeout" -Context 2, 2`,
        note: 'Pointing `Select-String -Path "*.log"` directly at files is faster than piping `Get-Content` AND includes the filename and line number for every hit.',
      },
      {
        heading: '3. Counting & Summarizing Log Errors',
        body: 'Because `Select-String` outputs objects (one per matching line), you can pipe it straight into `Measure-Object` to count incidents or `Select-Object` to build a clean triage report.',
        code: `# Count total ERROR lines in app.log
Get-Content -Path "app.log" |
    Select-String -Pattern "ERROR" |
    Measure-Object

# Show just LineNumber and Line text for every error
Select-String -Path "app.log" -Pattern "ERROR" |
    Select-Object LineNumber, Line`,
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Log Triage Pipeline: Read → Filter → Count',
      caption: 'Click each stage to watch `Get-Content` stream lines through `Select-String "ERROR"` into `Measure-Object`.',
      data: {
        stages: ['Get-Content "app.log"', 'Select-String "ERROR"', 'Measure-Object → 2'],
        lines: [
          { text: 'INFO Web service booted', match: false },
          { text: 'ERROR Failed to reach database', match: true },
          { text: 'WARN Disk space at 86%', match: false },
          { text: 'ERROR Timeout connecting to Redis', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting that `Select-String` treats `-Pattern` as a regex by default',
        why: 'Searching for an IP like `"10.0.0.5"` or `[ERROR]` treats `.` as "any character" and `[...]` as a character set, giving surprise matches or errors.',
        fix: 'Add `-SimpleMatch` whenever you want an exact plain-text search: `Select-String -Path "app.log" -Pattern "[ERROR]" -SimpleMatch`.',
      },
      {
        mistake: 'Running plain `Get-Content` on a multi-gigabyte log file without `-Tail`',
        why: '`Get-Content` loads every line as a separate string object, which can consume huge RAM and freeze your session.',
        fix: 'Use `-Tail 50` to inspect recent events, or let `Select-String -Path "huge.log"` stream the file directly.',
      },
      {
        mistake: 'Forgetting `-Raw` when reading a multi-line file meant to be one string',
        why: 'Without `-Raw`, `Get-Content` returns an **array of lines**, which can break regexes spanning multiple lines or older JSON parsers.',
        fix: 'Use `Get-Content -Path "config.json" -Raw` when you need the whole file as a single string.',
      },
    ],
    interviewTips: [
      'When asked **"What is PowerShell\'s equivalent of `tail -f` and `grep`?"**, answer immediately: **`Get-Content -Tail 20 -Wait`** for `tail -f`, and **`Select-String`** for `grep`.',
      'Mention `-Context 2, 2` (equivalent to `grep -C 2`) and `-SimpleMatch` (equivalent to `grep -F`) — those flags show you have debugged real server logs.',
      'To count error lines cleanly, cite `Get-Content "app.log" | Select-String "ERROR" | Measure-Object` or `Select-String -Path "app.log" -Pattern "ERROR" | Measure-Object`.',
    ],
    styleGuide: {
      title: 'Fast, Clean Log Triage',
      messyCode: `cat app.log | sls "ERROR" | measure`,
      cleanCode: `Select-String -Path "app.log" -Pattern "ERROR" -SimpleMatch |
    Select-Object LineNumber, Line`,
      whyBetter:
        'Using `Select-String -Path` directly avoids unnecessary `Get-Content` overhead, `-SimpleMatch` prevents regex surprises, and `Select-Object LineNumber, Line` produces a clean, shareable triage table.',
      rules: [
        'Use full cmdlet names (`Get-Content`, `Select-String`) instead of aliases (`cat`, `gc`, `sls`).',
        'Use `Select-String -Path "*.log"` directly when searching files on disk.',
        'Add `-SimpleMatch` when searching literal text containing dots or brackets.',
        'Use `-Tail N` on large logs instead of reading the whole file.',
      ],
    },
    practiceQuestionIds: ['ps-15', 'ps-22'],
  },

  // 9. if / elseif / else
  {
    id: 'kb-ps-conditionals',
    track: 'powershell',
    topicGroupId: 'control-loops',
    title: 'if / elseif / else',
    subtitle: 'Make branching decisions in scripts using conditions in `(...)`, dash operators, and `{ ... }` blocks.',
    readMinutes: 4,
    mentalModel:
      'Think of `if / elseif / else` as a series of traffic signs at a highway fork. PowerShell checks the **first** sign; the moment one condition is true, it takes that exit and skips all the remaining signs.',
    sections: [
      {
        heading: '1. Basic `if` and `else` Structure',
        body: 'In PowerShell, the condition always goes inside parentheses `(...)` and the code to run goes inside curly braces `{ ... }`. Unlike Python, indentation is for human readability — the **curly braces** define what belongs inside the block.',
        code: `$disk = 92

if ($disk -gt 85) {
    Write-Output "ALERT"
} else {
    Write-Output "OK"
}`,
        note: 'Remember: use `-gt`, `-ge`, `-eq`, `-ne`, `-lt`, `-le` inside `if (...)`, never `>` or `==`.',
      },
      {
        heading: '2. Multi-Tier Thresholds with `elseif`',
        body: 'When you have three or more outcomes — like `CRITICAL`, `WARN`, and `OK` — chain **`elseif`** blocks (one word, unlike Python\'s `elif`). Always check the **strictest threshold first** (for example, `>= 90` before `>= 80`), because PowerShell stops at the first match.',
        code: `$diskPercent = 86

if ($diskPercent -ge 90) {
    Write-Output "CRITICAL"
} elseif ($diskPercent -ge 80) {
    Write-Output "WARN"
} else {
    Write-Output "OK"
}`,
      },
      {
        heading: '3. Checking Empty Values, Booleans & Negation (`-not`)',
        body: 'Many cmdlets like `Test-Path` already return `$true` or `$false`, so you can put them straight inside `if (...)`. Use **`-not`** (or `!`) to flip a condition, and always put **`$null` on the left side** (`$null -eq $value`) to avoid a famous PowerShell array-filtering quirk.',
        code: `$service = Get-Service -Name "Spooler" -ErrorAction SilentlyContinue

if ($null -eq $service) {
    Write-Output "Service not installed"
} elseif ($service.Status -ne "Running") {
    Write-Output "Spooler is stopped — alert support"
} else {
    Write-Output "Spooler is healthy"
}`,
        note: 'Putting `$null` on the left (`$null -eq $x`) guarantees a true/false answer even if `$x` happens to be an array.',
      },
    ],
    visual: {
      type: 'flow-branch',
      title: 'Interactive Disk Threshold Branch',
      caption: 'Drag the slider to watch how `$diskPercent` switches between the `if` and `else` paths.',
      data: {
        variable: '$diskPercent (%)',
        min: 40,
        max: 100,
        initial: 92,
        threshold: 86,
        conditionLabel: '$diskPercent < 86',
        trueBranch: 'Write-Output "OK"',
        falseBranch: 'Write-Output "ALERT"',
      },
    },
    gotchas: [
      {
        mistake: 'Checking the lower threshold first: `if ($p -ge 80) { "WARN" } elseif ($p -ge 90) { "CRITICAL" }`',
        why: 'When `$p` is `95`, `95 -ge 80` is already true, so PowerShell outputs `"WARN"` and never reaches the `CRITICAL` branch!',
        fix: 'Order thresholds from most severe to least severe: check `-ge 90` first, then `-ge 80`, then `else`.',
      },
      {
        mistake: 'Writing `elif` (Python) or `else if` (two words) instead of `elseif`',
        why: 'PowerShell requires the single keyword `elseif` (no space).',
        fix: 'Write `} elseif ($disk -ge 80) {`.',
      },
      {
        mistake: 'Using `=` instead of `-eq` inside an `if`: `if ($status = "Stopped")`',
        why: 'Single `=` **assigns** `"Stopped"` into `$status` instead of comparing it, which always evaluates to true!',
        fix: 'Always use `-eq` for equality checks: `if ($status -eq "Stopped")`.',
      },
    ],
    interviewTips: [
      'If an interviewer asks **"Why do experienced PowerShell devs write `if ($null -eq $var)` instead of `if ($var -eq $null)`?"**, explain: if `$var` is an array, `$array -eq $null` acts as a filter returning matching elements rather than a boolean; putting `$null` on the left forces a clean `$true`/`$false` comparison.',
      'Be ready to explain `switch` as a clean alternative when you have 4+ exact string cases (e.g., mapping status codes or server environments `dev`, `staging`, `prod`).',
      'Always double-check boundary values (`-gt 85` vs `-ge 85`) — interviewers love testing edge cases like `80`, `85`, and `90`.',
    ],
    styleGuide: {
      title: 'Clean, Ordered Conditionals',
      messyCode: `if($disk -ge 80){"WARN"}
elseif($disk -ge 90){"CRITICAL"}
else{"OK"}`,
      cleanCode: `if ($disk -ge 90) {
    Write-Output "CRITICAL"
} elseif ($disk -ge 80) {
    Write-Output "WARN"
} else {
    Write-Output "OK"
}`,
      whyBetter:
        'Ordering `-ge 90` before `-ge 80` fixes a real alerting bug, consistent spacing and 4-space indentation make every branch scannable, and explicit `Write-Output` clarifies intent.',
      rules: [
        'Put the strictest threshold (`-ge 90`) first, then narrower ones (`-ge 80`), then `else`.',
        'Place `$null` on the left in null checks (`$null -eq $result`).',
        'Leave spaces around `if (`, `)`, and `{` with 4-space indented bodies.',
        'Avoid `if ($flag -eq $true)` — just write `if ($flag)` or `if (-not $flag)`.',
      ],
    },
    practiceQuestionIds: ['ps-16', 'ps-21', 'ps-24'],
  },

  // 10. Arrays & foreach (vs ForEach-Object)
  {
    id: 'kb-ps-arrays-loops',
    track: 'powershell',
    topicGroupId: 'control-loops',
    title: 'Arrays & foreach (vs ForEach-Object)',
    subtitle: 'Store lists of servers or metrics in `@(...)` arrays and pick the right loop for speed vs streaming.',
    readMinutes: 5,
    mentalModel:
      'An array `@("web-01", "db-01")` is a numbered pillbox holding items in order starting at slot `0`. **`foreach ($s in $servers)`** loads the whole pillbox onto your desk first (very fast for in-memory lists); **`ForEach-Object`** works directly on the pipeline conveyor belt, handling one item at a time so huge datasets never blow up RAM.',
    sections: [
      {
        heading: '1. Creating & Reading Arrays (`@(...)`)',
        body: 'Wrap items in **`@(...)`** to guarantee you always get an array — even if a command returns 0 or 1 item. Access items by zero-based index (`$servers[0]` is first, `$servers[-1]` is last) and check size with `.Count`.',
        code: `$servers = @("web-01", "db-01", "api-01")

Write-Output $servers[0]       # web-01 (first item)
Write-Output $servers[-1]      # api-01 (last item)
Write-Output $servers.Count    # 3`,
        note: 'Avoid building large arrays with `$list += $item` inside a loop — every `+=` copies the whole array! Collect loop output directly (`$results = foreach (...) { ... }`) instead.',
      },
      {
        heading: '2. The `foreach` Statement Loop',
        body: 'Use **`foreach ($item in $collection) { ... }`** when your data is already sitting in a variable. You pick a clear, readable loop variable name (`$server`, `$disk`) instead of `$_`, and it runs faster in memory than the pipeline.',
        code: `$disks = @(60, 91, 75, 95)

foreach ($disk in $disks) {
    if ($disk -ge 90) {
        Write-Output "ALERT: $disk%"
    }
}`,
      },
      {
        heading: '3. `foreach` Statement vs `ForEach-Object` Cmdlet',
        body: 'They look similar, but they live in different places. **`foreach ($x in $list)`** is a language keyword that loads the whole list first and cannot sit after a pipe `|`. **`ForEach-Object { ... }`** is a pipeline cmdlet that receives objects one by one via `$_` — ideal for streaming thousands of files or records without exhausting memory.',
        code: `# foreach keyword: best for an array already in memory
$servers = @("web-01", "db-01")
foreach ($s in $servers) {
    Write-Output "Check $s"
}

# ForEach-Object cmdlet: best inside a streaming pipeline
Get-ChildItem -Filter "*.log" | ForEach-Object {
    Write-Output "$($_.Name): $($_.Length) bytes"
}`,
        note: 'Collecting results is super clean in PowerShell: `$alerts = foreach ($d in $disks) { if ($d -ge 90) { "ALERT: $d%" } }`.',
      },
    ],
    visual: {
      type: 'loop-stepper',
      title: 'Step Through a foreach Loop Over Disk Metrics',
      caption: 'Press Play or Step to watch `foreach ($disk in $disks)` check each drive against `>= 90%`.',
      data: {
        items: [60, 91, 75, 95, 82],
        threshold: 90,
        varName: '$disk',
        counterName: '$alerts',
      },
    },
    gotchas: [
      {
        mistake: 'Using `$list += $item` inside a big loop to collect results',
        why: 'PowerShell arrays have a fixed size, so `+=` allocates a brand-new array and copies every old item on every single iteration — turning 10,000 items into slow crawl.',
        fix: 'Assign the loop directly: `$results = foreach ($s in $servers) { ... }` (fast and clean!).',
      },
      {
        mistake: 'Confusing `foreach` with `ForEach-Object` and using `break` inside a pipeline',
        why: 'In `ForEach-Object` (pipeline), `$_` is the current item, and `break` stops the entire script rather than just skipping one item.',
        fix: 'Inside `ForEach-Object`, use `return` to skip to the next pipeline item; reserve `continue`/`break` for `foreach ($x in $list)`.',
      },
      {
        mistake: 'Forgetting that `foreach ($s in $servers)` is NOT pipeable',
        why: 'Writing `Get-Service | foreach ($s in $services)` fails because `foreach` after a pipe is actually an alias for `ForEach-Object`.',
        fix: 'Use `ForEach-Object { ... }` after a pipe `|`, and `foreach ($item in $list) { ... }` as a standalone loop.',
      },
    ],
    interviewTips: [
      'A favorite PowerShell interview question: **"What is the difference between `foreach` and `ForEach-Object`?"** Answer: `foreach ($x in $list)` loads the collection into memory first (faster for small/medium lists, clearer variable names), while `ForEach-Object` streams objects one at a time through the pipeline using `$_` (lower memory footprint for huge datasets).',
      'Bonus points: mention why `$results = foreach (...) { ... }` beats `$results += ...` in performance-critical scripts (avoids O(n^2) array copying).',
      'Mention wrapping command results in `@(...)` when you always expect an array with `.Count`, even if only 0 or 1 object comes back.',
    ],
    styleGuide: {
      title: 'Fast, Clean Loops Without `+=` Anti-Patterns',
      messyCode: `$alerts = @()
$disks = 60,91,75,95
$disks | % { if($_ -ge 90){ $alerts += "ALERT: $_%" } }
$alerts`,
      cleanCode: `$disks = @(60, 91, 75, 95)

$alerts = foreach ($disk in $disks) {
    if ($disk -ge 90) {
        Write-Output "ALERT: $disk%"
    }
}

$alerts`,
      whyBetter:
        'Using `@(...)` makes the array explicit, a named loop variable (`$disk`) is far clearer than `%` and `$_`, and assigning `$alerts = foreach (...)` avoids slow `+=` array copying.',
      rules: [
        'Use `foreach ($item in $list)` for in-memory arrays and `ForEach-Object` for streaming pipelines.',
        'Capture loop outputs with `$out = foreach (...) { ... }` instead of `$out += ...`.',
        'Never use the `%` alias for `ForEach-Object` in saved scripts.',
        'Pick singular/plural pairs (`foreach ($server in $servers)`) so code reads like English.',
      ],
    },
    practiceQuestionIds: ['ps-17', 'ps-24'],
  },

  // 11. Functions & param()
  {
    id: 'kb-ps-functions',
    track: 'powershell',
    topicGroupId: 'control-loops',
    title: 'Functions & param()',
    subtitle: 'Package reusable automation logic into clean `Verb-Noun` functions with typed parameters and defaults.',
    readMinutes: 5,
    mentalModel:
      'A function is like a coffee machine on your desk: you drop in inputs through labeled slots (`param(...)`), the machine runs the same tested recipe every time, and it hands back a clean result you can reuse anywhere.',
    sections: [
      {
        heading: '1. `Verb-Noun` Naming & `param()` Block',
        body: 'Define a function with the `function` keyword followed by an approved **`Verb-Noun`** name like `Test-DiskHealth` or `Get-ServerReport`. Declare inputs inside a **`param(...)`** block at the top of the function, using `PascalCase` names and data types like `[int]` or `[string]` so PowerShell catches bad input immediately.',
        code: `function Test-DiskHealth {
    param(
        [int]$Percent
    )

    if ($Percent -ge 90) {
        Write-Output "CRITICAL"
    } elseif ($Percent -ge 80) {
        Write-Output "WARN"
    } else {
        Write-Output "OK"
    }
}

Test-DiskHealth -Percent 92
Test-DiskHealth 75`,
        note: 'Notice how you call PowerShell functions with **spaces**, NOT parentheses and commas (`Test-DiskHealth -Percent 92`, not `Test-DiskHealth(92)`).',
      },
      {
        heading: '2. Default Values & `[Parameter(Mandatory)]`',
        body: 'You can give optional parameters a **default value** (`[int]$WarnAt = 80`) or mark required parameters with **`[Parameter(Mandatory)]`** so PowerShell prompts the user if they forget to pass it. Adding **`[CmdletBinding()]`** above `param()` upgrades your function into an "advanced function" with automatic `-Verbose` and `-ErrorAction` support.',
        code: `function Get-DiscountedCost {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [double]$Price,

        [double]$DiscountPercent = 15
    )

    $finalCost = $Price - ($Price * $DiscountPercent / 100)
    Write-Output $finalCost
}

Get-DiscountedCost -Price 200 -DiscountPercent 15`,
      },
      {
        heading: '3. How PowerShell Functions Return Output',
        body: 'Here is a crucial difference from Python: in PowerShell, **every uncaptured output** inside a function is sent to the caller — not just the `return` line! Calling `return $value` outputs `$value` and immediately exits the function, while any stray command output above it will leak into your return value unless you silence or capture it.',
        code: `function Get-ErrorCount {
    param([string]$LogPath)

    if (-not (Test-Path -Path $LogPath)) {
        return 0
    }

    $matches = Select-String -Path $LogPath -Pattern "ERROR" -SimpleMatch
    return ($matches | Measure-Object).Count
}`,
        note: 'To silence an unwanted command return value inside a function, assign it to `$null = ...` or pipe to `Out-Null`.',
      },
    ],
    visual: {
      type: 'function-machine',
      title: 'Function Inputs → Clean Processing → Output',
      caption: 'Change `price` and `percent` to watch `Get-DiscountedCost` compute and return a clean result.',
      data: {
        fnName: 'Get-DiscountedCost',
        defaultPrice: 200,
        defaultPercent: 15,
      },
    },
    gotchas: [
      {
        mistake: 'Calling a PowerShell function with parentheses and commas: `Get-DiscountedCost(200, 15)`',
        why: 'In PowerShell, `(200, 15)` builds a **single 2-item array** and passes that whole array into the first parameter `$Price`, leaving `$DiscountPercent` empty!',
        fix: 'Call functions with spaces and named parameters: `Get-DiscountedCost -Price 200 -DiscountPercent 15`.',
      },
      {
        mistake: 'Leaking accidental output into the function\'s return value',
        why: 'Commands like `New-Item` or an uncaptured array append send objects to the output stream, which silently merges with your intended return value.',
        fix: 'Suppress side-effect output with `$null = New-Item ...` or use `Write-Verbose` for debug messages.',
      },
      {
        mistake: 'Naming functions `chk()` or `doStuff()` instead of `Verb-Noun`',
        why: 'Non-standard names break PowerShell discovery (`Get-Command -Verb Test`) and look unprofessional in team modules.',
        fix: 'Always use an approved verb (`Get-`, `Test-`, `Set-`, `New-`, `Restart-`) plus a singular noun: `Test-DiskHealth`.',
      },
    ],
    interviewTips: [
      'A classic PowerShell gotcha question: **"What happens if you call `Add-Numbers(2, 3)` in PowerShell?"** Answer: PowerShell treats `(2, 3)` as a single array argument passed to the first parameter; functions must be called like commands using spaces (`Add-Numbers -A 2 -B 3`).',
      'Mention **`[CmdletBinding()]`** when asked how to write production-grade functions — it unlocks common parameters like `-Verbose`, `-Debug`, `-ErrorAction`, and `-WhatIf` (with `SupportsShouldProcess`).',
      'Explain PowerShell\'s output stream behavior: everything emitted inside a function goes down the pipeline, so use `Write-Output` for data, `Write-Verbose` for progress logs, and `$null = ...` to discard unwanted return values.',
    ],
    styleGuide: {
      title: 'Cmdlet-Quality PowerShell Functions',
      messyCode: `function chk($p){if($p -ge 90){Write-Host "CRITICAL"}elseif($p -ge 80){Write-Host "WARN"}else{Write-Host "OK"}}`,
      cleanCode: `function Test-DiskHealth {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [int]$Percent
    )

    if ($Percent -ge 90) {
        Write-Output "CRITICAL"
    } elseif ($Percent -ge 80) {
        Write-Output "WARN"
    } else {
        Write-Output "OK"
    }
}`,
      whyBetter:
        '`Verb-Noun` naming (`Test-DiskHealth`), `[CmdletBinding()]`, typed `[int]` parameter validation, `Write-Output`, and clean multi-line formatting make the function behave just like a built-in PowerShell cmdlet.',
      rules: [
        'Name every function `ApprovedVerb-SingularNoun` (`Test-DiskHealth`, `Get-ServerSummary`).',
        'Declare parameters inside a `param(...)` block with explicit types (`[int]`, `[string]`).',
        'Add `[CmdletBinding()]` for real scripts so `-Verbose` and `-ErrorAction` work automatically.',
        'Call functions with named parameters (`-Percent 92`), never `Func(a, b)` syntax.',
      ],
    },
    practiceQuestionIds: ['ps-21'],
  },

  // 12. [PSCustomObject]
  {
    id: 'kb-ps-custom-objects',
    track: 'powershell',
    topicGroupId: 'objects-json',
    title: '[PSCustomObject]',
    subtitle: 'Build clean, structured objects from your scripts so results plug straight into tables, CSVs, and JSON.',
    readMinutes: 4,
    mentalModel:
      'Instead of scribbling server metrics onto a messy sticky note (`"db-01 | Yes | 0"`), **`[PSCustomObject]`** puts your data into a clean index card with labeled fields (`Server`, `Healthy`, `Alerts`). Humans see a neat table on screen, and PowerShell can sort, filter, or export those cards anywhere.',
    sections: [
      {
        heading: '1. Creating a `[PSCustomObject]`',
        body: 'Write a PowerShell hashtable `@{ Key = Value }` and put **`[PSCustomObject]`** right in front of it. PowerShell preserves the exact property order you wrote and turns it into a lightweight, first-class object that formats as a clean table.',
        code: `$report = [PSCustomObject]@{
    Server  = "db-01"
    Healthy = "Yes"
    Alerts  = 0
}

$report`,
        note: 'Put each property on its own line (no commas between properties! Commas are a JavaScript/Python habit that causes syntax errors in PowerShell hashtables).',
      },
      {
        heading: '2. Why Objects Beat Formatted Text',
        body: 'If your monitoring script prints `"Server: db-01, Alerts: 0"` using `Write-Host`, nobody can filter `Where-Object { $_.Alerts -gt 0 }` or open it in Excel. Returning `[PSCustomObject]` gives you human-readable tables **and** full pipeline power at the exact same time.',
        code: `$servers = @("web-01", "db-01", "api-01")

$inventory = foreach ($name in $servers) {
    [PSCustomObject]@{
        Server    = $name
        CheckedAt = (Get-Date -Format "yyyy-MM-dd HH:mm")
        Status    = "Healthy"
    }
}

# Works immediately with Sort-Object, Export-Csv, or ConvertTo-Json!
$inventory | Sort-Object Server | Export-Csv "report.csv" -NoTypeInformation`,
      },
      {
        heading: '3. Accessing & Updating Properties',
        body: 'Read any field on a `[PSCustomObject]` with simple dot notation (`$report.Server`). You can also update an existing property directly, or pipe the object straight into `Where-Object`, `Select-Object`, or `ConvertTo-Json`.',
        code: `$summary = [PSCustomObject]@{
    Host   = "app-01"
    CPU    = 72
    Status = "Healthy"
}

Write-Output "Host $($summary.Host) is at $($summary.CPU)% CPU"
$summary.Status = "Warning"
$summary`,
      },
    ],
    visual: {
      type: 'dict-lookup',
      title: 'Structured [PSCustomObject] Properties',
      caption: 'Click any property on `$report` to see how `[PSCustomObject]` stores named columns cleanly.',
      data: {
        name: '$report',
        entries: [
          { key: 'Server', value: '"db-01"' },
          { key: 'Healthy', value: '"Yes"' },
          { key: 'Alerts', value: '0' },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Putting commas between properties inside `@{ ... }` like a Python dict or JSON object',
        why: 'In PowerShell, a comma creates an **array**! Writing `Server = "db-01",` glues the next line into a broken array or throws a syntax error.',
        fix: 'Separate properties with newlines (or semicolons `;` on one line), never commas.',
      },
      {
        mistake: 'Creating a plain hashtable `@{ ... }` instead of `[PSCustomObject]@{ ... }` for reports',
        why: 'Plain hashtables do not preserve key order and export terribly to `Export-Csv` (writing metadata columns like `Count` and `Keys` instead of your data).',
        fix: 'Always prefix with `[PSCustomObject]` before `@{ ... }` when building output rows.',
      },
      {
        mistake: 'Misspelling the type accelerator as `[PSCustomObj]` or forgetting the `@` sign',
        why: 'PowerShell requires the exact type `[PSCustomObject]` immediately followed by `@{ ... }`.',
        fix: 'Write `[PSCustomObject]@{ ... }` with no typo and with the `@` before `{`.',
      },
    ],
    interviewTips: [
      'When asked **"How do you combine data from two different commands (like computer info + disk space) into one clean report?"**, answer: "Loop through the servers and emit a **`[PSCustomObject]@{ ... }`** for each server — then pipe the result straight to `Export-Csv`, `ConvertTo-Json`, or `Where-Object`."',
      'Explain why `[PSCustomObject]@{ ... }` replaced the older `New-Object PSObject -Property @{ ... }`: it is faster, cleaner to read, and preserves property order automatically.',
      'Always mention keeping **one object schema** (same property names on every object) when outputting multiple `[PSCustomObject]` rows, because `Export-Csv` builds its headers from the first object.',
    ],
    styleGuide: {
      title: 'Return Structured Objects, Not Dead Text',
      messyCode: `Write-Host "Server: db-01 | Healthy: Yes | Alerts: 0"`,
      cleanCode: `[PSCustomObject]@{
    Server  = "db-01"
    Healthy = "Yes"
    Alerts  = 0
}`,
      whyBetter:
        '`Write-Host` prints dead text that cannot be filtered, sorted, or exported. Returning `[PSCustomObject]` looks clean on screen AND plugs straight into CSV, JSON, and monitoring pipelines.',
      rules: [
        'Return `[PSCustomObject]@{ ... }` from audit, inventory, and health-check functions.',
        'Use newlines (never commas) between properties inside `@{ ... }`.',
        'Align `=` signs vertically for easy scanning in multi-property objects.',
        'Keep the exact same property names on every object in a collection so `Export-Csv` stays clean.',
      ],
    },
    practiceQuestionIds: ['ps-6', 'ps-23'],
  },

  // 13. ConvertTo-Json / ConvertFrom-Json
  {
    id: 'kb-ps-json',
    track: 'powershell',
    topicGroupId: 'objects-json',
    title: 'ConvertTo-Json & ConvertFrom-Json',
    subtitle: 'Turn PowerShell objects into clean JSON for APIs and webhooks, and parse JSON config files back into objects.',
    readMinutes: 4,
    mentalModel:
      'Think of JSON as the universal shipping language of the internet — Slack, Teams, Jira, and REST APIs all speak it. **`ConvertTo-Json`** packs your PowerShell objects into a JSON box for shipping out; **`ConvertFrom-Json`** unpacks an incoming JSON box back into live PowerShell objects with `.Property` access.',
    sections: [
      {
        heading: '1. Exporting Objects to JSON with `ConvertTo-Json`',
        body: 'Pipe any PowerShell object — a `[PSCustomObject]`, a service list, or a filtered process — straight into **`ConvertTo-Json`** to generate valid JSON text. Add **`-Compress`** when sending a compact single-line payload to an API or webhook.',
        code: `# Serialize the top CPU process as JSON
Get-Process |
    Sort-Object CPU -Descending |
    Select-Object Name, CPU -First 1 |
    ConvertTo-Json

# Send a compact alert payload from a custom object
[PSCustomObject]@{
    Host   = "app-01"
    CPU    = 72
    Status = "Healthy"
} | ConvertTo-Json -Compress`,
        note: 'Piping a single object produces a JSON object `{ ... }`; piping multiple objects produces a JSON array `[ { ... }, { ... } ]`.',
      },
      {
        heading: '2. Reading JSON Back with `ConvertFrom-Json`',
        body: 'Use **`Get-Content -Raw`** together with **`ConvertFrom-Json`** to load a JSON config file or API response into a real PowerShell object. Once converted, you can read nested fields with simple dot notation like `$config.database.port`.',
        code: `# Read a JSON config file into a live object
$config = Get-Content -Path "config.json" -Raw | ConvertFrom-Json

Write-Output "App: $($config.appName)"
Write-Output "Port: $($config.port)"

# Parse a raw JSON string directly
$payload = '{"host":"web-01","alerts":2}' | ConvertFrom-Json
if ($payload.alerts -gt 0) {
    Write-Output "Alert on $($payload.host)"
}`,
      },
      {
        heading: '3. Watch Out for `-Depth` on Nested Objects!',
        body: 'By default, `ConvertTo-Json` only converts **2 levels deep**. Any nested object deeper than 2 levels silently turns into a useless type-name string like `"System.Object[]"`. Whenever your object has nested structures, pass **`-Depth 5`** (or higher) so nothing gets truncated.',
        code: `$report = [PSCustomObject]@{
    Cluster = "prod-east"
    Checks  = @{
        Database = @{
            Host   = "db-01"
            Status = "Online"
        }
    }
}

# Always specify -Depth for nested objects!
$report | ConvertTo-Json -Depth 5`,
        note: 'Need to force a single item to stay a JSON array `[ { ... } ]` for an API that always expects a list? Add **`-AsArray`** in PowerShell 7 (`ConvertTo-Json -AsArray`).',
      },
    ],
    visual: {
      type: 'ps-pipeline',
      title: 'Object Pipeline → JSON Payload',
      caption: 'Toggle to watch the top process get isolated and serialized into clean JSON fields.',
      data: {
        stage1: 'Sort-Object CPU -Descending',
        stage2: 'Select-Object Name, CPU -First 1 | ConvertTo-Json',
        objects: [
          { name: '"Name": "sqlservr"', metric: '"CPU": 95', pass: true },
          { name: '"Name": "chrome"', metric: '"CPU": 84.2', pass: false },
          { name: '"Name": "code"', metric: '"CPU": 62.5', pass: false },
          { name: '"Name": "notepad"', metric: '"CPU": 1.4', pass: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting `-Depth` when converting nested objects to JSON',
        why: '`ConvertTo-Json` defaults to `-Depth 2`, silently flattening deeper levels into strings like `"System.Collections.Hashtable"` with only a warning.',
        fix: 'Pass an explicit depth like `ConvertTo-Json -Depth 5` whenever objects are nested.',
      },
      {
        mistake: 'Piping raw `Get-Process` directly into `ConvertTo-Json` without `Select-Object`',
        why: 'Live .NET objects like processes have dozens of huge internal properties, producing thousands of lines of bloated JSON.',
        fix: 'Trim to just the needed columns first: `Select-Object Name, CPU | ConvertTo-Json`.',
      },
      {
        mistake: 'Forgetting `-Raw` on `Get-Content` before `ConvertFrom-Json`',
        why: 'Without `-Raw`, `Get-Content` sends one line at a time, which breaks multi-line JSON parsing in older PowerShell versions and runs slower.',
        fix: 'Always read JSON files with `Get-Content -Path "config.json" -Raw | ConvertFrom-Json`.',
      },
    ],
    interviewTips: [
      'A classic senior PowerShell interview trap: **"Why did my nested JSON field turn into `System.Object[]` after `ConvertTo-Json`?"** Answer right away: "`ConvertTo-Json` defaults to `-Depth 2`; pass `-Depth 5` (or higher) to serialize deeper nested objects."',
      'Show the clean end-to-end alert pattern interviewers love: `Get-Service | Where-Object { $_.Status -eq "Stopped" } | Sort-Object Name | Select-Object Name, DisplayName | ConvertTo-Json`.',
      'Mention **`Invoke-RestMethod`** as the next step in real automation — it automatically parses JSON responses for you, and pairs cleanly with `ConvertTo-Json -Compress` for `-Body` payloads.',
    ],
    styleGuide: {
      title: 'Clean JSON Pipelines for APIs & Configs',
      messyCode: `Get-Service | ? { $_.Status -eq "Stopped" } | ConvertTo-Json`,
      cleanCode: `Get-Service |
    Where-Object { $_.Status -eq "Stopped" } |
    Sort-Object Name |
    Select-Object Name, DisplayName |
    ConvertTo-Json -Depth 4`,
      whyBetter:
        'Selecting only `Name, DisplayName` keeps the JSON payload tiny and clean instead of dumping 20 internal service properties, sorting makes output predictable, and `-Depth 4` prevents silent truncation.',
      rules: [
        'Always narrow properties with `Select-Object` before piping system objects into `ConvertTo-Json`.',
        'Pass `-Depth 5` (or appropriate depth) whenever serializing nested objects.',
        'Use `Get-Content -Path ... -Raw | ConvertFrom-Json` when loading JSON files.',
        'Use `ConvertTo-Json -Compress` when sending payloads to REST APIs or log aggregators.',
      ],
    },
    practiceQuestionIds: ['ps-18', 'ps-20', 'ps-23'],
  },
  {
    id: 'kb-ps-error-handling',
    track: 'powershell',
    topicGroupId: 'control-loops',
    title: 'Error Handling (try / catch, -ErrorAction Stop & throw)',
    subtitle: 'Catching cmdlet failures reliably, understanding terminating vs. non-terminating errors, and cleaning up with finally.',
    readMinutes: 5,
    mentalModel:
      'PowerShell splits errors into two kinds: **non-terminating errors** (a yellow flag — PowerShell prints red text and keeps going, completely **ignoring `catch`**) and **terminating errors** (a red flag — stops immediately and jumps into **`catch { }`**). Adding **`-ErrorAction Stop`** turns any cmdlet error into a red flag so `try / catch` actually catches it.',
    sections: [
      {
        heading: '1. `try / catch` + `-ErrorAction Stop` (The #1 Rule)',
        body: 'Most built-in cmdlets (`Get-Content`, `Get-Service`, `Get-ChildItem`) produce **non-terminating** errors by default, which sail right past `catch { }`. Always add **`-ErrorAction Stop`** (or set `$ErrorActionPreference = "Stop"`) inside `try { }` so failures jump cleanly into `catch`.',
        code: `try {
    $lines = Get-Content -Path "missing.log" -ErrorAction Stop
    Write-Output "Loaded $($lines.Count) lines"
} catch {
    Write-Output "File not found: $($_.Exception.Message)"
}`,
        note: 'Inside `catch { }`, **`$_`** (or `$PSItem`) is the error record, and **`$_.Exception.Message`** is the clean human-readable error message.',
      },
      {
        heading: '2. Always-Run Cleanup With `finally { }`',
        body: 'Code inside **`finally { }`** runs **no matter what** — whether `try` succeeded or `catch` handled an error. Use it to close database connections, remove temp files, or print a final audit status.',
        code: `try {
    Get-Service -Name "FakeSvc" -ErrorAction Stop
} catch {
    Write-Output "Failed: $($_.Exception.Message)"
} finally {
    Write-Output "Audit complete"
}`,
      },
      {
        heading: '3. Script-Wide `$ErrorActionPreference` & Custom `throw`',
        body: 'Instead of repeating `-ErrorAction Stop` on 20 lines, set **`$ErrorActionPreference = "Stop"`** near the top of your script. When validating your own parameters or config values, use **`throw "message"`** to raise an immediate terminating error.',
        code: `$ErrorActionPreference = "Stop"
$port = 0

try {
    if ($port -le 0) {
        throw "Invalid port"
    }
    Write-Output "Connecting on port $port"
} catch {
    Write-Output "Error: $($_.Exception.Message)"
}`,
      },
      {
        heading: '4. Quiet Probing With `-ErrorAction SilentlyContinue`',
        body: 'When checking if an optional process or file exists without needing a `try/catch` block, pass **`-ErrorAction SilentlyContinue`** and inspect whether the result variable is `$null`.',
        code: `$svc = Get-Service -Name "Spooler" -ErrorAction SilentlyContinue
if ($null -eq $svc) {
    Write-Output "Spooler is not installed"
}`,
      },
    ],
    visual: {
      type: 'flow-branch',
      title: 'Terminating vs. Non-Terminating Errors in PowerShell',
      caption: 'Toggle `-ErrorAction Stop` (`1` = On, `0` = Off) to see why `catch` only fires on terminating errors.',
      data: {
        variable: 'useErrorActionStop',
        min: 0,
        max: 1,
        initial: 1,
        threshold: 1,
        trueBranch: 'Terminating error → jumps into catch { }',
        falseBranch: 'Non-terminating error → SKIPS catch { }!',
      },
    },
    gotchas: [
      {
        mistake: 'Writing `try { Get-Content "missing.log" } catch { ... }` without `-ErrorAction Stop`',
        why: '`Get-Content` throws a non-terminating error by default, so PowerShell prints red error text and NEVER runs your `catch` block.',
        fix: 'Add **`-ErrorAction Stop`** on the cmdlet (or set `$ErrorActionPreference = "Stop"` at the top of the script).',
      },
      {
        mistake: 'Writing `"Failed: $_.Exception.Message"` inside double quotes',
        why: 'PowerShell only expands `$var` directly in quotes — dot properties like `.Exception.Message` get printed literally unless wrapped in `$(...)`.',
        fix: 'Wrap property access in subexpression syntax: **`"Failed: $($_.Exception.Message)"`**.',
      },
      {
        mistake: 'Leaving an empty `catch { }` block',
        why: 'Swallowing errors silently hides outages, permission issues, and typos during automation runs.',
        fix: 'Always log `$($_.Exception.Message)` (or write a clear warning/fallback) inside `catch`.',
      },
    ],
    interviewTips: [
      'This is the #1 PowerShell interview question: **"Why did my `try/catch` block not catch an error from `Get-Item` or `Get-Service`?"** Answer: "Because cmdlets throw **non-terminating errors** by default; `catch` only catches **terminating errors**, so you must add **`-ErrorAction Stop`** or set **`$ErrorActionPreference = \'Stop\'`**."',
      'Mention **`$_.Exception.Message`** for logging clean error reasons and **`finally { }`** for guaranteed resource cleanup.',
      'Explain when to use **`-ErrorAction SilentlyContinue`** (checking optional resources cleanly) vs **`-ErrorAction Stop`** (critical steps that must trigger `catch`).',
    ],
    styleGuide: {
      title: 'Reliable, Interview-Ready PowerShell Error Handling',
      messyCode: `try {
    Get-Content "missing.log"
} catch {
}`,
      cleanCode: `$ErrorActionPreference = "Stop"

try {
    $content = Get-Content -Path "missing.log" -ErrorAction Stop
    Write-Output $content
} catch {
    Write-Output "Failed to read config: $($_.Exception.Message)"
} finally {
    Write-Output "Cleanup complete"
}`,
      whyBetter:
        'Adding `-ErrorAction Stop` guarantees `catch` actually fires, `$($_.Exception.Message)` logs the exact root cause instead of swallowing it silently, and `finally` ensures cleanup always runs.',
      rules: [
        'Always pass `-ErrorAction Stop` (or set `$ErrorActionPreference = "Stop"`) when using `try / catch`.',
        'Never leave an empty `catch { }` block — always log `$($_.Exception.Message)` or handle the fallback explicitly.',
        'Wrap `$_.Exception.Message` in `$(...)` when placing it inside double-quoted strings.',
        'Use `throw "Clear reason"` to fail fast on invalid inputs or config values.',
      ],
    },
    practiceQuestionIds: ['ps-25', 'ps-26', 'ps-27'],
  },
  {
    id: 'kb-ps-modules',
    track: 'powershell',
    topicGroupId: 'modules',
    title: 'Building Modules (Public & Private Functions)',
    subtitle: 'Organizing reusable PowerShell tools into .psm1 and .psd1 modules with clean Public commands and hidden Private helpers.',
    readMinutes: 6,
    mentalModel:
      'Think of a PowerShell module like a restaurant. Your **Public** functions are the printed menu customers are allowed to order from, your **Private** functions are the kitchen prep steps behind the swinging door, the **`.psm1`** file is the manager connecting kitchen to dining room, and the **`.psd1`** manifest is the sign out front listing every dish on the menu so PowerShell knows what is inside before even loading the file.',
    sections: [
      {
        heading: '1. The Standard Module Folder Layout',
        body: 'Once a script grows past a few helper functions, copying `.ps1` files around turns into a maintenance headache. Production PowerShell teams package related tools in a folder whose **name matches the `.psm1` and `.psd1` files**, splitting user-facing commands into **`Public/`** and internal helpers into **`Private/`**.',
        code: `ServerTools/
├── ServerTools.psd1          # Manifest: metadata + explicit FunctionsToExport
├── ServerTools.psm1          # Root loader: dot-sources Private & Public files
├── Public/
│   ├── Get-HostBanner.ps1    # Exported: callers can run this directly
│   └── Get-DiskAlert.ps1     # Exported: callers can run this directly
└── Private/
    ├── Format-HostTag.ps1    # Hidden: internal helper only
    └── ConvertTo-AlertText.ps1`,
        note: 'Put one function per `.ps1` file and name the file after the function (for example, `Get-HostBanner.ps1` defines `function Get-HostBanner`).',
      },
      {
        heading: '2. Keeping Helpers Hidden With `Export-ModuleMember`',
        body: 'By default, PowerShell exports **every** function defined inside a `.psm1` file — including your private helpers. Calling **`Export-ModuleMember -Function`** at the bottom of the `.psm1` locks down what callers can see, while your Public functions can still call Private helpers freely inside the module.',
        code: `# Private helper — NOT exported to callers
function Format-HostTag {
    param([string]$HostName)
    return "[HOST:$HostName]"
}

# Public command — exported and visible to users
function Get-HostBanner {
    param([string]$HostName)
    $tag = Format-HostTag -HostName $HostName
    Write-Output "$tag ONLINE"
}

# Expose ONLY the public command
Export-ModuleMember -Function Get-HostBanner`,
        note: 'After importing a module, run `Get-Command -Module ServerTools` to confirm that ONLY your Public functions appear.',
      },
      {
        heading: '3. Dynamic `.psm1` Loader Using `$PSScriptRoot`',
        body: 'Instead of pasting 20 functions into one giant `.psm1` file, a clean `.psm1` uses **`$PSScriptRoot`** (the folder where the `.psm1` lives) to dot-source every `.ps1` file in `Private/` and `Public/`, then exports only the `Public/` filenames (`$Public.BaseName`).',
        code: `# ServerTools.psm1
$Private = @(Get-ChildItem -Path "$PSScriptRoot\\Private\\*.ps1" -ErrorAction SilentlyContinue)
$Public  = @(Get-ChildItem -Path "$PSScriptRoot\\Public\\*.ps1"  -ErrorAction SilentlyContinue)

# Dot-source every script file into the module scope
foreach ($file in @($Private + $Public)) {
    try {
        . $file.FullName
    } catch {
        Write-Error "Failed to load $($file.FullName): $($_.Exception.Message)"
    }
}

# Export ONLY functions from the Public folder
Export-ModuleMember -Function $Public.BaseName`,
      },
      {
        heading: '4. Creating the Module Manifest (`.psd1`) & Reloading',
        body: 'Generate the `.psd1` manifest with **`New-ModuleManifest`** and list your public functions explicitly in **`-FunctionsToExport`**. While developing locally, always pass **`-Force`** to `Import-Module` so PowerShell reloads your latest edits instead of keeping the old copy cached in memory.',
        code: `# Generate the manifest once
New-ModuleManifest \`
    -Path ".\\ServerTools\\ServerTools.psd1" \`
    -RootModule "ServerTools.psm1" \`
    -ModuleVersion "1.0.0" \`
    -FunctionsToExport @("Get-HostBanner", "Get-DiskAlert")

# Reload during development and verify exported commands
Import-Module ".\\ServerTools\\ServerTools.psd1" -Force
Get-Command -Module ServerTools`,
      },
    ],
    visual: {
      type: 'linux-tree',
      title: 'How Public & Private Files Live Inside a Module',
      caption: 'Files in `Public/` are exported as user commands; files in `Private/` stay internal.',
      data: {
        mode: 'module',
        root: 'ServerTools/',
        items: [
          { name: 'ServerTools.psd1', type: 'file', match: true },
          { name: 'ServerTools.psm1', type: 'file', match: true },
          { name: 'Public/Get-HostBanner.ps1', type: 'file', match: true },
          { name: 'Public/Get-DiskAlert.ps1', type: 'file', match: true },
          { name: 'Private/Format-HostTag.ps1', type: 'file', match: false },
          { name: 'Private/ConvertTo-AlertText.ps1', type: 'file', match: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Leaving out `Export-ModuleMember` or setting `FunctionsToExport = "*"`',
        why: 'Omitting `Export-ModuleMember` exposes every internal helper function, and `FunctionsToExport = "*"` slows down PowerShell auto-discovery and leaks private helpers.',
        fix: 'Export only public functions with `Export-ModuleMember -Function ...` in `.psm1` AND list them explicitly in `FunctionsToExport` in `.psd1`.',
      },
      {
        mistake: 'Re-running `Import-Module ./ServerTools.psd1` without `-Force` after editing code',
        why: 'If a module is already loaded in your session, `Import-Module` silently skips reloading it — making it look like your code edits did nothing.',
        fix: 'Always use **`Import-Module ./ServerTools.psd1 -Force`** while developing and testing changes.',
      },
      {
        mistake: 'Using relative paths like `./Private/*.ps1` inside `.psm1`',
        why: 'Relative paths depend on whatever folder the user happens to be sitting in (`pwd`), so the module breaks when imported from another directory.',
        fix: 'Always anchor internal paths to **`$PSScriptRoot`** (`"$PSScriptRoot\\Private\\*.ps1"`).',
      },
    ],
    interviewTips: [
      'When asked **"What is the difference between a `.psm1` and a `.psd1` file?"**, answer crisply: **`.psm1`** is the PowerShell script module containing (or loading) the actual functions, while **`.psd1`** is the metadata manifest describing version, author, dependencies, `RootModule`, and `FunctionsToExport`.',
      'Explain **why we separate `Public/` and `Private/`**: Public functions form a stable, documented contract for callers (with approved `Verb-Noun` names), while Private helpers can be refactored anytime without breaking anyone else’s scripts.',
      'Mention **`$env:PSModulePath`**: placing the `ServerTools` folder inside a directory listed in `$env:PSModulePath` lets PowerShell auto-load your module the instant someone types `Get-HostBanner`.',
    ],
    styleGuide: {
      title: 'Clean Module Encapsulation',
      messyCode: `# Everything dumped in one .psm1 with no exports control
function helper1 { param($x) "[$x]" }
function doStuff {
    param($x)
    Write-Output (helper1 $x)
}
# Both helper1 and doStuff leak into the user's session!`,
      cleanCode: `# Private helper stays internal
function Format-HostTag {
    param([string]$HostName)
    return "[HOST:$HostName]"
}

# Public cmdlet follows approved Verb-Noun naming
function Get-HostBanner {
    param([string]$HostName)
    $tag = Format-HostTag -HostName $HostName
    Write-Output "$tag ONLINE"
}

Export-ModuleMember -Function Get-HostBanner`,
      whyBetter:
        'Approved `Verb-Noun` names (`Get-HostBanner`) feel native to PowerShell, `Export-ModuleMember` hides internal helpers cleanly, and separating Public from Private makes the module safe to evolve over time.',
      rules: [
        'Keep one function per `.ps1` file under `Public/` or `Private/`, named identically to the function.',
        'Always restrict exports with `Export-ModuleMember` in `.psm1` and explicit `FunctionsToExport` in `.psd1`.',
        'Use `$PSScriptRoot` (never relative `.\\` paths) when dot-sourcing files inside `.psm1`.',
        'Use approved PowerShell verbs (`Get-Verb`) for all Public function names.',
      ],
    },
    practiceQuestionIds: ['ps-28', 'ps-29', 'ps-30'],
  },
];
