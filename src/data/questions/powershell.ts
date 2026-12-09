import type { Question } from '../../types';

export const POWERSHELL_QUESTIONS: Question[] = [
  // ================= BEGINNER (4) =================
  {
    id: 'ps-1',
    track: 'powershell',
    order: 1,
    topic: 'Variables & Output',
    title: 'Show a Server Banner',
    difficulty: 'Beginner',
    description:
      'Store `"web-01"` in `$server` and `"Online"` in `$status`, then output `"web-01 is Online"` using `Write-Output`.',
    shortExplanation:
      'PowerShell variables always start with `$`. Inside double quotes (`"..."`), PowerShell automatically fills in `$variable` values.',
    visual: {
      type: 'variable-boxes',
      title: 'Double-Quote Expansion in PowerShell',
      caption: 'See how `$server` and `$status` plug straight into a double-quoted string.',
      data: {
        boxes: [
          { name: '$server', value: '"web-01"', type: 'string' },
          { name: '$status', value: '"Online"', type: 'string' },
        ],
        template: 'Write-Output "$server is $status"',
        result: 'web-01 is Online',
      },
    },
    challengeStarter: `# Create $server set to "web-01"
# Create $status set to "Online"
# Use Write-Output to print: web-01 is Online
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the missing variable names to print the banner.',
      starterCode: `$server = "web-01"
$status = ___
Write-Output "$___ is $status"
`,
    },
    hints: [
      'Set `$status = "Online"`.',
      'Use double quotes (not single quotes) so `$server` expands.',
      'Write `Write-Output "$server is $status"`.',
    ],
    answer: `$server = "web-01"
$status = "Online"
Write-Output "$server is $status"`,
    answerExplanation:
      'Double quotes expand `$server` and `$status` automatically. (Single quotes would print the literal text `$server`.)',
    relatedCheatsheetIds: ['ps-cs-vars'],
    validation: {
      psChecks: [
        { label: 'Uses Write-Output', type: 'command_includes', expected: 'write-output' },
        { label: 'Exact output matches "web-01 is Online"', type: 'stdout_exact', expected: 'web-01 is Online' },
      ],
    },
  },
  {
    id: 'ps-8',
    track: 'powershell',
    order: 2,
    topic: 'Selecting Columns',
    title: 'Pick Process Name and CPU',
    difficulty: 'Beginner',
    description:
      'Run `Get-Process` and pipe it to `Select-Object` to display only the `Name` and `CPU` columns for all 6 processes.',
    shortExplanation:
      '`Select-Object Col1, Col2` trims noisy command output down to just the properties you want to inspect.',
    contextNote: 'Sandbox has 6 processes (`chrome`, `code`, `pwsh`, `notepad`, `sqlservr`, `explorer`).',
    visual: {
      type: 'ps-pipeline',
      title: 'Picking Only Needed Properties',
      caption: '`Select-Object Name, CPU` keeps all objects but narrows their columns.',
      data: {
        stage1: 'Get-Process',
        stage2: 'Select-Object Name, CPU',
        objects: [
          { name: 'chrome', metric: 'CPU: 84.2', pass: true },
          { name: 'code', metric: 'CPU: 62.5', pass: true },
          { name: 'pwsh', metric: 'CPU: 12.1', pass: true },
          { name: 'sqlservr', metric: 'CPU: 95.0', pass: true },
        ],
      },
    },
    challengeStarter: `# Get all processes
# Pipe to Select-Object to keep only Name and CPU
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the two property names after `Select-Object`.',
      starterCode: `Get-Process | Select-Object ___, ___
`,
    },
    hints: [
      'Separate multiple properties with a comma `,`.',
      'Pass `Name, CPU` after `Select-Object`.',
      'Run `Get-Process | Select-Object Name, CPU`.',
    ],
    answer: `Get-Process | Select-Object Name, CPU`,
    answerExplanation:
      '`Select-Object Name, CPU` creates clean objects with just those two columns.',
    relatedCheatsheetIds: ['ps-cs-sort'],
    validation: {
      psChecks: [
        { label: 'Uses Get-Process', type: 'command_includes', expected: 'get-process' },
        { label: 'Uses Select-Object', type: 'command_includes', expected: 'select-object' },
        { label: 'Returns all 6 processes', type: 'object_count', expected: 6 },
        { label: 'Includes CPU header', type: 'stdout_includes', expected: 'CPU' },
      ],
    },
  },
  {
    id: 'ps-7',
    track: 'powershell',
    order: 3,
    topic: 'Filtering Services',
    title: 'List Running Services',
    difficulty: 'Beginner',
    description:
      'Use `Get-Service` and `Where-Object` to display only services whose `Status` equals `"Running"`.',
    shortExplanation:
      'Every service object has a `.Status` property (`Running` or `Stopped`). Filter it cleanly with `Where-Object { $_.Status -eq "Running" }`.',
    contextNote: 'Running services in sandbox: `wuauserv`, `Dhcp`, `Dnscache`.',
    visual: {
      type: 'ps-pipeline',
      title: 'Keeping Only Running Services',
      caption: 'Toggle to see `Where-Object` isolate active services.',
      data: {
        stage1: 'Get-Service',
        stage2: 'Where-Object { $_.Status -eq "Running" }',
        objects: [
          { name: 'wuauserv', metric: 'Running', pass: true },
          { name: 'Spooler', metric: 'Stopped', pass: false },
          { name: 'Dhcp', metric: 'Running', pass: true },
          { name: 'WinRM', metric: 'Stopped', pass: false },
          { name: 'Dnscache', metric: 'Running', pass: true },
        ],
      },
    },
    challengeStarter: `# Get all services
# Keep only services where Status equals "Running"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the status value inside `Where-Object`.',
      starterCode: `Get-Service | Where-Object { $_.Status -eq "___" }
`,
    },
    hints: [
      'Use `-eq` to check equality in PowerShell.',
      'Compare `$_.Status` against `"Running"`.',
      'Run `Get-Service | Where-Object { $_.Status -eq "Running" }`.',
    ],
    answer: `Get-Service | Where-Object { $_.Status -eq "Running" }`,
    answerExplanation:
      '`Where-Object` inspects each service object and passes through `wuauserv`, `Dhcp`, and `Dnscache`.',
    relatedCheatsheetIds: ['ps-cs-where', 'ps-cs-service'],
    validation: {
      psChecks: [
        { label: 'Uses Get-Service', type: 'command_includes', expected: 'get-service' },
        { label: 'Returns 3 running services', type: 'object_count', expected: 3 },
        { label: 'Matches wuauserv, Dhcp, Dnscache', type: 'object_field_values', target: 'Name', expected: ['wuauserv', 'Dhcp', 'Dnscache'] },
      ],
    },
  },
  {
    id: 'ps-2',
    track: 'powershell',
    order: 4,
    topic: 'Object Pipeline',
    title: 'Filter Heavy CPU Processes',
    difficulty: 'Beginner',
    description:
      'Run `Get-Process` and pipe (`|`) it to `Where-Object` to keep only processes where `CPU` is greater than `50`.',
    shortExplanation:
      'Unlike plain text shells, PowerShell passes structured objects down the pipe. `Where-Object` checks a property on each object using `$_` and operators like `-gt` (greater than).',
    contextNote: 'Sandbox processes: sqlservr (95), chrome (84.2), code (62.5), explorer (18.3), pwsh (12.1), notepad (1.4).',
    visual: {
      type: 'ps-pipeline',
      title: 'How the PowerShell Object Pipeline Works',
      caption: 'Step through how live process objects pass through `Where-Object { $_.CPU -gt 50 }`.',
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
    challengeStarter: `# Get all running processes
# Pipe to Where-Object to keep only processes with CPU greater than 50
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'PowerShell does NOT use `>` for greater-than (`>` redirects to a file!). Fix the operator.',
      starterCode: `Get-Process | Where-Object { $_.CPU > 50 }
`,
    },
    hints: [
      'In PowerShell, comparison operators use dashes like `-eq`, `-gt`, `-lt`.',
      'Replace `>` with `-gt` (greater than).',
      'Run `Get-Process | Where-Object { $_.CPU -gt 50 }`.',
    ],
    answer: `Get-Process | Where-Object { $_.CPU -gt 50 }`,
    answerExplanation:
      '`-gt` compares numbers properly (`>` would try to write output to a file named `50`). Only `chrome`, `code`, and `sqlservr` pass.',
    relatedCheatsheetIds: ['ps-cs-where'],
    validation: {
      psChecks: [
        { label: 'Uses Get-Process', type: 'command_includes', expected: 'get-process' },
        { label: 'Uses Where-Object', type: 'command_includes', expected: 'where-object' },
        { label: 'Returns 3 heavy processes', type: 'object_count', expected: 3 },
        { label: 'Includes sqlservr', type: 'stdout_includes', expected: 'sqlservr' },
      ],
    },
  },

  // ================= EASY (4) =================
  {
    id: 'ps-3',
    track: 'powershell',
    order: 5,
    topic: 'Sort & Select',
    title: 'Top 3 Memory Users',
    difficulty: 'Easy',
    description:
      'Use `Get-Process`, sort by `MemoryMB` from highest to lowest (`-Descending`), and select only `Name` and `MemoryMB` for the `-First 3` processes.',
    shortExplanation:
      'Chain `Sort-Object` and `Select-Object` in one clean pipeline to rank items and keep only the columns and top rows you care about.',
    contextNote: 'Highest memory users in sandbox: sqlservr (1420 MB), chrome (920 MB), code (640 MB).',
    visual: {
      type: 'ps-pipeline',
      title: 'Sort + Select Pipeline',
      caption: 'See objects sorted by `MemoryMB` then trimmed to the top 3.',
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
    challengeStarter: `# Get processes
# Sort by MemoryMB descending
# Select Name and MemoryMB for the first 3 results
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the sort flag and the `-First` count.',
      starterCode: `Get-Process | Sort-Object MemoryMB -___ | Select-Object Name, MemoryMB -First ___
`,
    },
    hints: [
      'Use `-Descending` on `Sort-Object` to put the largest numbers first.',
      'Use `-First 3` on `Select-Object` to keep only the top 3 rows.',
      'Full pipeline: `Get-Process | Sort-Object MemoryMB -Descending | Select-Object Name, MemoryMB -First 3`.',
    ],
    answer: `Get-Process | Sort-Object MemoryMB -Descending | Select-Object Name, MemoryMB -First 3`,
    answerExplanation:
      'Each stage focuses on one job: fetch processes → sort highest memory first → pick only `Name` and `MemoryMB` for the top 3.',
    relatedCheatsheetIds: ['ps-cs-sort'],
    validation: {
      psChecks: [
        { label: 'Returns top 3 objects', type: 'object_count', expected: 3 },
        {
          label: 'Ordered top 3: sqlservr, chrome, code',
          type: 'object_field_values',
          target: 'Name',
          expected: ['sqlservr', 'chrome', 'code'],
        },
      ],
    },
  },
  {
    id: 'ps-4',
    track: 'powershell',
    order: 6,
    topic: 'System Services',
    title: 'List Stopped Services',
    difficulty: 'Easy',
    description:
      'Use `Get-Service` and `Where-Object` to list only services whose `Status` equals `"Stopped"`.',
    shortExplanation:
      'Checking service health is a daily Windows admin task. Use `-eq` inside `Where-Object` to match an exact status value.',
    contextNote: 'Sandbox services: Spooler (Stopped), wuauserv (Running), WinRM (Stopped), Dhcp (Running), BITS (Stopped), Dnscache (Running).',
    visual: {
      type: 'ps-pipeline',
      title: 'Filtering Windows Services',
      caption: 'Watch `Where-Object { $_.Status -eq "Stopped" }` isolate stopped services.',
      data: {
        stage1: 'Get-Service',
        stage2: 'Where-Object { $_.Status -eq "Stopped" }',
        objects: [
          { name: 'Spooler', metric: 'Stopped', pass: true },
          { name: 'wuauserv', metric: 'Running', pass: false },
          { name: 'WinRM', metric: 'Stopped', pass: true },
          { name: 'Dhcp', metric: 'Running', pass: false },
          { name: 'BITS', metric: 'Stopped', pass: true },
        ],
      },
    },
    challengeStarter: `# List all services with Get-Service
# Filter to keep only services where Status equals "Stopped"
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the equality operator (PowerShell uses `-eq`, not `==`).',
      starterCode: `Get-Service | Where-Object { $_.Status == "Stopped" }
`,
    },
    hints: [
      'PowerShell uses `-eq` instead of `==`.',
      'Check the property name: `$_.Status`.',
      'Run `Get-Service | Where-Object { $_.Status -eq "Stopped" }`.',
    ],
    answer: `Get-Service | Where-Object { $_.Status -eq "Stopped" }`,
    answerExplanation:
      '`-eq` checks equality (case-insensitive by default in PowerShell), returning Spooler, WinRM, and BITS.',
    relatedCheatsheetIds: ['ps-cs-where', 'ps-cs-service'],
    validation: {
      psChecks: [
        { label: 'Uses Get-Service', type: 'command_includes', expected: 'get-service' },
        { label: 'Returns 3 stopped services', type: 'object_count', expected: 3 },
        { label: 'Matches Spooler, WinRM, BITS', type: 'object_field_values', target: 'Name', expected: ['Spooler', 'WinRM', 'BITS'] },
      ],
    },
  },
  {
    id: 'ps-9',
    track: 'powershell',
    order: 7,
    topic: 'Counting Objects',
    title: 'Count All Log Files',
    difficulty: 'Easy',
    description:
      'Use `Get-ChildItem -Filter "*.log"` and pipe it into `Measure-Object` to count how many `.log` files exist.',
    shortExplanation:
      '`Measure-Object` counts how many objects came down the pipeline (like `wc -l` in Linux, but for objects).',
    contextNote: 'Folder contains 3 `.log` files: `app.log`, `error.log`, `audit.log`.',
    visual: {
      type: 'ps-pipeline',
      title: 'Counting Pipeline Objects',
      caption: '`Measure-Object` summarizes the 3 matching log files into `Count: 3`.',
      data: {
        stage1: 'Get-ChildItem -Filter "*.log"',
        stage2: 'Measure-Object → Count: 3',
        objects: [
          { name: 'app.log', metric: '4280 B', pass: true },
          { name: 'error.log', metric: '1890 B', pass: true },
          { name: 'audit.log', metric: '7340 B', pass: true },
          { name: 'notes.txt', metric: 'skipped', pass: false },
        ],
      },
    },
    challengeStarter: `# Find all *.log files with Get-ChildItem
# Pipe them into Measure-Object to get the count
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Pipe the filtered files into `Measure-Object`.',
      starterCode: `Get-ChildItem -Filter "*.log" | ___
`,
    },
    hints: [
      'Use `Measure-Object` at the end of the pipeline.',
      'No extra flags are needed just to get `Count`.',
      'Run `Get-ChildItem -Filter "*.log" | Measure-Object`.',
    ],
    answer: `Get-ChildItem -Filter "*.log" | Measure-Object`,
    answerExplanation: '`Measure-Object` counts the 3 `.log` file objects and outputs `Count: 3`.',
    relatedCheatsheetIds: ['ps-cs-files'],
    validation: {
      psChecks: [
        { label: 'Uses Measure-Object', type: 'command_includes', expected: 'measure-object' },
        { label: 'Outputs Count 3', type: 'stdout_includes', expected: '3' },
      ],
    },
  },
  {
    id: 'ps-10',
    track: 'powershell',
    order: 8,
    topic: 'Sorting Files',
    title: 'Smallest 2 Files First',
    difficulty: 'Easy',
    description:
      'Use `Get-ChildItem`, sort files by `Length` (smallest first), and select only the `-First 2` files.',
    shortExplanation:
      '`Sort-Object Length` sorts ascending by default (smallest to largest), making it easy to find tiny or empty files.',
    contextNote: 'Smallest files in sandbox: `notes.txt` (640 B) and `config.json` (910 B).',
    visual: {
      type: 'ps-pipeline',
      title: 'Sorting Files by Size (Length)',
      caption: 'Ascending sort puts `notes.txt` and `config.json` at the top.',
      data: {
        stage1: 'Get-ChildItem | Sort-Object Length',
        stage2: 'Select-Object -First 2',
        objects: [
          { name: 'notes.txt', metric: '640 B', pass: true },
          { name: 'config.json', metric: '910 B', pass: true },
          { name: 'error.log', metric: '1890 B', pass: false },
          { name: 'audit.log', metric: '7340 B', pass: false },
        ],
      },
    },
    challengeStarter: `# List files with Get-ChildItem
# Sort by Length ascending
# Keep only the first 2 files with Select-Object
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Remove `-Descending` so the smallest files appear first.',
      starterCode: `Get-ChildItem | Sort-Object Length -Descending | Select-Object -First 2
`,
    },
    hints: [
      '`Sort-Object` sorts smallest-to-largest by default.',
      'Deleting `-Descending` fixes the sort order.',
      'Run `Get-ChildItem | Sort-Object Length | Select-Object -First 2`.',
    ],
    answer: `Get-ChildItem | Sort-Object Length | Select-Object -First 2`,
    answerExplanation:
      'Without `-Descending`, `Sort-Object Length` puts `notes.txt` (640) and `config.json` (910) first.',
    relatedCheatsheetIds: ['ps-cs-files', 'ps-cs-sort'],
    validation: {
      psChecks: [
        { label: 'Returns 2 files', type: 'object_count', expected: 2 },
        { label: 'Matches notes.txt then config.json', type: 'object_field_values', target: 'Name', expected: ['notes.txt', 'config.json'] },
      ],
    },
  },

  // ================= CORE (4) =================
  {
    id: 'ps-5',
    track: 'powershell',
    order: 9,
    topic: 'Files & Filtering',
    title: 'Find All Log Files',
    difficulty: 'Core',
    description:
      'Use `Get-ChildItem` with `-Filter "*.log"` to list only `.log` files in the current folder.',
    shortExplanation:
      '`Get-ChildItem` is PowerShell’s real cmdlet behind `dir` and `ls`. Using `-Filter` narrows results right away.',
    contextNote: 'Folder contains: app.log, error.log, notes.txt, deploy.ps1, config.json, audit.log.',
    visual: {
      type: 'linux-tree',
      title: 'Filtering Folder Items',
      caption: 'Toggle `-Filter "*.log"` to see which file objects are returned.',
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
    challengeStarter: `# Use Get-ChildItem to list only files matching "*.log"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the `-Filter` wildcard pattern to match `.log` files.',
      starterCode: `Get-ChildItem -Filter "___"
`,
    },
    hints: [
      'A `*` wildcard matches any characters before `.log`.',
      'Pass `"*.log"` after `-Filter`.',
      'Run `Get-ChildItem -Filter "*.log"`.',
    ],
    answer: `Get-ChildItem -Filter "*.log"`,
    answerExplanation:
      '`Get-ChildItem -Filter "*.log"` returns only `app.log`, `error.log`, and `audit.log` as structured file objects.',
    relatedCheatsheetIds: ['ps-cs-files'],
    validation: {
      psChecks: [
        { label: 'Uses Get-ChildItem', type: 'command_includes', expected: 'get-childitem' },
        { label: 'Returns 3 log files', type: 'object_count', expected: 3 },
        { label: 'Matches app.log, error.log, audit.log', type: 'object_field_values', target: 'Name', expected: ['app.log', 'error.log', 'audit.log'] },
      ],
    },
  },
  {
    id: 'ps-6',
    track: 'powershell',
    order: 10,
    topic: 'Custom Objects',
    title: 'Build a Clean Status Report',
    difficulty: 'Core',
    description:
      'Create a `[PSCustomObject]` named `$report` with `Server = "db-01"`, `Healthy = "Yes"`, and `Alerts = 0`, then output `$report`.',
    shortExplanation:
      '`[PSCustomObject]@{ ... }` lets your script output neat, structured tables that work smoothly with `Export-Csv`, `ConvertTo-Json`, and `Where-Object`.',
    visual: {
      type: 'dict-lookup',
      title: 'Structured Object Properties',
      caption: 'Click any property to see how `[PSCustomObject]` stores key-value columns cleanly.',
      data: {
        name: '$report',
        entries: [
          { key: 'Server', value: '"db-01"' },
          { key: 'Healthy', value: '"Yes"' },
          { key: 'Alerts', value: '0' },
        ],
      },
    },
    challengeStarter: `# Create $report as a [PSCustomObject] with:
#   Server = "db-01"
#   Healthy = "Yes"
#   Alerts = 0
# Output $report
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the typo in the type name and output `$report` at the bottom.',
      starterCode: `$report = [PSCustomObj]@{
    Server = "db-01"
    Healthy = "Yes"
    Alerts = 0
}
`,
    },
    hints: [
      'The full type name is `[PSCustomObject]` (not `PSCustomObj`).',
      'After creating `$report`, put `$report` on its own line to output it.',
      'Check that `Server`, `Healthy`, and `Alerts` are spelled exactly as requested.',
    ],
    answer: `$report = [PSCustomObject]@{
    Server = "db-01"
    Healthy = "Yes"
    Alerts = 0
}
$report`,
    answerExplanation:
      'Wrapping `@{ ... }` with `[PSCustomObject]` turns a hashtable into a true PowerShell object that formats cleanly as a table.',
    relatedCheatsheetIds: ['ps-cs-object'],
    validation: {
      psChecks: [
        { label: 'Uses [PSCustomObject]', type: 'command_includes', expected: '[pscustomobject]' },
        { label: 'Outputs 1 report object', type: 'object_count', expected: 1 },
        { label: 'Includes db-01', type: 'stdout_includes', expected: 'db-01' },
        { label: 'Includes Healthy Yes', type: 'stdout_includes', expected: 'Yes' },
      ],
    },
  },
  {
    id: 'ps-11',
    track: 'powershell',
    order: 11,
    topic: 'Grouping Objects',
    title: 'Group Services by Status',
    difficulty: 'Core',
    description:
      'Pipe `Get-Service` into `Group-Object Status` to see how many services are `Stopped` vs `Running`.',
    shortExplanation:
      '`Group-Object Property` buckets pipeline objects by any property — just like `GROUP BY` in SQL!',
    contextNote: 'Sandbox has 3 Stopped services and 3 Running services.',
    visual: {
      type: 'sql-group',
      title: 'Grouping Service Objects',
      caption: '`Group-Object Status` creates one summary row per status.',
      data: {
        buckets: [
          { label: 'Stopped', items: ['Spooler', 'WinRM', 'BITS'] },
          { label: 'Running', items: ['wuauserv', 'Dhcp', 'Dnscache'] },
        ],
      },
    },
    challengeStarter: `# Get all services
# Pipe to Group-Object by Status
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the property name to group services by.',
      starterCode: `Get-Service | Group-Object ___
`,
    },
    hints: [
      'Each service has a `Status` property.',
      'Pass `Status` right after `Group-Object`.',
      'Run `Get-Service | Group-Object Status`.',
    ],
    answer: `Get-Service | Group-Object Status`,
    answerExplanation:
      '`Group-Object Status` summarizes all 6 services into 2 groups: `Stopped (3)` and `Running (3)`.',
    relatedCheatsheetIds: ['ps-cs-service'],
    validation: {
      psChecks: [
        { label: 'Uses Group-Object', type: 'command_includes', expected: 'group-object' },
        { label: 'Produces 2 status groups', type: 'object_count', expected: 2 },
        { label: 'Includes Stopped & Running', type: 'stdout_includes', expected: 'Running' },
      ],
    },
  },
  {
    id: 'ps-12',
    track: 'powershell',
    order: 12,
    topic: 'Sum Metrics',
    title: 'Total Memory of Heavy Processes',
    difficulty: 'Core',
    description:
      'Filter `Get-Process` to processes with `CPU -gt 50`, then pipe into `Measure-Object -Property MemoryMB -Sum` to compute their combined memory.',
    shortExplanation:
      'Combining `Where-Object` with `Measure-Object -Property ... -Sum` lets you filter and sum system metrics in a single one-liner.',
    contextNote: 'Heavy processes: chrome (920) + code (640) + sqlservr (1420) = 2980 MB.',
    visual: {
      type: 'ps-pipeline',
      title: 'Filter Then Sum Memory',
      caption: 'Only processes above 50 CPU enter `Measure-Object -Sum` → `2980 MB`.',
      data: {
        stage1: 'Where-Object { $_.CPU -gt 50 }',
        stage2: 'Measure-Object -Property MemoryMB -Sum',
        objects: [
          { name: 'sqlservr', metric: '1420 MB', pass: true },
          { name: 'chrome', metric: '920 MB', pass: true },
          { name: 'code', metric: '640 MB', pass: true },
          { name: 'explorer', metric: 'skipped', pass: false },
        ],
      },
    },
    challengeStarter: `# Filter Get-Process where CPU > 50
# Pipe to Measure-Object -Property MemoryMB -Sum
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the property name and `-Sum` switch on `Measure-Object`.',
      starterCode: `Get-Process | Where-Object { $_.CPU -gt 50 } | Measure-Object -Property ___ -___
`,
    },
    hints: [
      'The memory property is `MemoryMB`.',
      'Add `-Sum` to calculate the total across filtered objects.',
      'Full command: `Get-Process | Where-Object { $_.CPU -gt 50 } | Measure-Object -Property MemoryMB -Sum`.',
    ],
    answer: `Get-Process | Where-Object { $_.CPU -gt 50 } | Measure-Object -Property MemoryMB -Sum`,
    answerExplanation:
      'Three heavy processes pass `Where-Object`, and `Measure-Object -Sum` totals their memory to `2980`.',
    relatedCheatsheetIds: ['ps-cs-where', 'ps-cs-sort'],
    validation: {
      psChecks: [
        { label: 'Uses Where-Object', type: 'command_includes', expected: 'where-object' },
        { label: 'Uses Measure-Object -Sum', type: 'command_includes', expected: '-sum' },
        { label: 'Total Sum equals 2980', type: 'stdout_includes', expected: '2980' },
      ],
    },
  },
  {
    id: 'ps-13',
    track: 'powershell',
    order: 13,
    topic: 'Built-in Discovery',
    title: 'Inspect Object Properties with Get-Member',
    difficulty: 'Beginner',
    description:
      'Pipe `Get-Process` into `Get-Member` to discover what properties (`Name`, `Id`, `CPU`, `MemoryMB`) each process object exposes.',
    shortExplanation:
      '`Get-Member` is one of the 3 core discovery cmdlets in PowerShell (`Get-Command`, `Get-Help`, `Get-Member`). Pipe any object into it to see every property you can filter or select.',
    contextNote: 'Shows all properties available on process objects.',
    visual: {
      type: 'dict-lookup',
      title: 'Discovering Object Properties',
      caption: '`Get-Member` reveals the exact property names you can use inside `Where-Object`.',
      data: {
        name: 'Process Object',
        entries: [
          { key: 'Name', value: 'String' },
          { key: 'CPU', value: 'Double' },
          { key: 'MemoryMB', value: 'Double' },
        ],
      },
    },
    challengeStarter: `# Pipe Get-Process into Get-Member to inspect its properties
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Pipe `Get-Process` into `Get-Member`.',
      starterCode: `Get-Process | ___
`,
    },
    hints: [
      'Use `Get-Member` after the pipe `|`.',
      'No parameters are needed.',
      'Run `Get-Process | Get-Member`.',
    ],
    answer: `Get-Process | Get-Member`,
    answerExplanation:
      '`Get-Process | Get-Member` lists `Name`, `Id`, `CPU`, and `MemoryMB` so you never have to guess property names.',
    relatedCheatsheetIds: ['ps-cs-discovery'],
    validation: {
      psChecks: [
        { label: 'Uses Get-Member', type: 'command_includes', expected: 'get-member' },
        { label: 'Lists CPU property', type: 'stdout_includes', expected: 'CPU' },
        { label: 'Lists MemoryMB property', type: 'stdout_includes', expected: 'MemoryMB' },
      ],
    },
  },
  {
    id: 'ps-14',
    track: 'powershell',
    order: 14,
    topic: 'File Checks (Test-Path)',
    title: 'Check If a Config File Exists',
    difficulty: 'Beginner',
    description:
      'Use `Test-Path` to check whether `"config.json"` exists in the current folder (it should output `True`).',
    shortExplanation:
      '`Test-Path` safely checks if a file or folder exists and returns `True` or `False` — ideal before reading, backing up, or deleting files in scripts.',
    contextNote: 'Folder contains `config.json`, `deploy.ps1`, `app.log`, `notes.txt`.',
    visual: {
      type: 'linux-tree',
      title: 'Checking File Existence',
      caption: '`Test-Path "config.json"` verifies the file is present before touching it.',
      data: {
        mode: 'find',
        root: 'C:\\App',
        items: [
          { name: 'config.json', type: 'file', match: true },
          { name: 'deploy.ps1', type: 'file', match: false },
          { name: 'app.log', type: 'file', match: false },
        ],
      },
    },
    challengeStarter: `# Check if "config.json" exists using Test-Path
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `Test-Path` with `"config.json"`.',
      starterCode: `___ "config.json"
`,
    },
    hints: [
      'PowerShell uses `Verb-Noun`: `Test-Path`.',
      'Pass `"config.json"` after `Test-Path`.',
      'Run `Test-Path "config.json"`.',
    ],
    answer: `Test-Path "config.json"`,
    answerExplanation: '`Test-Path "config.json"` checks the filesystem and returns `True`.',
    relatedCheatsheetIds: ['ps-cs-files'],
    validation: {
      psChecks: [
        { label: 'Uses Test-Path', type: 'command_includes', expected: 'test-path' },
        { label: 'Outputs True', type: 'stdout_exact', expected: 'True' },
      ],
    },
  },
  {
    id: 'ps-15',
    track: 'powershell',
    order: 15,
    topic: 'Searching Logs (Select-String)',
    title: 'Search app.log for ERROR Lines',
    difficulty: 'Easy',
    description:
      'Read `"app.log"` with `Get-Content` and pipe it into `Select-String "ERROR"` (or use `Select-String -Pattern "ERROR" -Path "app.log"`) to find all error lines.',
    shortExplanation:
      '`Select-String` is PowerShell’s version of `grep` — it scans files or piped text for matching lines.',
    contextNote: '`app.log` has 2 ERROR lines (database failure & Redis timeout).',
    visual: {
      type: 'linux-pipe',
      title: 'Searching Text with Select-String',
      caption: 'Only lines matching `"ERROR"` pass through `Select-String`.',
      data: {
        stages: ['Get-Content "app.log"', '|', 'Select-String "ERROR"'],
        lines: [
          { text: 'INFO Web service booted', match: false },
          { text: 'ERROR Failed to reach database', match: true },
          { text: 'WARN Disk space at 86%', match: false },
          { text: 'ERROR Timeout connecting to Redis', match: true },
        ],
      },
    },
    challengeStarter: `# Search "app.log" for lines containing "ERROR" using Select-String
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Pipe `Get-Content "app.log"` into `Select-String "ERROR"`.',
      starterCode: `Get-Content "app.log" | ___ "ERROR"
`,
    },
    hints: [
      '`Select-String` searches text for a pattern.',
      'Either `Get-Content "app.log" | Select-String "ERROR"` or `Select-String -Pattern "ERROR" -Path "app.log"` works.',
      'Both return the database and Redis error lines.',
    ],
    answer: `Get-Content "app.log" | Select-String "ERROR"`,
    answerExplanation:
      '`Get-Content` streams each line of `app.log` into `Select-String`, returning only the 2 matching `ERROR` lines.',
    relatedCheatsheetIds: ['ps-cs-files'],
    validation: {
      psChecks: [
        { label: 'Uses Select-String', type: 'command_includes', expected: 'select-string' },
        { label: 'Finds database error', type: 'stdout_includes', expected: 'Failed to reach database' },
        { label: 'Finds Redis timeout', type: 'stdout_includes', expected: 'Timeout connecting to Redis' },
      ],
    },
  },
  {
    id: 'ps-16',
    track: 'powershell',
    order: 16,
    topic: 'Control Flow (if / else)',
    title: 'Alert on High Disk Usage',
    difficulty: 'Easy',
    description:
      'Set `$disk = 92`. Write an `if ($disk -gt 85)` block that outputs `"ALERT"` using `Write-Output`, and an `else` block that outputs `"OK"`.',
    shortExplanation:
      'PowerShell conditionals wrap the condition in `(...)`, use dash operators like `-gt`, and wrap the body in curly braces `{ ... }`.',
    visual: {
      type: 'flow-branch',
      title: 'Disk Threshold Decision',
      caption: 'Slide the disk percentage to see when `ALERT` triggers.',
      data: {
        variable: '$disk (%)',
        min: 40,
        max: 100,
        initial: 92,
        threshold: 86,
        conditionLabel: '$disk <= 85',
        trueBranch: 'Write-Output "OK"',
        falseBranch: 'Write-Output "ALERT"',
      },
    },
    challengeStarter: `# Set $disk = 92
# If $disk -gt 85, Write-Output "ALERT", else Write-Output "OK"
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the comparison operator (`>` should be `-gt`).',
      starterCode: `$disk = 92
if ($disk > 85) {
    Write-Output "ALERT"
} else {
    Write-Output "OK"
}
`,
    },
    hints: [
      'PowerShell uses `-gt` instead of `>`.',
      'Keep the condition inside parentheses: `if ($disk -gt 85) {`.',
      'Since `92 > 85`, it outputs `ALERT`.',
    ],
    answer: `$disk = 92
if ($disk -gt 85) {
    Write-Output "ALERT"
} else {
    Write-Output "OK"
}`,
    answerExplanation:
      'Because `92 -gt 85` is True, PowerShell runs the first `{ ... }` block and outputs `ALERT`.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Uses if condition', type: 'command_includes', expected: 'if' },
        { label: 'Outputs ALERT', type: 'stdout_exact', expected: 'ALERT' },
      ],
    },
  },
  {
    id: 'ps-17',
    track: 'powershell',
    order: 17,
    topic: 'Arrays & Loops (foreach)',
    title: 'Loop Through a Server List',
    difficulty: 'Core',
    description:
      'Create an array `$servers = @("web-01", "db-01")` and use `foreach ($s in $servers)` to run `Write-Output "Check $s"` for each host.',
    shortExplanation:
      'Arrays `@("a", "b")` hold lists of hosts or files, and `foreach ($item in $list) { ... }` repeats an action cleanly for every item.',
    visual: {
      type: 'loop-stepper',
      title: 'Iterating Over a Server Array',
      caption: 'Step through how `foreach` visits each host one at a time.',
      data: {
        items: [1, 2],
        threshold: 1,
        varName: '$s',
        counterName: 'checked',
      },
    },
    challengeStarter: `# Create $servers = @("web-01", "db-01")
# Use foreach ($s in $servers) to Write-Output "Check $s"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the `foreach` loop header to iterate over `$servers`.',
      starterCode: `$servers = @("web-01", "db-01")
foreach ($s ___ $servers) {
    Write-Output "Check $___"
}
`,
    },
    hints: [
      'Syntax: `foreach ($s in $servers) { ... }`.',
      'Use double quotes `"Check $s"` so `$s` expands.',
      'Outputs `Check web-01` then `Check db-01`.',
    ],
    answer: `$servers = @("web-01", "db-01")
foreach ($s in $servers) {
    Write-Output "Check $s"
}`,
    answerExplanation:
      '`foreach` loops through `@("web-01", "db-01")`, expanding `$s` inside double quotes on each turn.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Uses foreach loop', type: 'command_includes', expected: 'foreach' },
        { label: 'Outputs Check web-01 & Check db-01', type: 'stdout_exact', expected: 'Check web-01\nCheck db-01' },
      ],
    },
  },
  {
    id: 'ps-18',
    track: 'powershell',
    order: 18,
    topic: 'Structured Data (JSON)',
    title: 'Export Top Process as JSON',
    difficulty: 'Core',
    description:
      'Get the single highest-CPU process (`Get-Process | Sort-Object CPU -Descending | Select-Object Name, CPU -First 1`) and pipe it into `ConvertTo-Json`.',
    shortExplanation:
      '`ConvertTo-Json` turns any PowerShell object into clean JSON — ready to save to a file or send to a Slack/Teams webhook or REST API.',
    contextNote: 'Top CPU process is `sqlservr` (CPU `95`).',
    visual: {
      type: 'ps-pipeline',
      title: 'Object Pipeline → JSON Output',
      caption: 'Select the top process object, then serialize it cleanly with `ConvertTo-Json`.',
      data: {
        stage1: 'Select-Object Name, CPU -First 1',
        stage2: 'ConvertTo-Json',
        objects: [
          { name: '"Name": "sqlservr"', metric: '"CPU": 95', pass: true },
        ],
      },
    },
    challengeStarter: `# Get the top 1 process by CPU (Name, CPU)
# Pipe it into ConvertTo-Json
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Add `ConvertTo-Json` at the end of the pipeline.',
      starterCode: `Get-Process | Sort-Object CPU -Descending | Select-Object Name, CPU -First 1 | ___
`,
    },
    hints: [
      'Pipe the selected object into `ConvertTo-Json`.',
      'Make sure you sort by `CPU -Descending` and select `-First 1`.',
      'Full command: `Get-Process | Sort-Object CPU -Descending | Select-Object Name, CPU -First 1 | ConvertTo-Json`.',
    ],
    answer: `Get-Process | Sort-Object CPU -Descending | Select-Object Name, CPU -First 1 | ConvertTo-Json`,
    answerExplanation:
      '`ConvertTo-Json` turns the top process object (`sqlservr`, CPU `95`) into valid JSON text.',
    relatedCheatsheetIds: ['ps-cs-object', 'ps-cs-sort'],
    validation: {
      psChecks: [
        { label: 'Uses ConvertTo-Json', type: 'command_includes', expected: 'convertto-json' },
        { label: 'Contains JSON Name sqlservr', type: 'stdout_includes', expected: '"sqlservr"' },
        { label: 'Contains CPU 95', type: 'stdout_includes', expected: '95' },
      ],
    },
  },

  // ================= INTERVIEW (6) =================
  {
    id: 'ps-19',
    track: 'powershell',
    order: 19,
    topic: 'Object Pipeline (-and)',
    title: 'Multi-Condition Process Audit',
    difficulty: 'Interview',
    description:
      'Use `Get-Process` piped to `Where-Object` to find processes where `CPU -gt 50 -and $_.MemoryMB -gt 800`, then sort by `MemoryMB -Descending`.',
    shortExplanation:
      'Real Windows troubleshooting combines multiple thresholds with `-and` / `-or` inside `Where-Object` so you isolate the exact culprit process.',
    contextNote: 'Only `sqlservr` (CPU 95, 1420 MB) and `chrome` (CPU 84.2, 920 MB) breach both thresholds.',
    visual: {
      type: 'ps-pipeline',
      title: 'Compound Filter (-and) + Descending Sort',
      caption: '`code` has CPU 62.5 but only 640 MB RAM, so `-and` drops it.',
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
    challengeStarter: `# Filter Get-Process where CPU > 50 AND MemoryMB > 800
# Sort results by MemoryMB descending
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Combine both conditions with `-and` and sort by `MemoryMB -Descending`.',
      starterCode: `Get-Process | Where-Object { $_.CPU -gt 50 ___ $_.MemoryMB -gt 800 } | Sort-Object ___ -Descending
`,
    },
    hints: [
      'PowerShell uses `-and` (not `&&` or `and`) inside conditions.',
      'Sort by `MemoryMB -Descending`.',
      'Returns `sqlservr` first, then `chrome`.',
    ],
    answer: `Get-Process | Where-Object { $_.CPU -gt 50 -and $_.MemoryMB -gt 800 } | Sort-Object MemoryMB -Descending`,
    answerExplanation:
      '`-and` requires both CPU > 50 and MemoryMB > 800, isolating `sqlservr` (1420 MB) and `chrome` (920 MB).',
    relatedCheatsheetIds: ['ps-cs-where', 'ps-cs-sort'],
    validation: {
      psChecks: [
        { label: 'Uses `-and` operator', type: 'command_includes', expected: '-and' },
        { label: 'Returns 2 heavy processes', type: 'object_count', expected: 2 },
        { label: 'Ordered: sqlservr then chrome', type: 'object_field_values', target: 'Name', expected: ['sqlservr', 'chrome'] },
      ],
    },
  },
  {
    id: 'ps-20',
    track: 'powershell',
    order: 20,
    topic: 'Pipeline + JSON Export',
    title: 'Stopped Services JSON Alert Payload',
    difficulty: 'Interview',
    description:
      'Chain 5 stages: get all services (`Get-Service`), keep only `"Stopped"` services, sort alphabetically by `Name`, select `Name, DisplayName`, and convert to JSON with `ConvertTo-Json`.',
    shortExplanation:
      'Filtering, sorting, projecting only needed columns, and serializing to JSON is the exact pattern used to feed Windows alerts into Slack, Teams, or ticketing APIs.',
    contextNote: 'Outputs JSON array with `BITS`, `Spooler`, and `WinRM`.',
    visual: {
      type: 'ps-pipeline',
      title: 'End-to-End Alert Pipeline',
      caption: 'Get-Service → Filter Stopped → Sort Name → Select columns → ConvertTo-Json.',
      data: {
        stage1: 'Where Stopped | Sort Name | Select Name, DisplayName',
        stage2: 'ConvertTo-Json',
        objects: [
          { name: 'BITS', metric: 'Background Transfer', pass: true },
          { name: 'Spooler', metric: 'Print Spooler', pass: true },
          { name: 'WinRM', metric: 'Windows Remote Management', pass: true },
        ],
      },
    },
    challengeStarter: `# Filter Get-Service for Status -eq "Stopped"
# Sort by Name, select Name and DisplayName, and pipe to ConvertTo-Json
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the `Sort-Object`, `Select-Object`, and `ConvertTo-Json` stages.',
      starterCode: `Get-Service | Where-Object { $_.Status -eq "Stopped" } | Sort-Object ___ | Select-Object Name, DisplayName | ___
`,
    },
    hints: [
      'Sort alphabetically with `Sort-Object Name`.',
      'Select only `Name, DisplayName`.',
      'End with `| ConvertTo-Json`.',
    ],
    answer: `Get-Service | Where-Object { $_.Status -eq "Stopped" } | Sort-Object Name | Select-Object Name, DisplayName | ConvertTo-Json`,
    answerExplanation:
      'Every stage does one clean job, producing a compact JSON payload of stopped services sorted alphabetically.',
    relatedCheatsheetIds: ['ps-cs-service', 'ps-cs-sort'],
    validation: {
      psChecks: [
        { label: 'Uses ConvertTo-Json', type: 'command_includes', expected: 'convertto-json' },
        { label: 'Includes Print Spooler', type: 'stdout_includes', expected: 'Print Spooler' },
        { label: 'Includes BITS & WinRM', type: 'stdout_includes', expected: 'WinRM' },
      ],
    },
  },
  {
    id: 'ps-21',
    track: 'powershell',
    order: 21,
    topic: 'Functions & Parameters',
    title: 'Write a Reusable Test-DiskHealth Function',
    difficulty: 'Interview',
    description:
      'Define `function Test-DiskHealth { param($Percent) ... }` that outputs `"CRITICAL"` if `$Percent -ge 90`, `"WARN"` if `$Percent -ge 80`, else `"OK"`. Then call `Test-DiskHealth 92` and `Test-DiskHealth 75`.',
    shortExplanation:
      'PowerShell functions follow `Verb-Noun` naming (`Test-DiskHealth`), declare inputs in `param(...)`, and support `if` / `elseif` / `else` branches cleanly.',
    visual: {
      type: 'flow-branch',
      title: 'Three-Tier Disk Health Check',
      caption: '92% hits `CRITICAL`; 80–89% hits `WARN`; under 80% hits `OK`.',
      data: {
        variable: '$Percent',
        min: 50,
        max: 100,
        initial: 92,
        threshold: 90,
        conditionLabel: '$Percent < 90',
        trueBranch: 'WARN or OK',
        falseBranch: 'CRITICAL',
      },
    },
    challengeStarter: `# Define function Test-DiskHealth with param($Percent)
# Output "CRITICAL" if >= 90, "WARN" if >= 80, else "OK"
# Call Test-DiskHealth 92 and Test-DiskHealth 75
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete `param($Percent)` and the `elseif` condition.',
      starterCode: `function Test-DiskHealth {
    param($___)
    if ($Percent -ge 90) {
        Write-Output "CRITICAL"
    } ___ ($Percent -ge 80) {
        Write-Output "WARN"
    } else {
        Write-Output "OK"
    }
}

Test-DiskHealth 92
Test-DiskHealth 75
`,
    },
    hints: [
      'Declare the parameter with `param($Percent)`.',
      'Use `elseif ($Percent -ge 80)` for the second branch.',
      'Calling with `92` and `75` outputs `CRITICAL` then `OK`.',
    ],
    answer: `function Test-DiskHealth {
    param($Percent)
    if ($Percent -ge 90) {
        Write-Output "CRITICAL"
    } elseif ($Percent -ge 80) {
        Write-Output "WARN"
    } else {
        Write-Output "OK"
    }
}

Test-DiskHealth 92
Test-DiskHealth 75`,
    answerExplanation:
      'Bundling threshold checks inside `Test-DiskHealth` makes your monitoring script reusable across drives and servers.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Defines a function', type: 'command_includes', expected: 'function' },
        { label: 'Outputs CRITICAL then OK', type: 'stdout_exact', expected: 'CRITICAL\nOK' },
      ],
    },
  },
  {
    id: 'ps-22',
    track: 'powershell',
    order: 22,
    topic: 'Log Triage Pipeline',
    title: 'Count ERROR Lines in app.log',
    difficulty: 'Interview',
    description:
      'Read `"app.log"` with `Get-Content`, filter for `"ERROR"` using `Select-String`, and pipe into `Measure-Object` to get the exact error count (`2`).',
    shortExplanation:
      'PowerShell’s equivalent of `grep "ERROR" app.log | wc -l` is `Get-Content "app.log" | Select-String "ERROR" | Measure-Object`.',
    contextNote: '`app.log` contains 2 `ERROR` entries.',
    visual: {
      type: 'linux-pipe',
      title: 'Counting Matching Log Lines in PowerShell',
      caption: 'Read file → filter ERROR → count objects (`Count: 2`).',
      data: {
        stages: ['Get-Content "app.log"', 'Select-String "ERROR"', 'Measure-Object → 2'],
        lines: [
          { text: 'ERROR Failed to reach database', match: true },
          { text: 'ERROR Timeout connecting to Redis', match: true },
        ],
      },
    },
    challengeStarter: `# Read "app.log", filter for "ERROR" with Select-String, and count with Measure-Object
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Chain `Get-Content`, `Select-String`, and `Measure-Object`.',
      starterCode: `Get-Content "app.log" | ___ "ERROR" | ___
`,
    },
    hints: [
      'Filter lines with `Select-String "ERROR"`.',
      'Count matching lines with `Measure-Object`.',
      'Run `Get-Content "app.log" | Select-String "ERROR" | Measure-Object`.',
    ],
    answer: `Get-Content "app.log" | Select-String "ERROR" | Measure-Object`,
    answerExplanation:
      'Chaining `Get-Content | Select-String | Measure-Object` counts matching log errors cleanly in one line.',
    relatedCheatsheetIds: ['ps-cs-files'],
    validation: {
      psChecks: [
        { label: 'Uses Select-String', type: 'command_includes', expected: 'select-string' },
        { label: 'Uses Measure-Object', type: 'command_includes', expected: 'measure-object' },
        { label: 'Outputs Count 2', type: 'stdout_includes', expected: '2' },
      ],
    },
  },
  {
    id: 'ps-23',
    track: 'powershell',
    order: 23,
    topic: 'Custom Objects + JSON',
    title: 'Build & Serialize a Server Summary',
    difficulty: 'Interview',
    description:
      'Create a `[PSCustomObject]` with `Host = "app-01"`, `CPU = 72`, `Status = "Healthy"` and pipe it straight into `ConvertTo-Json`.',
    shortExplanation:
      'Building a `[PSCustomObject]` and piping it to `ConvertTo-Json` lets PowerShell monitoring scripts talk directly to REST webhooks and dashboards.',
    visual: {
      type: 'dict-lookup',
      title: 'PSCustomObject → JSON Payload',
      caption: 'Structured properties convert cleanly into JSON key-value pairs.',
      data: {
        name: 'JSON Output',
        entries: [
          { key: '"Host"', value: '"app-01"' },
          { key: '"CPU"', value: '72' },
          { key: '"Status"', value: '"Healthy"' },
        ],
      },
    },
    challengeStarter: `# Build a [PSCustomObject] with Host="app-01", CPU=72, Status="Healthy"
# Pipe it into ConvertTo-Json
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Pipe the `[PSCustomObject]` into `ConvertTo-Json`.',
      starterCode: `[PSCustomObject]@{
    Host = "app-01"
    CPU = 72
    Status = "Healthy"
} | ___
`,
    },
    hints: [
      'You can pipe a `[PSCustomObject]@{ ... }` directly without even saving it to a variable.',
      'Add `| ConvertTo-Json` after the closing `}`.',
      'Outputs clean formatted JSON.',
    ],
    answer: `[PSCustomObject]@{
    Host = "app-01"
    CPU = 72
    Status = "Healthy"
} | ConvertTo-Json`,
    answerExplanation:
      'Piping `[PSCustomObject]` straight into `ConvertTo-Json` produces clean JSON ready for APIs or logs.',
    relatedCheatsheetIds: ['ps-cs-object'],
    validation: {
      psChecks: [
        { label: 'Uses [PSCustomObject]', type: 'command_includes', expected: '[pscustomobject]' },
        { label: 'Uses ConvertTo-Json', type: 'command_includes', expected: 'convertto-json' },
        { label: 'Includes "app-01" & "Healthy"', type: 'stdout_includes', expected: '"app-01"' },
      ],
    },
  },
  {
    id: 'ps-24',
    track: 'powershell',
    order: 24,
    topic: 'Loops + Conditionals',
    title: 'Flag Critical Drives in a Loop',
    difficulty: 'Interview',
    description:
      'Loop over `$disks = @(60, 91, 75, 95)` with `foreach ($d in $disks)`. Inside the loop, use `if ($d -ge 90)` to output `"ALERT: $d%"` for critical drives only.',
    shortExplanation:
      'Combining `foreach` with an inner `if` check lets a support script scan a whole array of server metrics and emit alerts only when thresholds are breached.',
    visual: {
      type: 'loop-stepper',
      title: 'Scanning Drives for >= 90% Usage',
      caption: 'Skips 60 and 75; raises alerts on 91% and 95%.',
      data: {
        items: [60, 91, 75, 95],
        threshold: 90,
        varName: '$d',
        counterName: 'alerts',
      },
    },
    challengeStarter: `# Create $disks = @(60, 91, 75, 95)
# Loop with foreach ($d in $disks)
# If $d -ge 90, Write-Output "ALERT: $d%"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the inner `if` threshold and output message.',
      starterCode: `$disks = @(60, 91, 75, 95)
foreach ($d in $disks) {
    if ($d ___ 90) {
        Write-Output "ALERT: $d%"
    }
}
`,
    },
    hints: [
      '"90 or higher" uses `-ge` (greater than or equal).',
      'Inside double quotes, `"ALERT: $d%"` expands `$d` cleanly.',
      'Outputs `ALERT: 91%` and `ALERT: 95%`.',
    ],
    answer: `$disks = @(60, 91, 75, 95)
foreach ($d in $disks) {
    if ($d -ge 90) {
        Write-Output "ALERT: $d%"
    }
}`,
    answerExplanation:
      'The `foreach` loop checks each drive metric and prints alerts only for `91%` and `95%`.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Uses foreach & if', type: 'command_includes', expected: 'foreach' },
        { label: 'Outputs ALERT: 91% and ALERT: 95%', type: 'stdout_exact', expected: 'ALERT: 91%\nALERT: 95%' },
      ],
    },
  },
  {
    id: 'ps-25',
    track: 'powershell',
    order: 25,
    topic: 'Error Handling',
    title: 'Catch Missing Files (-ErrorAction Stop)',
    difficulty: 'Easy',
    description:
      'Inside a `try { }` block, call `Get-Content "missing.log" -ErrorAction Stop`. Inside `catch { }`, output `"File not found"`.',
    shortExplanation:
      'In PowerShell, most cmdlet errors are **non-terminating** — they print red text and skip `catch`! Adding **`-ErrorAction Stop`** turns the error into a terminating error so `catch { }` runs cleanly.',
    contextNote: '`"missing.log"` does not exist in the sandbox folder. Without `-ErrorAction Stop`, `catch` will NOT run.',
    visual: {
      type: 'flow-branch',
      title: 'Why -ErrorAction Stop Matters',
      caption: 'Only terminating errors jump from `try` into `catch`.',
      data: {
        variable: 'useStop',
        min: 0,
        max: 1,
        initial: 1,
        threshold: 1,
        trueBranch: '-ErrorAction Stop → jumps to catch { }',
        falseBranch: 'Default Continue → skips catch { }!',
      },
    },
    challengeStarter: `# Inside try { }, run Get-Content "missing.log" -ErrorAction Stop
# Inside catch { }, output "File not found"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Add `-ErrorAction Stop` so the missing-file error triggers `catch`.',
      starterCode: `try {
    Get-Content "missing.log" ___ Stop
} ___ {
    Write-Output "File not found"
}
`,
    },
    hints: [
      'Cmdlets need `-ErrorAction Stop` (or `-EA Stop`) to enter `catch`.',
      'Follow the `try { ... }` block with `catch { ... }`.',
      'Inside `catch`, run `Write-Output "File not found"`.',
    ],
    answer: `try {
    Get-Content "missing.log" -ErrorAction Stop
} catch {
    Write-Output "File not found"
}`,
    answerExplanation:
      '`-ErrorAction Stop` forces `Get-Content` to throw a terminating error when `"missing.log"` is missing, jumping cleanly into `catch { }` to output `"File not found"`.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Uses `try` block', type: 'command_includes', expected: 'try' },
        { label: 'Uses `catch` block', type: 'command_includes', expected: 'catch' },
        { label: 'Uses `-ErrorAction Stop`', type: 'command_includes', expected: '-erroraction' },
        { label: 'Outputs `File not found`', type: 'stdout_exact', expected: 'File not found' },
      ],
    },
  },
  {
    id: 'ps-26',
    track: 'powershell',
    order: 26,
    topic: 'Error Handling',
    title: 'Log $_.Exception.Message + finally',
    difficulty: 'Core',
    description:
      'Inside `try { }`, run `Get-Service -Name "FakeSvc" -ErrorAction Stop`. In `catch { }`, output `"Failed: $($_.Exception.Message)"`. Add a `finally { }` block that always outputs `"Audit complete"`.',
    shortExplanation:
      'Inside `catch { }`, `$_.Exception.Message` holds the exact error reason (wrap it in `$($_.Exception.Message)` inside double quotes). Code in `finally { }` always runs afterwards for cleanup.',
    contextNote: '`"FakeSvc"` is not installed in the sandbox services list.',
    visual: {
      type: 'flow-branch',
      title: 'try → catch → finally Flow',
      caption: 'Error details live in `$_.Exception.Message`, and `finally` always runs last.',
      data: {
        variable: 'serviceFound',
        min: 0,
        max: 1,
        initial: 0,
        threshold: 1,
        trueBranch: 'try succeeds → finally runs',
        falseBranch: 'catch logs $_.Exception.Message → finally runs',
      },
    },
    challengeStarter: `# In try: Get-Service -Name "FakeSvc" -ErrorAction Stop
# In catch: Write-Output "Failed: $($_.Exception.Message)"
# In finally: Write-Output "Audit complete"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in `-ErrorAction Stop`, `$($_.Exception.Message)`, and `finally`.',
      starterCode: `try {
    Get-Service -Name "FakeSvc" -ErrorAction ___
} catch {
    Write-Output "Failed: $($_.Exception.___)"
} ___ {
    Write-Output "Audit complete"
}
`,
    },
    hints: [
      'Use `-ErrorAction Stop` on `Get-Service`.',
      'Read the error text using `$($_.Exception.Message)`.',
      'Add `finally { Write-Output "Audit complete" }` right after `catch { }`.',
    ],
    answer: `try {
    Get-Service -Name "FakeSvc" -ErrorAction Stop
} catch {
    Write-Output "Failed: $($_.Exception.Message)"
} finally {
    Write-Output "Audit complete"
}`,
    answerExplanation:
      '`Get-Service` throws a terminating error, `catch` prints `"Failed: ..."` using `$_.Exception.Message`, and `finally` always prints `"Audit complete"`.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Uses `finally` block', type: 'command_includes', expected: 'finally' },
        { label: 'Logs `Failed:` + FakeSvc error', type: 'stdout_includes', expected: 'Failed: Cannot find any service' },
        { label: 'Always outputs `Audit complete`', type: 'stdout_includes', expected: 'Audit complete' },
      ],
    },
  },
  {
    id: 'ps-27',
    track: 'powershell',
    order: 27,
    topic: 'Error Handling',
    title: 'Strict Error Mode & Custom throw',
    difficulty: 'Interview',
    description:
      'Set `$ErrorActionPreference = "Stop"` and `$port = 0`. Inside `try { }`, check `if ($port -le 0)` and `throw "Invalid port"`. In `catch { }`, output `"Error: $($_.Exception.Message)"`.',
    shortExplanation:
      'Setting `$ErrorActionPreference = "Stop"` at the top of a script makes every command fail fast, and `throw "..."` lets you raise your own terminating errors during config validation.',
    visual: {
      type: 'flow-branch',
      title: 'Custom Validation With throw',
      caption: 'Invalid ports trigger `throw "Invalid port"`, jumping straight to `catch`.',
      data: {
        variable: '$port',
        min: 0,
        max: 443,
        initial: 0,
        threshold: 1,
        trueBranch: 'Port valid → continue',
        falseBranch: 'throw "Invalid port" → catch { }',
      },
    },
    challengeStarter: `# Set $ErrorActionPreference = "Stop" and $port = 0
# Inside try: if ($port -le 0) { throw "Invalid port" }
# Inside catch: Write-Output "Error: $($_.Exception.Message)"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Set `$ErrorActionPreference`, throw `"Invalid port"`, and log it in `catch`.',
      starterCode: `$ErrorActionPreference = "___"
$port = 0

try {
    if ($port -le 0) {
        ___ "Invalid port"
    }
} catch {
    Write-Output "Error: $($_.Exception.Message)"
}
`,
    },
    hints: [
      'Set `$ErrorActionPreference = "Stop"` at the top.',
      'Raise a custom terminating error using `throw "Invalid port"`.',
      'In `catch`, print `"Error: $($_.Exception.Message)"`.',
    ],
    answer: `$ErrorActionPreference = "Stop"
$port = 0

try {
    if ($port -le 0) {
        throw "Invalid port"
    }
} catch {
    Write-Output "Error: $($_.Exception.Message)"
}`,
    answerExplanation:
      'Setting `$ErrorActionPreference = "Stop"` puts the whole script into strict mode, and `throw "Invalid port"` immediately hands the message to `catch`.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Sets `$ErrorActionPreference`', type: 'command_includes', expected: 'erroractionpreference' },
        { label: 'Uses `throw`', type: 'command_includes', expected: 'throw' },
        { label: 'Outputs `Error: Invalid port`', type: 'stdout_exact', expected: 'Error: Invalid port' },
      ],
    },
  },
  {
    id: 'ps-28',
    track: 'powershell',
    order: 28,
    topic: 'Modules (Public & Private)',
    title: 'Export Only Public Functions (Export-ModuleMember)',
    difficulty: 'Core',
    description:
      'Build a mini `.psm1` module with a **Private** helper `Format-HostTag` (`param($HostName)` returning `"[HOST:$HostName]"`) and a **Public** function `Get-HostBanner` (`param($HostName)` that calls `Format-HostTag $HostName` and outputs `"$tag ONLINE"`). Export **only** `Get-HostBanner` using `Export-ModuleMember -Function`, then call `Get-HostBanner -HostName "web-01"`.',
    shortExplanation:
      'By default, a `.psm1` file exposes EVERY function inside it. Adding `Export-ModuleMember -Function Get-HostBanner` hides internal helpers like `Format-HostTag` so callers only see your clean public commands.',
    contextNote: 'Private helper `Format-HostTag` is used internally by `Get-HostBanner`, but must NOT be exported.',
    visual: {
      type: 'linux-tree',
      title: 'Standard PowerShell Module Layout',
      caption: 'Public functions are exported to callers; Private helpers stay hidden inside the module.',
      data: {
        mode: 'module',
        root: 'ServerTools/',
        items: [
          { name: 'ServerTools.psd1', type: 'file', match: true },
          { name: 'ServerTools.psm1', type: 'file', match: true },
          { name: 'Public/Get-HostBanner.ps1', type: 'file', match: true },
          { name: 'Private/Format-HostTag.ps1', type: 'file', match: false },
        ],
      },
    },
    challengeStarter: `# 1. Private helper: function Format-HostTag { param($HostName) return "[HOST:$HostName]" }
# 2. Public function: function Get-HostBanner { param($HostName) ... calls Format-HostTag and outputs "$tag ONLINE" }
# 3. Export ONLY Get-HostBanner using Export-ModuleMember -Function
# 4. Call Get-HostBanner -HostName "web-01"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Call the private helper inside `Get-HostBanner` and export only `Get-HostBanner`.',
      starterCode: `function Format-HostTag {
    param($HostName)
    return "[HOST:$HostName]"
}

function Get-HostBanner {
    param($HostName)
    $tag = ___-HostTag $HostName
    Write-Output "$tag ONLINE"
}

___ -Function Get-HostBanner

Get-HostBanner -HostName "web-01"
`,
    },
    hints: [
      'Capture the private helper result with `$tag = Format-HostTag $HostName`.',
      'Expose only the public function with `Export-ModuleMember -Function Get-HostBanner`.',
      'Call `Get-HostBanner -HostName "web-01"` so it outputs `[HOST:web-01] ONLINE`.',
    ],
    answer: `function Format-HostTag {
    param($HostName)
    return "[HOST:$HostName]"
}

function Get-HostBanner {
    param($HostName)
    $tag = Format-HostTag $HostName
    Write-Output "$tag ONLINE"
}

Export-ModuleMember -Function Get-HostBanner

Get-HostBanner -HostName "web-01"`,
    answerExplanation:
      '`Get-HostBanner` calls the private `Format-HostTag` helper internally, while `Export-ModuleMember -Function Get-HostBanner` ensures only `Get-HostBanner` is visible outside the module.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Uses `Export-ModuleMember`', type: 'command_includes', expected: 'export-modulemember' },
        { label: 'Exports ONLY `Get-HostBanner` (keeps `Format-HostTag` private)', type: 'exported_functions', expected: ['Get-HostBanner'] },
        { label: 'Outputs `[HOST:web-01] ONLINE`', type: 'stdout_exact', expected: '[HOST:web-01] ONLINE' },
      ],
    },
  },
  {
    id: 'ps-29',
    track: 'powershell',
    order: 29,
    topic: 'Modules (Public & Private)',
    title: 'Create a Module Manifest (New-ModuleManifest)',
    difficulty: 'Core',
    description:
      'Run `New-ModuleManifest` to generate `"ServerTools.psd1"` with `-RootModule "ServerTools.psm1"`, `-ModuleVersion "1.0.0"`, and `-FunctionsToExport @("Get-HostBanner")`.',
    shortExplanation:
      'Every production PowerShell module pairs its `.psm1` code file with a `.psd1` **manifest**. Listing explicit function names in `-FunctionsToExport` (instead of `"*"`) makes module auto-loading faster and locks down your public API.',
    contextNote: 'Avoid `-FunctionsToExport "*"` in production manifests — explicit function lists keep private helpers hidden.',
    visual: {
      type: 'variable-boxes',
      title: 'Key Fields in a .psd1 Module Manifest',
      caption: 'PowerShell reads these fields before loading your `.psm1` code.',
      data: {
        boxes: [
          { name: 'RootModule', value: '"ServerTools.psm1"', type: 'string' },
          { name: 'ModuleVersion', value: '"1.0.0"', type: 'string' },
          { name: 'FunctionsToExport', value: '@("Get-HostBanner")', type: 'string[]' },
        ],
        template: 'ServerTools.psd1',
        result: 'Loads ServerTools.psm1 → exposes Get-HostBanner',
      },
    },
    challengeStarter: `# Create ServerTools.psd1 using New-ModuleManifest
# Set -Path "ServerTools.psd1", -RootModule "ServerTools.psm1", -ModuleVersion "1.0.0", -FunctionsToExport @("Get-HostBanner")
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in `New-ModuleManifest`, `-RootModule`, and `-FunctionsToExport`.',
      starterCode: `___ -Path "ServerTools.psd1" -___ "ServerTools.psm1" -ModuleVersion "1.0.0" -___ @("Get-HostBanner")
`,
    },
    hints: [
      'Use the built-in cmdlet `New-ModuleManifest`.',
      'Point to the `.psm1` loader using `-RootModule "ServerTools.psm1"`.',
      'Explicitly list public functions with `-FunctionsToExport @("Get-HostBanner")`.',
    ],
    answer: `New-ModuleManifest -Path "ServerTools.psd1" -RootModule "ServerTools.psm1" -ModuleVersion "1.0.0" -FunctionsToExport @("Get-HostBanner")`,
    answerExplanation:
      '`New-ModuleManifest` creates `ServerTools.psd1` linked to `ServerTools.psm1` with an explicit public function list so PowerShell can auto-discover `Get-HostBanner` cleanly.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Uses `New-ModuleManifest`', type: 'command_includes', expected: 'new-modulemanifest' },
        { label: 'Links `RootModule` to `ServerTools.psm1`', type: 'object_field_values', target: 'RootModule', expected: ['ServerTools.psm1'] },
        { label: 'Exports `Get-HostBanner` explicitly', type: 'object_field_values', target: 'FunctionsToExport', expected: ['Get-HostBanner'] },
      ],
    },
  },
  {
    id: 'ps-30',
    track: 'powershell',
    order: 30,
    topic: 'Modules (Public & Private)',
    title: 'Multi-Function Module + Verify Exports',
    difficulty: 'Interview',
    description:
      'Write a module containing 1 **Private** helper `ConvertTo-AlertText` (`param($Percent)` returning `"DISK ALERT: $Percent%"`) and 2 **Public** functions: `Get-DiskAlert` (`param($Percent)` that calls `ConvertTo-AlertText $Percent` if `$Percent -ge 90`, else outputs `"OK"`) and `Test-ServerReady` (outputs `"READY"`). Export **only** `Get-DiskAlert` and `Test-ServerReady`, call `Get-DiskAlert -Percent 92`, and inspect exports with `Get-Command -Module ServerTools`.',
    shortExplanation:
      'In real modules, multiple public cmdlets share internal private helpers. Exporting only the public functions and checking with `Get-Command -Module <Name>` proves your internal helpers stay private.',
    contextNote: '`Get-Command -Module ServerTools` should list ONLY `Get-DiskAlert` and `Test-ServerReady`.',
    visual: {
      type: 'ps-pipeline',
      title: 'Public API vs. Private Helpers',
      caption: 'Only exported public functions appear in `Get-Command -Module ServerTools`.',
      data: {
        stage1: 'ServerTools.psm1 (3 functions)',
        stage2: 'Export-ModuleMember -Function Get-DiskAlert, Test-ServerReady',
        objects: [
          { name: 'Get-DiskAlert', metric: 'Public', pass: true },
          { name: 'Test-ServerReady', metric: 'Public', pass: true },
          { name: 'ConvertTo-AlertText', metric: 'Private (hidden)', pass: false },
        ],
      },
    },
    challengeStarter: `# 1. Private helper: ConvertTo-AlertText ($Percent) -> return "DISK ALERT: $Percent%"
# 2. Public: Get-DiskAlert ($Percent) -> if ($Percent -ge 90) call ConvertTo-AlertText, else "OK"
# 3. Public: Test-ServerReady -> Write-Output "READY"
# 4. Export ONLY Get-DiskAlert and Test-ServerReady
# 5. Call Get-DiskAlert -Percent 92 and run Get-Command -Module ServerTools
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Call `ConvertTo-AlertText`, export only the two public functions, and verify with `Get-Command -Module`.',
      starterCode: `function ConvertTo-AlertText {
    param($Percent)
    return "DISK ALERT: $Percent%"
}

function Get-DiskAlert {
    param($Percent)
    if ($Percent -ge 90) {
        $msg = ___-AlertText $Percent
        Write-Output $msg
    } else {
        Write-Output "OK"
    }
}

function Test-ServerReady {
    Write-Output "READY"
}

Export-ModuleMember -Function ___, ___

Get-DiskAlert -Percent 92
Get-Command -Module ServerTools
`,
    },
    hints: [
      'Call the private helper inside `Get-DiskAlert` with `$msg = ConvertTo-AlertText $Percent`.',
      'Export both public functions: `Export-ModuleMember -Function Get-DiskAlert, Test-ServerReady`.',
      'Run `Get-Command -Module ServerTools` at the end so only the 2 public functions appear.',
    ],
    answer: `function ConvertTo-AlertText {
    param($Percent)
    return "DISK ALERT: $Percent%"
}

function Get-DiskAlert {
    param($Percent)
    if ($Percent -ge 90) {
        $msg = ConvertTo-AlertText $Percent
        Write-Output $msg
    } else {
        Write-Output "OK"
    }
}

function Test-ServerReady {
    Write-Output "READY"
}

Export-ModuleMember -Function Get-DiskAlert, Test-ServerReady

Get-DiskAlert -Percent 92
Get-Command -Module ServerTools`,
    answerExplanation:
      '`Get-DiskAlert` delegates formatting to the private `ConvertTo-AlertText` helper, while `Export-ModuleMember` exposes only `Get-DiskAlert` and `Test-ServerReady` — confirmed by `Get-Command -Module ServerTools`.',
    relatedCheatsheetIds: ['ps-cs-control'],
    validation: {
      psChecks: [
        { label: 'Exports ONLY `Get-DiskAlert` & `Test-ServerReady`', type: 'exported_functions', expected: ['Get-DiskAlert', 'Test-ServerReady'] },
        { label: 'Outputs `DISK ALERT: 92%` via private helper', type: 'stdout_includes', expected: 'DISK ALERT: 92%' },
        { label: '`Get-Command -Module` lists only the 2 public functions', type: 'object_field_values', target: 'Name', expected: ['Get-DiskAlert', 'Test-ServerReady'] },
      ],
    },
  },
  {
    id: 'ps-31',
    track: 'powershell',
    order: 31,
    topic: 'Mini-Tools',
    title: 'Draw a Christmas Tree',
    difficulty: 'Beginner',
    description:
      'Use a loop over `1..4` and PowerShell string multiplication (`" " * ...` and `"*" * ...`) to print a centered 4-row Christmas tree: row 1 has 3 spaces + 1 star, row 2 has 2 spaces + 3 stars, row 3 has 1 space + 5 stars, row 4 has 0 spaces + 7 stars.',
    shortExplanation:
      'PowerShell lets you repeat any string with `*` (like `"*" * 5` → `"*****"`) and loop cleanly with ranges like `1..4`. For row `$i`, spaces = `4 - $i` and stars = `2 * $i - 1`.',
    contextNote: 'Expected shape:\n   *\n  ***\n *****\n*******',
    visual: {
      type: 'loop-stepper',
      title: 'Building the Tree Row by Row',
      caption: 'Each row `$i` adds 2 more stars (`2 * $i - 1`) and 1 fewer leading space (`4 - $i`).',
      data: {
        items: [1, 3, 5, 7],
        threshold: 1,
        varName: 'stars',
        counterName: 'rows',
      },
    },
    challengeStarter: `# Loop $i from 1 to 4 using foreach ($i in 1..4) or for ($i = 1; $i -le 4; $i++)
# Print (" " * (4 - $i)) + ("*" * (2 * $i - 1)) for each row
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the range `1..4` and the spaces/stars formulas.',
      starterCode: `foreach ($i in 1..___) {
    $spaces = " " * (4 - $i)
    $stars = "*" * (2 * $i - ___)
    Write-Output ($spaces + $stars)
}
`,
    },
    hints: [
      'Loop from 1 to 4 with `foreach ($i in 1..4)`.',
      'Row `$i` needs `4 - $i` leading spaces and `2 * $i - 1` stars.',
      'Combine with `Write-Output ($spaces + $stars)`.',
    ],
    answer: `foreach ($i in 1..4) {
    $spaces = " " * (4 - $i)
    $stars = "*" * (2 * $i - 1)
    Write-Output ($spaces + $stars)
}`,
    answerExplanation:
      'PowerShell string multiplication (`" " * $n` and `"*" * $n`) builds each centered row in just 3 lines, outputting the full 4-row tree.',
    relatedCheatsheetIds: ['ps-cs-loops', 'ps-cs-vars'],
    validation: {
      psChecks: [
        {
          label: 'Prints the exact centered 4-row Christmas tree',
          type: 'stdout_exact',
          expected: '   *\n  ***\n *****\n*******',
        },
      ],
    },
  },
  {
    id: 'ps-32',
    track: 'powershell',
    order: 32,
    topic: 'Mini-Tools',
    title: 'Rocket Launch Countdown (5..1)',
    difficulty: 'Beginner',
    description:
      'Use PowerShell\'s reverse range `5..1` inside `foreach` to print `5`, `4`, `3`, `2`, `1` on separate lines, then print `"Blast off!"` after the loop finishes.',
    shortExplanation:
      'Unlike many languages that need a reverse step argument, PowerShell\'s `..` range operator counts backwards automatically when the start is higher than the end (`5..1`).',
    visual: {
      type: 'loop-stepper',
      title: 'Reverse Range 5..1',
      caption: 'Step through the countdown from `5` down to `1` before launching.',
      data: {
        items: [5, 4, 3, 2, 1],
        threshold: 1,
        varName: 'n',
        counterName: 'ticks',
      },
    },
    challengeStarter: `# Loop backwards from 5 to 1 using foreach ($n in 5..1) and output each number
# After the loop, output "Blast off!"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use the reverse range `5..1` and output `"Blast off!"` afterwards.',
      starterCode: `foreach ($n in ___..1) {
    Write-Output $n
}
Write-Output "___"
`,
    },
    hints: [
      'Write the reverse range as `5..1`.',
      'Print each tick inside the loop with `Write-Output $n`.',
      'Add `Write-Output "Blast off!"` after the closing `}`.',
    ],
    answer: `foreach ($n in 5..1) {
    Write-Output $n
}
Write-Output "Blast off!"`,
    answerExplanation:
      '`5..1` produces `5, 4, 3, 2, 1` in descending order, and the final `Write-Output` prints `"Blast off!"`.',
    relatedCheatsheetIds: ['ps-cs-loops'],
    validation: {
      psChecks: [
        { label: 'Uses reverse range `5..1`', type: 'command_includes', expected: '5..1' },
        { label: 'Counts down 5 to 1 and prints Blast off!', type: 'stdout_exact', expected: '5\n4\n3\n2\n1\nBlast off!' },
      ],
    },
  },
  {
    id: 'ps-33',
    track: 'powershell',
    order: 33,
    topic: 'Mini-Tools',
    title: 'Playing Card Deck Generator',
    difficulty: 'Easy',
    description:
      'Build the card generator for a mini card game: given `$suits = @("Hearts", "Spades")` and `$ranks = @("A", "K", "Q")`, use nested `foreach` loops (outer `$suit`, inner `$rank`) to output every card as `"$rank of $suit"`.',
    shortExplanation:
      'Nested `foreach` loops pair every item of the outer list with every item of the inner list — the classic pattern for generating card decks, game boards, or combinations.',
    visual: {
      type: 'variable-boxes',
      title: 'Combining Suits & Ranks',
      caption: 'Double-quoted `"$rank of $suit"` builds each card name cleanly.',
      data: {
        boxes: [
          { name: '$rank', value: '"A"', type: 'string' },
          { name: '$suit', value: '"Hearts"', type: 'string' },
        ],
        template: '"$rank of $suit"',
        result: 'A of Hearts',
      },
    },
    challengeStarter: `$suits = @("Hearts", "Spades")
$ranks = @("A", "K", "Q")

# Use nested foreach loops (outer $suit, inner $rank)
# Output "$rank of $suit" for every card
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Nest `foreach ($rank in $ranks)` inside `foreach ($suit in $suits)`.',
      starterCode: `$suits = @("Hearts", "Spades")
$ranks = @("A", "K", "Q")

foreach ($suit in ___) {
    foreach ($rank in ___) {
        Write-Output "$rank of ___"
    }
}
`,
    },
    hints: [
      'Outer loop: `foreach ($suit in $suits)`.',
      'Inner loop: `foreach ($rank in $ranks)`.',
      'Inside the inner loop: `Write-Output "$rank of $suit"`.',
    ],
    answer: `$suits = @("Hearts", "Spades")
$ranks = @("A", "K", "Q")

foreach ($suit in $suits) {
    foreach ($rank in $ranks) {
        Write-Output "$rank of $suit"
    }
}`,
    answerExplanation:
      'The outer loop steps through `Hearts` then `Spades`, while the inner loop pairs each with `A`, `K`, `Q` — generating all 6 cards in order.',
    relatedCheatsheetIds: ['ps-cs-loops', 'ps-cs-vars'],
    validation: {
      psChecks: [
        { label: 'Uses `foreach` loops', type: 'command_includes', expected: 'foreach' },
        {
          label: 'Generates all 6 cards in order',
          type: 'stdout_exact',
          expected: 'A of Hearts\nK of Hearts\nQ of Hearts\nA of Spades\nK of Spades\nQ of Spades',
        },
      ],
    },
  },
  {
    id: 'ps-34',
    track: 'powershell',
    order: 34,
    topic: 'Mini-Tools',
    title: 'Dice Duel Winner Function',
    difficulty: 'Easy',
    description:
      'Write a game helper `function Get-RoundWinner { param($Player, $Cpu) ... }` that outputs `"Player Wins"` when `$Player -gt $Cpu`, `"CPU Wins"` when `$Player -lt $Cpu`, or `"Draw"` on a tie. Call it twice: `Get-RoundWinner 6 4` and `Get-RoundWinner 3 3`.',
    shortExplanation:
      'Game rules map directly to `if / elseif / else` branches inside a reusable `Verb-Noun` function using dash comparison operators (`-gt`, `-lt`).',
    visual: {
      type: 'flow-branch',
      title: 'Comparing Dice Rolls',
      caption: 'Slide `$Player` against a CPU roll of `4` to see which branch wins.',
      data: {
        variable: '$Player',
        min: 1,
        max: 6,
        initial: 6,
        threshold: 5,
        trueBranch: 'Player > CPU → "Player Wins"',
        falseBranch: 'Player <= CPU → "Draw" or "CPU Wins"',
      },
    },
    challengeStarter: `# Define function Get-RoundWinner { param($Player, $Cpu) ... }
# Output "Player Wins", "CPU Wins", or "Draw"
# Call Get-RoundWinner 6 4 and Get-RoundWinner 3 3
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in `-gt`, `-lt`, and the `"Draw"` branch.',
      starterCode: `function Get-RoundWinner {
    param($Player, $Cpu)
    if ($Player ___ $Cpu) {
        Write-Output "Player Wins"
    } elseif ($Player ___ $Cpu) {
        Write-Output "CPU Wins"
    } else {
        Write-Output "___"
    }
}

Get-RoundWinner 6 4
Get-RoundWinner 3 3
`,
    },
    hints: [
      'Greater than in PowerShell is `-gt`; less than is `-lt`.',
      'The `else` branch handles ties and outputs `"Draw"`.',
      'Calling `6 4` and `3 3` prints `Player Wins` then `Draw`.',
    ],
    answer: `function Get-RoundWinner {
    param($Player, $Cpu)
    if ($Player -gt $Cpu) {
        Write-Output "Player Wins"
    } elseif ($Player -lt $Cpu) {
        Write-Output "CPU Wins"
    } else {
        Write-Output "Draw"
    }
}

Get-RoundWinner 6 4
Get-RoundWinner 3 3`,
    answerExplanation:
      '6 beats 4 (`Player Wins`) and 3 ties 3 (`Draw`), cleanly separating scoring logic into a reusable function.',
    relatedCheatsheetIds: ['ps-cs-func'],
    validation: {
      psChecks: [
        { label: 'Defines `Get-RoundWinner` function', type: 'command_includes', expected: 'function' },
        { label: 'Outputs Player Wins then Draw', type: 'stdout_exact', expected: 'Player Wins\nDraw' },
      ],
    },
  },
  {
    id: 'ps-35',
    track: 'powershell',
    order: 35,
    topic: 'Mini-Tools',
    title: 'Poker Pair Detector (Group-Object)',
    difficulty: 'Core',
    description:
      'Given a 5-card Poker hand `$hand` of `[PSCustomObject]` cards (containing two Kings `"K"`), pipe `$hand` into `Group-Object Rank`, filter for groups where `$_.Count -eq 2`, and select `Name, Count` to detect the Pair.',
    shortExplanation:
      'PowerShell\'s object pipeline makes card-game logic effortless: `Group-Object Rank` counts matching cards automatically, and `Where-Object { $_.Count -eq 2 }` spots any Pair in one readable line.',
    contextNote: 'The 5-card hand contains: K♥, K♠, 9♣, 4♦, 2♥ — one Pair of Kings (`K`, Count `2`).',
    visual: {
      type: 'ps-pipeline',
      title: 'Detecting a Poker Pair via Pipeline',
      caption: '`Group-Object Rank` groups duplicate cards; `Where-Object` keeps only pairs (`Count -eq 2`).',
      data: {
        stage1: '$hand | Group-Object Rank',
        stage2: 'Where-Object { $_.Count -eq 2 }',
        objects: [
          { name: 'K (Pair!)', metric: 'Count: 2', pass: true },
          { name: '9', metric: 'Count: 1', pass: false },
          { name: '4', metric: 'Count: 1', pass: false },
          { name: '2', metric: 'Count: 1', pass: false },
        ],
      },
    },
    challengeStarter: `$hand = @(
    [PSCustomObject]@{ Rank = "K"; Suit = "Hearts" },
    [PSCustomObject]@{ Rank = "K"; Suit = "Spades" },
    [PSCustomObject]@{ Rank = "9"; Suit = "Clubs" },
    [PSCustomObject]@{ Rank = "4"; Suit = "Diamonds" },
    [PSCustomObject]@{ Rank = "2"; Suit = "Hearts" }
)

# Pipe $hand into Group-Object Rank | Where-Object { $_.Count -eq 2 } | Select-Object Name, Count
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Group by `Rank`, keep `Count -eq 2`, and select `Name, Count`.',
      starterCode: `$hand = @(
    [PSCustomObject]@{ Rank = "K"; Suit = "Hearts" },
    [PSCustomObject]@{ Rank = "K"; Suit = "Spades" },
    [PSCustomObject]@{ Rank = "9"; Suit = "Clubs" },
    [PSCustomObject]@{ Rank = "4"; Suit = "Diamonds" },
    [PSCustomObject]@{ Rank = "2"; Suit = "Hearts" }
)

$hand | Group-Object ___ | Where-Object { $_.Count ___ 2 } | Select-Object Name, Count
`,
    },
    hints: [
      'Group matching cards by `Rank`: `Group-Object Rank`.',
      'Filter for pairs with `Where-Object { $_.Count -eq 2 }`.',
      'Finish with `Select-Object Name, Count`.',
    ],
    answer: `$hand = @(
    [PSCustomObject]@{ Rank = "K"; Suit = "Hearts" },
    [PSCustomObject]@{ Rank = "K"; Suit = "Spades" },
    [PSCustomObject]@{ Rank = "9"; Suit = "Clubs" },
    [PSCustomObject]@{ Rank = "4"; Suit = "Diamonds" },
    [PSCustomObject]@{ Rank = "2"; Suit = "Hearts" }
)

$hand | Group-Object Rank | Where-Object { $_.Count -eq 2 } | Select-Object Name, Count`,
    answerExplanation:
      '`Group-Object Rank` counts how many of each rank are in the hand, and `Where-Object { $_.Count -eq 2 }` isolates the Pair of Kings (`K`, Count `2`).',
    relatedCheatsheetIds: ['ps-cs-measure', 'ps-cs-where'],
    validation: {
      psChecks: [
        { label: 'Uses `Group-Object`', type: 'command_includes', expected: 'group-object' },
        { label: 'Detects exactly 1 pair', type: 'object_count', expected: 1 },
        { label: 'Identifies rank `K`', type: 'object_field_values', target: 'Name', expected: ['K'] },
      ],
    },
  },
  {
    id: 'ps-36',
    track: 'powershell',
    order: 36,
    topic: 'Mini-Tools',
    title: 'Mini Poker Hand Evaluator (Test-PokerHand)',
    difficulty: 'Interview',
    description:
      'Build a playable Poker hand evaluator `function Test-PokerHand { param($Ranks, $Suits) ... }`: if `$Suits | Sort-Object -Unique` has `.Count -eq 1`, output `"Flush"`. Otherwise find the largest matching rank group (`$Ranks | Group-Object | Sort-Object Count -Descending | Select-Object -First 1`) and output `"Four of a Kind"` (`4`), `"Three of a Kind"` (`3`), `"One Pair"` (`2`), or `"High Card"`. Test it on a Flush, Three of a Kind, and One Pair!',
    shortExplanation:
      'Combining `Sort-Object -Unique` (for suits) and `Group-Object | Sort-Object Count -Descending | Select-Object -First 1` (for ranks) evaluates real Poker hands cleanly using pure PowerShell pipelines.',
    visual: {
      type: 'ps-pipeline',
      title: 'How Test-PokerHand Classifies a Hand',
      caption: 'Checks all-same-suit (Flush) first, then ranks by the largest duplicate group.',
      data: {
        stage1: 'Suits (Sort -Unique) & Ranks (Group-Object)',
        stage2: 'Flush → Four / Three of a Kind → One Pair → High Card',
        objects: [
          { name: '5× Hearts', metric: 'Flush', pass: true },
          { name: 'K, K, K, 7, 2', metric: 'Three of a Kind', pass: true },
          { name: 'J, J, 8, 4, 2', metric: 'One Pair', pass: true },
        ],
      },
    },
    challengeStarter: `# Write function Test-PokerHand { param($Ranks, $Suits) ... }
# 1. $uniqueSuits = $Suits | Sort-Object -Unique  -> if .Count -eq 1, output "Flush"
# 2. Else $top = $Ranks | Group-Object | Sort-Object Count -Descending | Select-Object -First 1
#    4 -> "Four of a Kind", 3 -> "Three of a Kind", 2 -> "One Pair", else "High Card"
# 3. Test with Flush, Three of a Kind, and One Pair hands
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete `Sort-Object -Unique`, `Group-Object`, and the hand-rank branches.',
      starterCode: `function Test-PokerHand {
    param($Ranks, $Suits)
    $uniqueSuits = $Suits | Sort-Object ___
    if ($uniqueSuits.Count -eq 1) {
        Write-Output "Flush"
    } else {
        $top = $Ranks | ___ | Sort-Object Count -Descending | Select-Object -First 1
        if ($top.Count -eq 4) {
            Write-Output "Four of a Kind"
        } elseif ($top.Count -eq ___) {
            Write-Output "Three of a Kind"
        } elseif ($top.Count -eq 2) {
            Write-Output "One Pair"
        } else {
            Write-Output "High Card"
        }
    }
}

Test-PokerHand -Ranks @("A","K","Q","9","2") -Suits @("Hearts","Hearts","Hearts","Hearts","Hearts")
Test-PokerHand -Ranks @("K","K","K","7","2") -Suits @("Hearts","Spades","Clubs","Diamonds","Hearts")
Test-PokerHand -Ranks @("J","J","8","4","2") -Suits @("Hearts","Spades","Clubs","Diamonds","Clubs")
`,
    },
    hints: [
      'Count unique suits using `$Suits | Sort-Object -Unique`.',
      'Count matching ranks using `$Ranks | Group-Object | Sort-Object Count -Descending | Select-Object -First 1`.',
      'Check `$top.Count` for `4`, `3`, `2`, else `"High Card"`.',
    ],
    answer: `function Test-PokerHand {
    param($Ranks, $Suits)
    $uniqueSuits = $Suits | Sort-Object -Unique
    if ($uniqueSuits.Count -eq 1) {
        Write-Output "Flush"
    } else {
        $top = $Ranks | Group-Object | Sort-Object Count -Descending | Select-Object -First 1
        if ($top.Count -eq 4) {
            Write-Output "Four of a Kind"
        } elseif ($top.Count -eq 3) {
            Write-Output "Three of a Kind"
        } elseif ($top.Count -eq 2) {
            Write-Output "One Pair"
        } else {
            Write-Output "High Card"
        }
    }
}

Test-PokerHand -Ranks @("A","K","Q","9","2") -Suits @("Hearts","Hearts","Hearts","Hearts","Hearts")
Test-PokerHand -Ranks @("K","K","K","7","2") -Suits @("Hearts","Spades","Clubs","Diamonds","Hearts")
Test-PokerHand -Ranks @("J","J","8","4","2") -Suits @("Hearts","Spades","Clubs","Diamonds","Clubs")`,
    answerExplanation:
      'All 5 Hearts reduce to 1 unique suit (`Flush`), three Kings produce `$top.Count -eq 3` (`Three of a Kind`), and two Jacks produce `$top.Count -eq 2` (`One Pair`).',
    relatedCheatsheetIds: ['ps-cs-measure', 'ps-cs-func'],
    validation: {
      psChecks: [
        { label: 'Uses `Sort-Object -Unique`', type: 'command_includes', expected: '-unique' },
        { label: 'Uses `Group-Object`', type: 'command_includes', expected: 'group-object' },
        {
          label: 'Evaluates Flush, Three of a Kind & One Pair accurately',
          type: 'stdout_exact',
          expected: 'Flush\nThree of a Kind\nOne Pair',
        },
      ],
    },
  },
];
