import type { Question } from '../../types';

export const LINUX_QUESTIONS: Question[] = [
  // ================= BEGINNER (4) =================
  {
    id: 'lx-7',
    track: 'linux',
    order: 1,
    topic: 'Navigation',
    title: 'Print Your Current Folder',
    difficulty: 'Beginner',
    description:
      'Print the full path of your current working directory (`/home/learner`).',
    shortExplanation:
      '`pwd` stands for "print working directory". Whenever you feel lost in the terminal, run `pwd` to see exactly where you are.',
    contextNote: 'Your shell starts inside `/home/learner`.',
    visual: {
      type: 'linux-tree',
      title: 'Where Am I in the Filesystem?',
      caption: 'Toggle to inspect files inside your current working directory `/home/learner`.',
      data: {
        mode: 'hidden',
        root: '/home/learner',
        items: [
          { name: 'notes.txt', type: 'file', hidden: false },
          { name: 'server.log', type: 'file', hidden: false },
          { name: 'scripts/', type: 'dir', hidden: false },
        ],
      },
    },
    challengeStarter: `# Print the full path of your current folder
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Type the 3-letter command that prints the current working directory.',
      starterCode: `BLANK
`,
    },
    hints: [
      'Think "Print Working Directory".',
      'It is a single 3-letter lowercase command with no flags.',
      'Run `pwd`.',
    ],
    answer: `pwd`,
    answerExplanation: '`pwd` prints `/home/learner`, showing your exact path from the root `/`.',
    relatedCheatsheetIds: ['lx-cs-ls'],
    validation: {
      linuxChecks: [
        { label: 'Uses `pwd`', type: 'command_includes', target: 'pwd' },
        { label: 'Prints `/home/learner`', type: 'stdout_exact', target: '/home/learner' },
      ],
    },
  },
  {
    id: 'lx-1',
    track: 'linux',
    order: 2,
    topic: 'Listing Files',
    title: 'Show Hidden Files',
    difficulty: 'Beginner',
    description:
      'List all files in the current folder (`/home/learner`), including hidden dotfiles like `.env` and `.bashrc`.',
    shortExplanation:
      'In Linux, files starting with a dot (like `.env`) are hidden by default. Adding the `-a` flag to `ls` reveals everything.',
    contextNote: 'Current folder: /home/learner (contains notes.txt, server.log, .env, .bashrc, scripts/, logs/, docs/)',
    visual: {
      type: 'linux-tree',
      title: 'Visible vs Hidden Files',
      caption: 'Toggle `-a` to see how hidden dotfiles appear in `/home/learner`.',
      data: {
        mode: 'hidden',
        root: '/home/learner',
        items: [
          { name: '.env', type: 'file', hidden: true },
          { name: '.bashrc', type: 'file', hidden: true },
          { name: 'notes.txt', type: 'file', hidden: false },
          { name: 'server.log', type: 'file', hidden: false },
          { name: 'scripts/', type: 'dir', hidden: false },
        ],
      },
    },
    challengeStarter: `# List all files in the current directory, including hidden ones
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Add the missing flag to `ls` so hidden files are shown.',
      starterCode: `ls -BLANK
`,
    },
    hints: [
      'The `ls` command lists files in a folder.',
      'Flags start with a dash `-`. Think "a" for "all".',
      'Run `ls -a` (or `ls -la` for details too).',
    ],
    answer: `ls -a`,
    answerExplanation:
      '`ls -a` tells Linux to list all entries in the folder, revealing config files like `.env` and `.bashrc`.',
    relatedCheatsheetIds: ['lx-cs-ls'],
    validation: {
      linuxChecks: [
        { label: 'Uses `ls` command', type: 'command_includes', target: 'ls' },
        { label: 'Shows hidden `.env` file', type: 'stdout_includes', target: '.env' },
        { label: 'Shows hidden `.bashrc` file', type: 'stdout_includes', target: '.bashrc' },
      ],
    },
  },
  {
    id: 'lx-8',
    track: 'linux',
    order: 3,
    topic: 'Viewing Files',
    title: 'Preview First 2 Lines of a Log',
    difficulty: 'Beginner',
    description:
      'Display only the first `2` lines of `server.log` using `head`.',
    shortExplanation:
      '`head -n 2 file` shows the top 2 lines of a file without flooding your terminal with thousands of lines.',
    contextNote: 'File `server.log` starts with INFO Server started and ERROR Database connection timed out.',
    visual: {
      type: 'linux-pipe',
      title: 'Peeking at the Top of a File',
      caption: '`head -n 2` keeps only the first two lines.',
      data: {
        stages: ['server.log', 'head -n 2', 'Top 2 Lines'],
        lines: [
          { text: '1: INFO Server started on port 8080', match: true },
          { text: '2: ERROR Database connection timed out', match: true },
          { text: '3: WARN High memory usage detected', match: false },
          { text: '4: INFO User alex logged in', match: false },
        ],
      },
    },
    challengeStarter: `# Show only the first 2 lines of server.log
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the line count to print only the top 2 lines.',
      starterCode: `head -n BLANK server.log
`,
    },
    hints: [
      'Use `head` to read from the top of a file.',
      'Pass `-n 2` to limit the output to 2 lines.',
      'Run `head -n 2 server.log`.',
    ],
    answer: `head -n 2 server.log`,
    answerExplanation: '`head -n 2 server.log` prints line 1 and line 2 and stops immediately.',
    relatedCheatsheetIds: ['lx-cs-grep'],
    validation: {
      linuxChecks: [
        { label: 'Uses `head`', type: 'command_includes', target: 'head' },
        { label: 'Includes line 1 (Server started)', type: 'stdout_includes', target: 'Server started' },
        { label: 'Includes line 2 (Database connection)', type: 'stdout_includes', target: 'Database connection' },
      ],
    },
  },
  {
    id: 'lx-2',
    track: 'linux',
    order: 4,
    topic: 'Searching Text',
    title: 'Find All Errors in a Log',
    difficulty: 'Beginner',
    description:
      'Search `server.log` and print only the lines that contain the word `ERROR`.',
    shortExplanation:
      '`grep` scans a file line by line and prints only matching lines. Its basic pattern is `grep "word" filename`.',
    contextNote: 'File `server.log` contains INFO, WARN, and 3 ERROR lines.',
    visual: {
      type: 'linux-pipe',
      title: 'How grep Filters Lines',
      caption: 'Watch `grep` let matching ERROR lines pass while dropping everything else.',
      data: {
        stages: ['server.log', 'grep "ERROR"', 'Matched Lines'],
        lines: [
          { text: 'INFO Server started', match: false },
          { text: 'ERROR Database timed out', match: true },
          { text: 'WARN High memory usage', match: false },
          { text: 'ERROR Failed to write session', match: true },
          { text: 'ERROR Cache unreachable', match: true },
        ],
      },
    },
    challengeStarter: `# Search server.log for lines containing ERROR
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'The arguments are in the wrong order! Fix the `grep` command.',
      starterCode: `grep server.log "ERROR"
`,
    },
    hints: [
      '`grep` expects the search word FIRST and the file name SECOND.',
      'Pattern: `grep "ERROR" filename`.',
      'Run `grep "ERROR" server.log`.',
    ],
    answer: `grep "ERROR" server.log`,
    answerExplanation:
      '`grep` always takes the search pattern before the file name, returning all 3 ERROR lines from `server.log`.',
    relatedCheatsheetIds: ['lx-cs-grep'],
    validation: {
      linuxChecks: [
        { label: 'Uses `grep`', type: 'command_includes', target: 'grep' },
        { label: 'Finds database error', type: 'stdout_includes', target: 'Database connection timed out' },
        { label: 'Finds cache error', type: 'stdout_includes', target: 'Cache server unreachable' },
      ],
    },
  },
  {
    id: 'lx-13',
    track: 'linux',
    order: 5,
    topic: 'Text Processing (tail)',
    title: 'View Last 2 Log Lines',
    difficulty: 'Beginner',
    description:
      'Display only the last `2` lines of `server.log` using `tail`.',
    shortExplanation:
      '`tail -n 2 file` reads the newest lines at the bottom of a log file — essential when checking what just happened on a server.',
    contextNote: 'Bottom 2 lines of `server.log`: Cache server unreachable & Health check passed.',
    visual: {
      type: 'linux-pipe',
      title: 'Reading the Bottom of a Log',
      caption: '`tail -n 2` grabs only the final 2 lines.',
      data: {
        stages: ['server.log', 'tail -n 2', 'Last 2 Lines'],
        lines: [
          { text: '... earlier INFO / WARN lines', match: false },
          { text: 'ERROR Cache server unreachable', match: true },
          { text: 'INFO Health check passed', match: true },
        ],
      },
    },
    challengeStarter: `# Show only the last 2 lines of server.log using tail
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the command and line count to inspect the last 2 lines.',
      starterCode: `BLANK -n 2 server.log
`,
    },
    hints: [
      '`head` shows the top of a file; `tail` shows the bottom.',
      'Pass `-n 2` for the last 2 lines.',
      'Run `tail -n 2 server.log`.',
    ],
    answer: `tail -n 2 server.log`,
    answerExplanation:
      '`tail -n 2 server.log` outputs the last two entries without scrolling through the whole file.',
    relatedCheatsheetIds: ['lx-cs-grep'],
    validation: {
      linuxChecks: [
        { label: 'Uses `tail`', type: 'command_includes', target: 'tail' },
        { label: 'Shows Cache server unreachable', type: 'stdout_includes', target: 'Cache server unreachable' },
        { label: 'Shows Health check passed', type: 'stdout_includes', target: 'Health check passed' },
      ],
    },
  },
  {
    id: 'lx-14',
    track: 'linux',
    order: 6,
    topic: 'Text Processing (grep -i)',
    title: 'Case-Insensitive Log Search',
    difficulty: 'Beginner',
    description:
      'Search `server.log` for lowercase `"error"` using `grep -i` so uppercase `ERROR` lines still match.',
    shortExplanation:
      'Linux is case-sensitive by default (`"error"` will NOT match `"ERROR"`). Adding `-i` makes `grep` ignore uppercase vs lowercase.',
    contextNote: 'File `server.log` writes `ERROR` in capital letters.',
    visual: {
      type: 'linux-pipe',
      title: 'Ignoring Case with grep -i',
      caption: '`-i` lets `"error"` match `"ERROR"` lines effortlessly.',
      data: {
        stages: ['server.log', 'grep -i "error"', '3 Matches'],
        lines: [
          { text: 'INFO Server started', match: false },
          { text: 'ERROR Database connection timed out', match: true },
          { text: 'ERROR Failed to write session file', match: true },
          { text: 'ERROR Cache server unreachable', match: true },
        ],
      },
    },
    challengeStarter: `# Search server.log for "error" ignoring uppercase/lowercase
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Add the `-i` flag so lowercase `"error"` matches uppercase `ERROR`.',
      starterCode: `grep "error" server.log
`,
    },
    hints: [
      '`grep` is case-sensitive unless you add `-i`.',
      'Put `-i` right after `grep`.',
      'Run `grep -i "error" server.log`.',
    ],
    answer: `grep -i "error" server.log`,
    answerExplanation:
      '`grep -i` ignores capitalization, returning all 3 `ERROR` lines even though you searched for lowercase `"error"`.',
    relatedCheatsheetIds: ['lx-cs-grep'],
    validation: {
      linuxChecks: [
        { label: 'Uses `-i` flag', type: 'command_includes', target: '-i' },
        { label: 'Finds database error', type: 'stdout_includes', target: 'Database connection timed out' },
        { label: 'Finds session error', type: 'stdout_includes', target: 'Failed to write session file' },
      ],
    },
  },

  // ================= EASY (6) =================
  {
    id: 'lx-3',
    track: 'linux',
    order: 7,
    topic: 'Pipes & Counting',
    title: 'Count Failed Logins',
    difficulty: 'Easy',
    description:
      'Search `auth.log` for `"Failed password"` and pipe (`|`) the matching lines into `wc -l` so the output is just the total count (`4`).',
    shortExplanation:
      'The pipe symbol `|` sends the output of the left command straight into the input of the right command — like snapping LEGO blocks together.',
    contextNote: 'File `auth.log` has 6 login events (2 Accepted, 4 Failed password).',
    visual: {
      type: 'linux-pipe',
      title: 'Chaining Commands with a Pipe',
      caption: 'Step through how data moves from `grep` through `|` into `wc -l`.',
      data: {
        stages: ['grep "Failed password" auth.log', '| (pipe)', 'wc -l → 4'],
        lines: [
          { text: 'Accepted password for maya', match: false },
          { text: 'Failed password for root', match: true },
          { text: 'Failed password for admin', match: true },
          { text: 'Failed password for guest', match: true },
          { text: 'Failed password for root', match: true },
        ],
      },
    },
    challengeStarter: `# Find lines matching "Failed password" in auth.log
# Pipe the result into wc -l to count how many lines matched
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the pipe symbol and line-count flag.',
      starterCode: `grep "Failed password" auth.log BLANK wc BLANK
`,
    },
    hints: [
      'Use `|` to pass output from `grep` to `wc`.',
      '`wc -l` counts lines (`-l` stands for lines).',
      'Full command: `grep "Failed password" auth.log | wc -l`.',
    ],
    answer: `grep "Failed password" auth.log | wc -l`,
    answerExplanation:
      '`grep` filters `auth.log` down to 4 matching lines, and `|` hands those 4 lines to `wc -l`, which prints `4`.',
    relatedCheatsheetIds: ['lx-cs-grep', 'lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses a pipe `|`', type: 'command_includes', target: '|' },
        { label: 'Outputs exact count `4`', type: 'stdout_exact', target: '4' },
      ],
    },
  },
  {
    id: 'lx-4',
    track: 'linux',
    order: 8,
    topic: 'Files & Folders',
    title: 'Create Folder & Move Notes',
    difficulty: 'Easy',
    description:
      'Create a new folder named `archive` inside `/home/learner`, then move `notes.txt` into `archive`.',
    shortExplanation:
      '`mkdir` creates a folder, and `mv source destination` moves (or renames) a file into a new location.',
    contextNote: 'Start in `/home/learner` where `notes.txt` currently lives.',
    visual: {
      type: 'linux-tree',
      title: 'Folder Creation & File Move',
      caption: 'Toggle the action to see `notes.txt` move into `archive/`.',
      data: {
        mode: 'move',
        root: '/home/learner',
        items: [
          { name: 'notes.txt', type: 'file', hidden: false },
          { name: 'server.log', type: 'file', hidden: false },
          { name: 'archive/', type: 'dir', hidden: false },
        ],
      },
    },
    challengeStarter: `# Create a folder named archive
# Move notes.txt into the archive folder
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the command so `notes.txt` is moved (not copied) into `archive`.',
      starterCode: `mkdir archive
cp notes.txt archive
`,
    },
    hints: [
      '`cp` makes a copy and leaves the original file behind.',
      'Use `mv` instead of `cp` to move a file.',
      'Run `mkdir archive` then `mv notes.txt archive`.',
    ],
    answer: `mkdir archive
mv notes.txt archive`,
    answerExplanation:
      '`mkdir archive` creates the folder, and `mv notes.txt archive` relocates `notes.txt` so it now lives at `/home/learner/archive/notes.txt`.',
    relatedCheatsheetIds: ['lx-cs-files'],
    validation: {
      linuxChecks: [
        { label: 'Folder `/home/learner/archive` exists', type: 'dir_exists', target: '/home/learner/archive' },
        { label: '`notes.txt` is inside `archive/`', type: 'file_exists', target: '/home/learner/archive/notes.txt' },
        { label: 'Original `/home/learner/notes.txt` moved', type: 'file_missing', target: '/home/learner/notes.txt' },
      ],
    },
  },
  {
    id: 'lx-9',
    track: 'linux',
    order: 9,
    topic: 'Removing Files',
    title: 'Delete a Temp File',
    difficulty: 'Easy',
    description:
      'Remove the leftover file `temp.tmp` from `/home/learner` using `rm`.',
    shortExplanation:
      '`rm filename` deletes a file permanently (there is no Recycle Bin in the terminal, so always double-check the filename).',
    contextNote: 'Folder `/home/learner` contains `temp.tmp`.',
    visual: {
      type: 'linux-tree',
      title: 'Cleaning Up Unused Files',
      caption: 'Toggle to see `temp.tmp` targeted for removal.',
      data: {
        mode: 'find',
        root: '/home/learner',
        items: [
          { name: 'temp.tmp', type: 'file', match: true },
          { name: 'notes.txt', type: 'file', match: false },
          { name: 'server.log', type: 'file', match: false },
        ],
      },
    },
    challengeStarter: `# Delete temp.tmp from the current directory
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the remove command to delete `temp.tmp`.',
      starterCode: `BLANK temp.tmp
`,
    },
    hints: [
      'Short for "remove" — two letters.',
      'Pass `temp.tmp` right after the command.',
      'Run `rm temp.tmp`.',
    ],
    answer: `rm temp.tmp`,
    answerExplanation: '`rm temp.tmp` deletes `/home/learner/temp.tmp` immediately.',
    relatedCheatsheetIds: ['lx-cs-files'],
    validation: {
      linuxChecks: [
        { label: 'Uses `rm`', type: 'command_includes', target: 'rm' },
        { label: '`temp.tmp` is removed', type: 'file_missing', target: '/home/learner/temp.tmp' },
      ],
    },
  },
  {
    id: 'lx-10',
    track: 'linux',
    order: 10,
    topic: 'Redirection (>)',
    title: 'Save Output to a File',
    difficulty: 'Easy',
    description:
      'Write the text `Ready` into a new file named `status.txt` using `echo` and output redirection (`>`).',
    shortExplanation:
      '`>` redirects text that would normally print on screen straight into a file (creating the file if it does not exist).',
    contextNote: 'Create `/home/learner/status.txt` containing `Ready`.',
    visual: {
      type: 'linux-pipe',
      title: 'Redirecting Output Into a File',
      caption: '`>` sends `echo` output into `status.txt` instead of the screen.',
      data: {
        stages: ['echo "Ready"', '> (redirect)', 'status.txt'],
        lines: [{ text: 'Ready → saved inside status.txt', match: true }],
      },
    },
    challengeStarter: `# Use echo and > to write "Ready" into status.txt
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This command prints to the screen instead of saving into `status.txt`. Add `>`.',
      starterCode: `echo "Ready" status.txt
`,
    },
    hints: [
      'Put `>` between the text and the filename.',
      '`echo "Ready" > status.txt` creates `status.txt` with `Ready` inside.',
      'Run `echo "Ready" > status.txt`.',
    ],
    answer: `echo "Ready" > status.txt`,
    answerExplanation:
      'Output redirection (`>`) writes `"Ready"` directly into `status.txt` instead of printing it to stdout.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'File `status.txt` exists', type: 'file_exists', target: '/home/learner/status.txt' },
        { label: '`status.txt` contains "Ready"', type: 'file_content_includes', target: '/home/learner/status.txt', expected: 'Ready' },
      ],
    },
  },
  {
    id: 'lx-15',
    track: 'linux',
    order: 11,
    topic: 'Text Processing (grep -v)',
    title: 'Hide Noise: Exclude INFO Lines',
    difficulty: 'Easy',
    description:
      'Use `grep -v` on `server.log` to show only lines that do **NOT** contain `INFO` (leaving just `WARN` and `ERROR` lines).',
    shortExplanation:
      '`grep -v "word"` inverts the match — it hides lines containing `"word"` so noisy routine logs stay out of your way.',
    contextNote: 'File `server.log` has 3 INFO lines, 1 WARN line, and 3 ERROR lines.',
    visual: {
      type: 'linux-pipe',
      title: 'Filtering OUT Lines with grep -v',
      caption: '`-v` drops every INFO line and keeps only WARN + ERROR.',
      data: {
        stages: ['server.log', 'grep -v "INFO"', 'Warnings & Errors Only'],
        lines: [
          { text: 'INFO Server started', match: false },
          { text: 'ERROR Database connection timed out', match: true },
          { text: 'WARN High memory usage detected', match: true },
          { text: 'INFO User alex logged in', match: false },
          { text: 'ERROR Cache server unreachable', match: true },
        ],
      },
    },
    challengeStarter: `# Show all lines from server.log EXCEPT lines containing INFO
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Add the invert flag `-v` to hide `INFO` lines.',
      starterCode: `grep BLANK "INFO" server.log
`,
    },
    hints: [
      'Think "v" for "invert" match.',
      'Use `grep -v "INFO" server.log`.',
      'The output will show 1 WARN line and 3 ERROR lines.',
    ],
    answer: `grep -v "INFO" server.log`,
    answerExplanation:
      '`grep -v "INFO"` strips out the routine INFO messages so warnings and errors stand out immediately.',
    relatedCheatsheetIds: ['lx-cs-grep'],
    validation: {
      linuxChecks: [
        { label: 'Uses `-v` flag', type: 'command_includes', target: '-v' },
        { label: 'Keeps WARN line', type: 'stdout_includes', target: 'High memory usage' },
        { label: 'Keeps ERROR line', type: 'stdout_includes', target: 'Cache server unreachable' },
      ],
    },
  },
  {
    id: 'lx-16',
    track: 'linux',
    order: 12,
    topic: 'Text Processing (tr)',
    title: 'Convert File Text to Uppercase',
    difficulty: 'Easy',
    description:
      'Read `names.txt` with `cat` and pipe it into `tr` to convert all lowercase letters (`a-z`) to uppercase (`A-Z`).',
    shortExplanation:
      '`tr` ("translate") swaps characters from a stream. Piping into `tr \'a-z\' \'A-Z\'` quickly uppercases text.',
    contextNote: 'File `names.txt` contains lowercase names: zoe, maya, liam, ava.',
    visual: {
      type: 'linux-pipe',
      title: 'Transforming Characters with tr',
      caption: '`cat names.txt | tr \'a-z\' \'A-Z\'` transforms every letter in the stream.',
      data: {
        stages: ['cat names.txt', '|', "tr 'a-z' 'A-Z'"],
        lines: [
          { text: 'zoe → ZOE', match: true },
          { text: 'maya → MAYA', match: true },
          { text: 'liam → LIAM', match: true },
          { text: 'ava → AVA', match: true },
        ],
      },
    },
    challengeStarter: `# Pipe cat names.txt into tr to convert lowercase a-z to uppercase A-Z
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the character ranges for `tr` to convert lowercase to uppercase.',
      starterCode: `cat names.txt | tr 'BLANK' 'BLANK'
`,
    },
    hints: [
      '`tr` takes two arguments: the source range and target range.',
      'Use `\'a-z\'` for lowercase and `\'A-Z\'` for uppercase.',
      'Run `cat names.txt | tr \'a-z\' \'A-Z\'`.',
    ],
    answer: `cat names.txt | tr 'a-z' 'A-Z'`,
    answerExplanation:
      '`cat` sends the lines of `names.txt` down the pipe, and `tr` translates every lowercase letter to uppercase.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `tr`', type: 'command_includes', target: 'tr' },
        { label: 'Outputs MAYA in uppercase', type: 'stdout_includes', target: 'MAYA' },
        { label: 'Outputs ZOE in uppercase', type: 'stdout_includes', target: 'ZOE' },
      ],
    },
  },

  // ================= CORE (6) =================
  {
    id: 'lx-5',
    track: 'linux',
    order: 13,
    topic: 'File Permissions',
    title: 'Make a Script Executable',
    difficulty: 'Core',
    description:
      'The script `scripts/backup.sh` currently cannot be run (`-rw-r--r--`). Give it execute permission using `chmod`.',
    shortExplanation:
      'Linux protects scripts from running by accident until execute (`x`) permission is granted via `chmod +x` or `chmod 755`.',
    contextNote: 'Target file: `scripts/backup.sh` (starts as mode 644 / `-rw-r--r--`).',
    visual: {
      type: 'linux-perms',
      title: 'Interactive rwx Permission Builder',
      caption: 'Click any Read / Write / Execute switch to see both symbolic and numeric modes.',
      data: {
        fileName: 'scripts/backup.sh',
        initialMode: '644',
      },
    },
    challengeStarter: `# Add execute permission to scripts/backup.sh
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the permission flag to add execute access.',
      starterCode: `chmod BLANK scripts/backup.sh
`,
    },
    hints: [
      '`chmod` stands for "change mode" (permissions).',
      'Adding execute permission uses `+x` (or numeric `755`).',
      'Run `chmod +x scripts/backup.sh`.',
    ],
    answer: `chmod +x scripts/backup.sh`,
    answerExplanation:
      '`chmod +x` flips on the execute (`x`) bit so the script can be launched directly with `./scripts/backup.sh`.',
    relatedCheatsheetIds: ['lx-cs-chmod'],
    validation: {
      linuxChecks: [
        { label: 'Uses `chmod`', type: 'command_includes', target: 'chmod' },
        { label: '`scripts/backup.sh` is now executable', type: 'file_mode', target: '/home/learner/scripts/backup.sh', expected: 'executable' },
      ],
    },
  },
  {
    id: 'lx-6',
    track: 'linux',
    order: 14,
    topic: 'Finding Files',
    title: 'Find All .log Files',
    difficulty: 'Core',
    description:
      'Search the current folder (`.`) and all subfolders for every file ending in `.log` using `find`.',
    shortExplanation:
      '`find . -name "*.log"` walks through every subfolder starting from `.` and lists any file matching the wildcard pattern.',
    contextNote: 'There are `.log` files in `/home/learner` and inside `/home/learner/logs/`.',
    visual: {
      type: 'linux-tree',
      title: 'Recursive File Search',
      caption: 'Toggle the `.log` filter to see how `find` checks nested folders too.',
      data: {
        mode: 'find',
        root: '/home/learner',
        items: [
          { name: 'server.log', type: 'file', match: true },
          { name: 'auth.log', type: 'file', match: true },
          { name: 'notes.txt', type: 'file', match: false },
          { name: 'logs/app.log', type: 'file', match: true },
          { name: 'docs/guide.md', type: 'file', match: false },
        ],
      },
    },
    challengeStarter: `# Use find starting at . to locate all files ending in .log
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the `find` command with the `-name` option and wildcard.',
      starterCode: `find . BLANK "*.log"
`,
    },
    hints: [
      'Start with `find .` to search from the current directory downward.',
      'Filter filenames using `-name`.',
      'Quote the wildcard: `find . -name "*.log"`.',
    ],
    answer: `find . -name "*.log"`,
    answerExplanation:
      '`find . -name "*.log"` checks both the top folder and nested folders, finding `server.log`, `auth.log`, and `logs/app.log`.',
    relatedCheatsheetIds: ['lx-cs-find'],
    validation: {
      linuxChecks: [
        { label: 'Uses `find` command', type: 'command_includes', target: 'find' },
        { label: 'Finds `server.log`', type: 'stdout_includes', target: 'server.log' },
        { label: 'Finds nested `logs/app.log`', type: 'stdout_includes', target: 'logs/app.log' },
      ],
    },
  },
  {
    id: 'lx-11',
    track: 'linux',
    order: 15,
    topic: 'Sort & Deduplicate',
    title: 'Sort Unique Names',
    difficulty: 'Core',
    description:
      'Sort the lines in `names.txt` alphabetically and remove duplicate names using `sort` and `uniq` (or `sort -u`).',
    shortExplanation:
      '`uniq` only removes duplicates that sit next to each other, so in Linux you always `sort` first and then pipe into `uniq`.',
    contextNote: 'File `names.txt` has duplicates: zoe, maya, liam, maya, ava, liam.',
    visual: {
      type: 'linux-pipe',
      title: 'Sort Then Deduplicate',
      caption: 'Sorting puts duplicate names side by side so `uniq` can collapse them.',
      data: {
        stages: ['sort names.txt', '|', 'uniq'],
        lines: [
          { text: 'ava', match: true },
          { text: 'liam (duplicate removed)', match: true },
          { text: 'maya (duplicate removed)', match: true },
          { text: 'zoe', match: true },
        ],
      },
    },
    challengeStarter: `# Sort names.txt and remove duplicate lines
`,
    guided: {
      kind: 'fix-bug',
      instruction: '`uniq` fails to catch duplicates that are not adjacent! Sort first, then pipe to `uniq`.',
      starterCode: `uniq names.txt
`,
    },
    hints: [
      'Always sort the file before calling `uniq`.',
      'Pipe `sort names.txt` into `uniq`.',
      'Run `sort names.txt | uniq` (or `sort -u names.txt`).',
    ],
    answer: `sort names.txt | uniq`,
    answerExplanation:
      'Sorting arranges identical lines next to each other so `uniq` leaves just `ava`, `liam`, `maya`, and `zoe`.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `sort`', type: 'command_includes', target: 'sort' },
        { label: 'Outputs sorted unique names', type: 'stdout_exact', target: 'ava\nliam\nmaya\nzoe' },
      ],
    },
  },
  {
    id: 'lx-12',
    track: 'linux',
    order: 16,
    topic: 'Extracting Columns',
    title: 'Pull Usernames from CSV',
    difficulty: 'Core',
    description:
      'Use `cut` with comma delimiter (`-d,`) and field 1 (`-f1`) to extract just the usernames from `users.csv`.',
    shortExplanation:
      '`cut -d, -f1 file.csv` splits each line at commas (`,`) and prints only column 1 — great for quick terminal CSV work.',
    contextNote: 'File `users.csv` contains rows like `maya,engineering`, `liam,sales`, `noah,engineering`, `ava,support`.',
    visual: {
      type: 'linux-pipe',
      title: 'Slicing a Column with cut',
      caption: '`-d,` splits on commas and `-f1` keeps only the first column.',
      data: {
        stages: ['users.csv', 'cut -d, -f1', 'Usernames'],
        lines: [
          { text: 'maya,engineering → maya', match: true },
          { text: 'liam,sales → liam', match: true },
          { text: 'noah,engineering → noah', match: true },
          { text: 'ava,support → ava', match: true },
        ],
      },
    },
    challengeStarter: `# Extract the first comma-separated column from users.csv using cut
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the delimiter and field number for `cut`.',
      starterCode: `cut -dBLANK -fBLANK users.csv
`,
    },
    hints: [
      'CSV stands for Comma-Separated Values, so the delimiter is `,`.',
      'Usernames are in the first column (`-f1`).',
      'Run `cut -d, -f1 users.csv`.',
    ],
    answer: `cut -d, -f1 users.csv`,
    answerExplanation:
      '`cut -d, -f1 users.csv` splits each line on `,` and prints only the first field: `maya`, `liam`, `noah`, `ava`.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `cut`', type: 'command_includes', target: 'cut' },
        { label: 'Outputs all 4 usernames', type: 'stdout_exact', target: 'maya\nliam\nnoah\nava' },
      ],
    },
  },
  {
    id: 'lx-17',
    track: 'linux',
    order: 17,
    topic: 'Text Processing (sed)',
    title: 'Find & Replace Text with sed',
    difficulty: 'Core',
    description:
      'Use `sed` to replace every occurrence of `ERROR` with `CRITICAL` in `server.log`.',
    shortExplanation:
      '`sed \'s/old/new/g\' file` is the classic Linux find-and-replace command (`s` = substitute, `g` = replace all matches on each line).',
    contextNote: 'File `server.log` has 3 lines containing `ERROR`.',
    visual: {
      type: 'linux-pipe',
      title: 'Stream Find & Replace with sed',
      caption: '`s/ERROR/CRITICAL/g` rewrites matching words on the fly.',
      data: {
        stages: ['server.log', "sed 's/ERROR/CRITICAL/g'", 'Updated Output'],
        lines: [
          { text: 'ERROR Database timed out → CRITICAL Database timed out', match: true },
          { text: 'ERROR Failed to write session → CRITICAL Failed to write session', match: true },
          { text: 'ERROR Cache unreachable → CRITICAL Cache unreachable', match: true },
        ],
      },
    },
    challengeStarter: `# Use sed to replace ERROR with CRITICAL in server.log
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the old word and new word inside `sed` substitution syntax.',
      starterCode: `sed 's/BLANK/BLANK/g' server.log
`,
    },
    hints: [
      'Pattern format: `s/OLD/NEW/g`.',
      'Replace `ERROR` with `CRITICAL`: `s/ERROR/CRITICAL/g`.',
      'Run `sed \'s/ERROR/CRITICAL/g\' server.log`.',
    ],
    answer: `sed 's/ERROR/CRITICAL/g' server.log`,
    answerExplanation:
      '`sed` reads `server.log` line by line and substitutes every `ERROR` with `CRITICAL` without overwriting the original file.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `sed`', type: 'command_includes', target: 'sed' },
        { label: 'Replaces ERROR with CRITICAL', type: 'stdout_includes', target: 'CRITICAL Database connection timed out' },
        { label: 'Replaces Cache ERROR too', type: 'stdout_includes', target: 'CRITICAL Cache server unreachable' },
      ],
    },
  },
  {
    id: 'lx-18',
    track: 'linux',
    order: 18,
    topic: 'Text Processing (awk)',
    title: 'Extract Departments with awk',
    difficulty: 'Core',
    description:
      'Use `awk` with comma separator (`-F,`) to print column 2 (`$2`) — the department name — from every row of `users.csv`.',
    shortExplanation:
      '`awk` splits each line into columns (`$1`, `$2`, `$3`, ...) so you can pull out or rearrange fields cleanly in one command.',
    contextNote: 'File `users.csv`: maya,engineering / liam,sales / noah,engineering / ava,support.',
    visual: {
      type: 'linux-pipe',
      title: 'Selecting Fields with awk',
      caption: '`-F,` splits on commas and `{print $2}` prints only the second column.',
      data: {
        stages: ['users.csv', "awk -F, '{print $2}'", 'Column 2 Output'],
        lines: [
          { text: 'maya,engineering → engineering', match: true },
          { text: 'liam,sales → sales', match: true },
          { text: 'noah,engineering → engineering', match: true },
          { text: 'ava,support → support', match: true },
        ],
      },
    },
    challengeStarter: `# Use awk with -F, to print the 2nd column ($2) of users.csv
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This prints column 1 (usernames) instead of column 2 (departments). Fix `$1` to `$2`.',
      starterCode: `awk -F, '{print $1}' users.csv
`,
    },
    hints: [
      'In `awk`, `$1` is the first column and `$2` is the second column.',
      'Change `{print $1}` to `{print $2}`.',
      'Run `awk -F, \'{print $2}\' users.csv`.',
    ],
    answer: `awk -F, '{print $2}' users.csv`,
    answerExplanation:
      '`-F,` sets comma as the separator and `{print $2}` prints the department for every row in `users.csv`.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `awk`', type: 'command_includes', target: 'awk' },
        { label: 'Outputs all 4 departments', type: 'stdout_exact', target: 'engineering\nsales\nengineering\nsupport' },
      ],
    },
  },
  {
    id: 'lx-19',
    track: 'linux',
    order: 19,
    topic: 'Append Redirection (>>)',
    title: 'Append a Note Without Overwriting',
    difficulty: 'Beginner',
    description:
      'Append the text `"Check backups"` to the end of `notes.txt` using `echo` and `>>` (keeping all existing lines in `notes.txt` intact).',
    shortExplanation:
      'A single `>` erases the existing file before writing. Double `>>` safely adds your new line at the very bottom.',
    contextNote: '`notes.txt` already contains 3 study reminders — do not wipe them!',
    visual: {
      type: 'linux-pipe',
      title: 'Overwrite (>) vs Append (>>)',
      caption: '`>>` keeps earlier lines and adds `"Check backups"` at the bottom.',
      data: {
        stages: ['echo "Check backups"', '>> (append)', 'notes.txt (4 lines)'],
        lines: [
          { text: 'Review Linux paths (kept)', match: false },
          { text: 'Practice grep and pipes (kept)', match: false },
          { text: 'Check backups (appended!)', match: true },
        ],
      },
    },
    challengeStarter: `# Append "Check backups" to notes.txt without erasing existing content
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Single `>` will erase `notes.txt`! Switch it to `>>` so it appends.',
      starterCode: `echo "Check backups" > notes.txt
`,
    },
    hints: [
      'Use `>>` instead of `>` to append to a file.',
      'Keep `"Check backups"` and `notes.txt`.',
      'Run `echo "Check backups" >> notes.txt`.',
    ],
    answer: `echo "Check backups" >> notes.txt`,
    answerExplanation:
      '`>>` preserves the original lines in `notes.txt` and appends `"Check backups"` as the new last line.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses append `>>`', type: 'command_includes', target: '>>' },
        { label: 'Keeps original notes', type: 'file_content_includes', target: '/home/learner/notes.txt', expected: 'Review Linux paths' },
        { label: 'Appends "Check backups"', type: 'file_content_includes', target: '/home/learner/notes.txt', expected: 'Check backups' },
      ],
    },
  },
  {
    id: 'lx-20',
    track: 'linux',
    order: 20,
    topic: 'Symbolic Links (ln -s)',
    title: 'Create a Symlink to server.log',
    difficulty: 'Easy',
    description:
      'Create a symbolic link named `latest.log` pointing to `server.log` using `ln -s`.',
    shortExplanation:
      'A symlink (`ln -s target link_name`) is a lightweight pointer to another file — widely used on Linux servers (like Nginx `sites-enabled` or `current` release folders).',
    contextNote: 'Target: `server.log`, Link name: `latest.log`.',
    visual: {
      type: 'linux-tree',
      title: 'How a Symlink Points to a File',
      caption: '`latest.log` points straight to `server.log` without duplicating disk space.',
      data: {
        mode: 'find',
        root: '/home/learner',
        items: [
          { name: 'latest.log → server.log', type: 'file', match: true },
          { name: 'server.log', type: 'file', match: true },
          { name: 'notes.txt', type: 'file', match: false },
        ],
      },
    },
    challengeStarter: `# Create a symbolic link named latest.log pointing to server.log
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the `-s` flag and link name `latest.log`.',
      starterCode: `ln BLANK server.log BLANK
`,
    },
    hints: [
      'Always use `-s` for a symbolic (soft) link.',
      'Order: `ln -s <existing_target> <new_link_name>`.',
      'Run `ln -s server.log latest.log`.',
    ],
    answer: `ln -s server.log latest.log`,
    answerExplanation:
      '`ln -s server.log latest.log` creates a symlink so opening `latest.log` reads `server.log`.',
    relatedCheatsheetIds: ['lx-cs-files'],
    validation: {
      linuxChecks: [
        { label: 'Uses `ln -s`', type: 'command_includes', target: 'ln -s' },
        { label: 'Symlink `latest.log` exists', type: 'file_exists', target: '/home/learner/latest.log' },
      ],
    },
  },
  {
    id: 'lx-21',
    track: 'linux',
    order: 21,
    topic: 'Archiving (tar)',
    title: 'Compress Logs Into a .tar.gz Backup',
    difficulty: 'Easy',
    description:
      'Bundle and compress the `logs` folder into an archive named `logs_backup.tar.gz` using `tar -czf`.',
    shortExplanation:
      '`tar -czf archive.tar.gz folder` bundles files into one compressed archive (`-c` create, `-z` gzip compress, `-f` filename).',
    contextNote: 'Folder `logs/` exists inside `/home/learner`.',
    visual: {
      type: 'linux-pipe',
      title: 'Bundling & Compressing with tar -czf',
      caption: '`-c` (create) + `-z` (gzip) + `-f` (file) creates `logs_backup.tar.gz`.',
      data: {
        stages: ['logs/', 'tar -czf', 'logs_backup.tar.gz'],
        lines: [{ text: 'logs/app.log → packed into logs_backup.tar.gz', match: true }],
      },
    },
    challengeStarter: `# Create a gzip-compressed archive named logs_backup.tar.gz from the logs folder
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the `tar` flags (`-czf`) and source folder (`logs`).',
      starterCode: `tar BLANK logs_backup.tar.gz BLANK
`,
    },
    hints: [
      'Flags: `-c` (create), `-z` (gzip), `-f` (archive filename) → `-czf`.',
      'Put the output filename right after `-f`, followed by `logs`.',
      'Run `tar -czf logs_backup.tar.gz logs`.',
    ],
    answer: `tar -czf logs_backup.tar.gz logs`,
    answerExplanation:
      '`tar -czf logs_backup.tar.gz logs` packs and compresses the `logs` folder into a single portable archive.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `tar`', type: 'command_includes', target: 'tar' },
        { label: 'Creates `logs_backup.tar.gz`', type: 'file_exists', target: '/home/learner/logs_backup.tar.gz' },
      ],
    },
  },
  {
    id: 'lx-22',
    track: 'linux',
    order: 22,
    topic: 'Processes (ps + grep)',
    title: 'Find the Running nginx Process',
    difficulty: 'Easy',
    description:
      'List all running processes with `ps aux` and pipe (`|`) into `grep nginx` to inspect the running Nginx worker process.',
    shortExplanation:
      '`ps aux | grep <name>` is the quickest way on any Linux server to verify whether a daemon is running and grab its PID.',
    contextNote: 'Sandbox running processes include `sshd`, `nginx`, `postgres`, and `python3`.',
    visual: {
      type: 'linux-pipe',
      title: 'Locating a Running Process',
      caption: 'Piping `ps aux` into `grep nginx` isolates the web server PID.',
      data: {
        stages: ['ps aux', '|', 'grep nginx'],
        lines: [
          { text: 'root 412 /usr/sbin/sshd -D', match: false },
          { text: 'www-data 890 nginx: worker process', match: true },
          { text: 'postgres 1024 postgres: main server', match: false },
        ],
      },
    },
    challengeStarter: `# List running processes with ps aux and pipe to grep nginx
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Pipe `ps aux` into `grep` to find `nginx`.',
      starterCode: `ps aux | BLANK nginx
`,
    },
    hints: [
      'Use `ps aux` to list every running process.',
      'Pipe with `|` into `grep nginx`.',
      'Run `ps aux | grep nginx`.',
    ],
    answer: `ps aux | grep nginx`,
    answerExplanation:
      '`ps aux | grep nginx` shows PID `890` running as `www-data` so you can confirm the service is up.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `ps`', type: 'command_includes', target: 'ps' },
        { label: 'Finds nginx worker process', type: 'stdout_includes', target: 'nginx: worker process' },
      ],
    },
  },
  {
    id: 'lx-23',
    track: 'linux',
    order: 23,
    topic: 'Environment Variables',
    title: 'Export and Print APP_ENV',
    difficulty: 'Core',
    description:
      'Set an environment variable `APP_ENV=production` using `export`, then print its value using `echo $APP_ENV`.',
    shortExplanation:
      '`export NAME=value` makes a variable available to commands and scripts started from your shell, and `$NAME` reads its value back.',
    visual: {
      type: 'variable-boxes',
      title: 'Shell Environment Variables',
      caption: '`export APP_ENV=production` stores the value so `$APP_ENV` expands to `production`.',
      data: {
        boxes: [
          { name: 'APP_ENV', value: 'production', type: 'env' },
          { name: 'USER', value: 'learner', type: 'env' },
        ],
        template: 'echo $APP_ENV',
        result: 'production',
      },
    },
    challengeStarter: `# Export APP_ENV=production (no spaces around =)
# Print its value using echo $APP_ENV
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Export `APP_ENV=production` and print it with `$APP_ENV`.',
      starterCode: `BLANK APP_ENV=production
echo $BLANK
`,
    },
    hints: [
      'Never put spaces around `=` in Bash (`export APP_ENV=production`).',
      'Use `$` when reading the variable: `echo $APP_ENV`.',
      'Outputs `production`.',
    ],
    answer: `export APP_ENV=production
echo $APP_ENV`,
    answerExplanation:
      '`export APP_ENV=production` adds the variable to the environment, and `echo $APP_ENV` prints `production`.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `export`', type: 'command_includes', target: 'export' },
        { label: 'Prints `production`', type: 'stdout_exact', target: 'production' },
      ],
    },
  },
  {
    id: 'lx-24',
    track: 'linux',
    order: 24,
    topic: 'Services (systemd)',
    title: 'Check Nginx Service Status',
    difficulty: 'Core',
    description:
      'Use `systemctl status nginx` to check whether the `nginx` web server service is active and running.',
    shortExplanation:
      'Modern Linux servers manage background daemons with `systemd`. `systemctl status <service>` shows if a service is active, failed, or stopped.',
    contextNote: 'Sandbox systemd units: `nginx` (running), `postgresql` (running), `redis` (dead).',
    visual: {
      type: 'linux-pipe',
      title: 'Inspecting Services with systemctl',
      caption: '`systemctl status nginx` reports `Active: active (running)`.',
      data: {
        stages: ['systemctl status nginx', 'systemd', 'active (running)'],
        lines: [
          { text: '● nginx.service - High Performance Web Server', match: true },
          { text: 'Active: active (running)', match: true },
        ],
      },
    },
    challengeStarter: `# Check the status of the nginx service with systemctl
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the `systemctl` action to inspect `nginx`.',
      starterCode: `systemctl BLANK nginx
`,
    },
    hints: [
      'Use `status` to inspect a service without restarting it.',
      'Pattern: `systemctl status <service>`.',
      'Run `systemctl status nginx`.',
    ],
    answer: `systemctl status nginx`,
    answerExplanation:
      '`systemctl status nginx` confirms `nginx.service` is `active (running)` safely without interrupting traffic.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `systemctl`', type: 'command_includes', target: 'systemctl' },
        { label: 'Confirms nginx is active (running)', type: 'stdout_includes', target: 'active (running)' },
      ],
    },
  },

  // ================= INTERVIEW (6) =================
  {
    id: 'lx-25',
    track: 'linux',
    order: 25,
    topic: 'Text Processing (Log Forensics)',
    title: 'Find Top Attacker IP in auth.log',
    difficulty: 'Interview',
    description:
      'The #1 Linux support interview classic: search `auth.log` for `"Failed password"`, extract the IP (last column with `awk \'{print $NF}\'`), sort, count occurrences with `uniq -c`, sort numerically descending (`sort -nr`), and show only the top 1 line (`head -n 1`).',
    shortExplanation:
      'Chaining `grep | awk | sort | uniq -c | sort -nr | head -n 1` turns any raw log file into an instant top-offender report right in the terminal.',
    contextNote: '`auth.log` has 3 failed logins from `10.0.0.5` and 1 from `10.0.0.9`.',
    visual: {
      type: 'linux-pipe',
      title: 'Classic 6-Stage Log Forensics Pipeline',
      caption: 'Filter failed logins → grab IP (`$NF`) → sort → count → rank highest → top 1.',
      data: {
        stages: ['grep Failed', "awk '{print $NF}'", 'sort | uniq -c', 'sort -nr | head -n 1'],
        lines: [
          { text: '3 10.0.0.5 (Top Offender!)', match: true },
          { text: '1 10.0.0.9', match: false },
        ],
      },
    },
    challengeStarter: `# Find the single IP with the most "Failed password" entries in auth.log
# Hint: grep -> awk '{print $NF}' -> sort -> uniq -c -> sort -nr -> head -n 1
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the `awk`, `uniq`, and `sort` stages of the forensics pipeline.',
      starterCode: `grep "Failed password" auth.log | awk '{print BLANK}' | sort | uniq BLANK | sort BLANK | head -n 1
`,
    },
    hints: [
      '`$NF` in `awk` always refers to the last column on the line (the IP address).',
      'Use `uniq -c` to count adjacent identical IPs after `sort`.',
      'Use `sort -nr` (numeric reverse) then `head -n 1` to get `3 10.0.0.5`.',
    ],
    answer: `grep "Failed password" auth.log | awk '{print $NF}' | sort | uniq -c | sort -nr | head -n 1`,
    answerExplanation:
      'This exact pipeline pattern is a staple of Linux SRE/support interviews and immediately pinpoints `3 10.0.0.5`.',
    relatedCheatsheetIds: ['lx-cs-grep', 'lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `awk`', type: 'command_includes', target: 'awk' },
        { label: 'Uses `uniq`', type: 'command_includes', target: 'uniq' },
        { label: 'Outputs `3 10.0.0.5`', type: 'stdout_exact', target: '3 10.0.0.5' },
      ],
    },
  },
  {
    id: 'lx-26',
    track: 'linux',
    order: 26,
    topic: 'Text Processing (Log Summary)',
    title: 'Count Events by Log Severity',
    difficulty: 'Interview',
    description:
      'Extract column 3 (the severity level: `INFO`, `WARN`, `ERROR`) from `server.log` using `awk \'{print $3}\'`, then pipe into `sort | uniq -c` to summarize how many events occurred at each level.',
    shortExplanation:
      'Before reading hundreds of log lines, summarize severity counts with `awk \'{print $3}\' | sort | uniq -c` to spot error spikes immediately.',
    contextNote: '`server.log` has 3 ERROR, 3 INFO, and 1 WARN line.',
    visual: {
      type: 'linux-pipe',
      title: 'Tallying Severity Levels',
      caption: 'Column 3 holds `INFO`/`WARN`/`ERROR`; `sort | uniq -c` counts each.',
      data: {
        stages: ["awk '{print $3}' server.log", 'sort', 'uniq -c'],
        lines: [
          { text: '3 ERROR', match: true },
          { text: '3 INFO', match: true },
          { text: '1 WARN', match: true },
        ],
      },
    },
    challengeStarter: `# Extract column 3 ($3) from server.log using awk
# Pipe into sort and uniq -c to count each log level
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Extract column `$3` and pipe through `sort | uniq -c`.',
      starterCode: `awk '{print BLANK}' server.log | BLANK | uniq -c
`,
    },
    hints: [
      'Column 1 is date, column 2 is time, column 3 (`$3`) is severity.',
      'Always `sort` before `uniq -c`.',
      'Run `awk \'{print $3}\' server.log | sort | uniq -c`.',
    ],
    answer: `awk '{print $3}' server.log | sort | uniq -c`,
    answerExplanation:
      'Extracting `$3`, sorting, and counting gives an instant breakdown: `3 ERROR`, `3 INFO`, `1 WARN`.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `awk`', type: 'command_includes', target: 'awk' },
        { label: 'Shows 3 ERROR', type: 'stdout_includes', target: '3 ERROR' },
        { label: 'Shows 1 WARN', type: 'stdout_includes', target: '1 WARN' },
      ],
    },
  },
  {
    id: 'lx-27',
    track: 'linux',
    order: 27,
    topic: 'Networking & Services (ss)',
    title: 'Find Which Process Owns Port 443',
    difficulty: 'Interview',
    description:
      'Run `ss -tulnp` to list listening sockets and pipe it into `grep :443` to verify which service owns HTTPS port 443.',
    shortExplanation:
      '`ss -tulnp` (the modern replacement for `netstat -tulnp`) lists listening TCP/UDP ports with process names and PIDs — critical when diagnosing port conflicts.',
    contextNote: 'Sandbox listening ports: 22 (sshd), 80 (nginx), 443 (nginx), 5432 (postgres).',
    visual: {
      type: 'linux-pipe',
      title: 'Inspecting Listening Ports with ss',
      caption: 'Filtering `ss -tulnp` for `:443` reveals `nginx` (PID 890).',
      data: {
        stages: ['ss -tulnp', '|', 'grep :443'],
        lines: [
          { text: 'tcp LISTEN 0.0.0.0:22 (sshd)', match: false },
          { text: 'tcp LISTEN 0.0.0.0:443 (nginx, pid=890)', match: true },
          { text: 'tcp LISTEN 127.0.0.1:5432 (postgres)', match: false },
        ],
      },
    },
    challengeStarter: `# List listening sockets with ss -tulnp and filter for :443
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Pipe `ss -tulnp` into `grep` for `:443`.',
      starterCode: `ss -tulnp | BLANK :443
`,
    },
    hints: [
      'Use `ss -tulnp` to inspect listening ports and owning processes.',
      'Pipe into `grep :443` (or `grep 443`).',
      'Confirms `nginx` is listening on port 443.',
    ],
    answer: `ss -tulnp | grep :443`,
    answerExplanation:
      '`ss -tulnp | grep :443` pinpoints `nginx` (PID `890`) listening on `0.0.0.0:443`.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `ss`', type: 'command_includes', target: 'ss' },
        { label: 'Finds port 443 owned by nginx', type: 'stdout_includes', target: 'nginx' },
        { label: 'Shows :443', type: 'stdout_includes', target: ':443' },
      ],
    },
  },
  {
    id: 'lx-28',
    track: 'linux',
    order: 28,
    topic: 'Disk Triage (df + grep)',
    title: 'Inspect Disk Space on Root Mount',
    difficulty: 'Interview',
    description:
      'Run `df -h` and pipe into `grep /dev/sda1` (or `awk \'{print $5, $6}\'`) to check disk usage on `/dev/sda1` (`88%` full on `/`).',
    shortExplanation:
      'When an app suddenly stops writing logs or sessions, `df -h` ("disk free, human-readable") is the very first command a support engineer runs.',
    contextNote: '`/dev/sda1` is at `88%` on `/` with only `6.0G` available.',
    visual: {
      type: 'linux-pipe',
      title: 'Checking Human-Readable Disk Usage',
      caption: '`df -h` flags `/dev/sda1` at 88% full.',
      data: {
        stages: ['df -h', '|', 'grep /dev/sda1'],
        lines: [
          { text: '/dev/sda1  50G  44G  6.0G  88%  /', match: true },
          { text: '/dev/sdb1 100G  32G   68G  32%  /var/log', match: false },
        ],
      },
    },
    challengeStarter: `# Check human-readable disk space with df -h and filter for /dev/sda1
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Run `df -h` and filter for `/dev/sda1`.',
      starterCode: `BLANK -h | grep /dev/sda1
`,
    },
    hints: [
      'Use `df -h` for human-readable GB/MB sizes.',
      'Pipe into `grep /dev/sda1` to isolate the root drive.',
      'Shows `88%` used on `/`.',
    ],
    answer: `df -h | grep /dev/sda1`,
    answerExplanation:
      '`df -h | grep /dev/sda1` quickly confirms the root partition is 88% full with 6.0G left.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `df`', type: 'command_includes', target: 'df' },
        { label: 'Shows 88% usage on /dev/sda1', type: 'stdout_includes', target: '88%' },
      ],
    },
  },
  {
    id: 'lx-29',
    track: 'linux',
    order: 29,
    topic: 'Text Processing (CSV Pipeline)',
    title: 'Extract & Sort Engineering Staff',
    difficulty: 'Interview',
    description:
      'Filter `users.csv` for `"engineering"` rows, pull just the usernames (column 1 with `cut -d, -f1`), and sort them alphabetically (`maya`, `noah`).',
    shortExplanation:
      'Combining `grep`, `cut`, and `sort` lets you query small CSV exports directly from the Linux terminal without opening Excel or Python.',
    contextNote: '`users.csv` has `maya,engineering` and `noah,engineering`.',
    visual: {
      type: 'linux-pipe',
      title: 'Querying CSV in the Terminal',
      caption: 'Filter department → slice username column → sort alphabetically.',
      data: {
        stages: ['grep engineering users.csv', 'cut -d, -f1', 'sort'],
        lines: [
          { text: 'maya', match: true },
          { text: 'noah', match: true },
        ],
      },
    },
    challengeStarter: `# Filter users.csv for engineering
# Extract column 1 with cut -d, -f1 and sort alphabetically
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Chain `grep`, `cut -d, -f1`, and `sort`.',
      starterCode: `grep engineering users.csv | cut -dBLANK -fBLANK | sort
`,
    },
    hints: [
      'Filter first with `grep engineering users.csv`.',
      'Use `cut -d, -f1` to grab only the username before the comma.',
      'End with `| sort` to output `maya` then `noah`.',
    ],
    answer: `grep engineering users.csv | cut -d, -f1 | sort`,
    answerExplanation:
      '`grep` filters the team, `cut -d, -f1` pulls column 1, and `sort` guarantees alphabetical output.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `grep`', type: 'command_includes', target: 'grep' },
        { label: 'Outputs maya and noah sorted', type: 'stdout_exact', target: 'maya\nnoah' },
      ],
    },
  },
  {
    id: 'lx-30',
    track: 'linux',
    order: 30,
    topic: 'Text Processing (Unique Count)',
    title: 'Count Unique Attacker IPs',
    difficulty: 'Interview',
    description:
      'Find how many **unique** IP addresses had `"Failed password"` entries in `auth.log` (should output `2`: `10.0.0.5` and `10.0.0.9`).',
    shortExplanation:
      'Counting unique values (`awk \'{print $NF}\' | sort -u | wc -l`) tells you whether an attack is coming from 1 noisy IP or a distributed botnet.',
    contextNote: '4 failed attempts came from 2 distinct IPs (`10.0.0.5` and `10.0.0.9`).',
    visual: {
      type: 'linux-pipe',
      title: 'Counting Distinct Values via Pipes',
      caption: 'Extract IPs → deduplicate (`sort -u`) → count lines (`wc -l`) → `2`.',
      data: {
        stages: ['grep Failed auth.log', "awk '{print $NF}'", 'sort -u', 'wc -l → 2'],
        lines: [
          { text: '10.0.0.5 (unique #1)', match: true },
          { text: '10.0.0.9 (unique #2)', match: true },
        ],
      },
    },
    challengeStarter: `# Count how many UNIQUE IP addresses appear in "Failed password" lines of auth.log
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Deduplicate with `sort -u` and count with `wc -l`.',
      starterCode: `grep "Failed password" auth.log | awk '{print $NF}' | sort BLANK | wc BLANK
`,
    },
    hints: [
      'Extract IPs with `awk \'{print $NF}\'`.',
      'Deduplicate using `sort -u` (or `sort | uniq`).',
      'Count unique lines with `wc -l` → `2`.',
    ],
    answer: `grep "Failed password" auth.log | awk '{print $NF}' | sort -u | wc -l`,
    answerExplanation:
      'Deduplicating before `wc -l` distinguishes 4 total failures from 2 unique source IPs.',
    relatedCheatsheetIds: ['lx-cs-grep', 'lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `sort`', type: 'command_includes', target: 'sort' },
        { label: 'Outputs exact unique IP count `2`', type: 'stdout_exact', target: '2' },
      ],
    },
  },
  {
    id: 'lx-31',
    track: 'linux',
    order: 31,
    topic: 'Error Handling',
    title: 'Capture Error Output With 2>',
    difficulty: 'Easy',
    description:
      'Run `cat missing.conf` and redirect its error message (`stderr`, stream `2`) into a file named `errors.log` using `2>`.',
    shortExplanation:
      'Regular `>` only saves normal output (stream `1`). Adding `2> errors.log` catches error messages (stream `2`) cleanly into a log file instead of printing them to the screen.',
    contextNote: '`missing.conf` does not exist — `cat` will write a "No such file or directory" error to stderr.',
    visual: {
      type: 'linux-pipe',
      title: 'Separating stderr (Stream 2) Into a File',
      caption: 'Stream 2 (`2>`) catches the error message and writes it into `errors.log`.',
      data: {
        stages: ['cat missing.conf', '2> errors.log', 'errors.log'],
        lines: [
          { text: 'cat: missing.conf: No such file or directory', match: true },
        ],
      },
    },
    challengeStarter: `# Try reading missing.conf and save the error output (stderr) into errors.log
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Redirect stream `2` into `errors.log` using `2>`.',
      starterCode: `cat missing.conf BLANK errors.log
`,
    },
    hints: [
      'Error messages travel on stream `2`, not stream `1`.',
      'Use `2>` to redirect stderr to a file.',
      'Run `cat missing.conf 2> errors.log`.',
    ],
    answer: `cat missing.conf 2> errors.log`,
    answerExplanation:
      '`2> errors.log` intercepts stderr from `cat` and saves `"cat: missing.conf: No such file or directory"` inside `errors.log`.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `2>` redirection', type: 'command_includes', target: '2>' },
        { label: 'Creates `errors.log`', type: 'file_exists', target: '/home/learner/errors.log' },
        { label: 'Saves error message in `errors.log`', type: 'file_content_includes', target: '/home/learner/errors.log', expected: 'No such file' },
      ],
    },
  },
  {
    id: 'lx-32',
    track: 'linux',
    order: 32,
    topic: 'Error Handling',
    title: 'Fallback Command With || & 2>/dev/null',
    difficulty: 'Core',
    description:
      'Try reading `missing.conf` while silencing errors with `2>/dev/null`, and chain a fallback with `||` that prints `Using defaults` when the file is missing.',
    shortExplanation:
      '`cmd1 || cmd2` runs `cmd2` ONLY if `cmd1` fails (non-zero exit code). Pairing it with `2>/dev/null` hides the noisy error message and prints your clean fallback instead.',
    contextNote: '`missing.conf` does not exist, so `cat` exits with code 1 and triggers the `||` fallback.',
    visual: {
      type: 'linux-pipe',
      title: 'Silence stderr + Run Fallback on Failure',
      caption: '`2>/dev/null` drops the error text while exit code `1` triggers `|| echo`.',
      data: {
        stages: ['cat missing.conf 2>/dev/null', 'Exit Code = 1 → ||', 'echo "Using defaults"'],
        lines: [
          { text: 'cat: missing.conf: No such file (sent to /dev/null)', match: false },
          { text: 'Using defaults', match: true },
        ],
      },
    },
    challengeStarter: `# Try reading missing.conf silently (2>/dev/null), or fall back to printing "Using defaults"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Discard stderr with `2>/dev/null` and chain the fallback with `||`.',
      starterCode: `cat missing.conf BLANK BLANK echo "Using defaults"
`,
    },
    hints: [
      'Hide stderr noise using `2>/dev/null`.',
      'Use `||` ("or if that fails") before `echo "Using defaults"`.',
      'Run `cat missing.conf 2>/dev/null || echo "Using defaults"`.',
    ],
    answer: `cat missing.conf 2>/dev/null || echo "Using defaults"`,
    answerExplanation:
      '`cat missing.conf` fails with exit code `1`, `2>/dev/null` hides the raw error, and `||` immediately runs `echo "Using defaults"`.',
    relatedCheatsheetIds: ['lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Silences stderr with `2>/dev/null`', type: 'command_includes', target: '2>/dev/null' },
        { label: 'Uses `||` fallback operator', type: 'command_includes', target: '||' },
        { label: 'Prints `Using defaults`', type: 'stdout_exact', target: 'Using defaults' },
      ],
    },
  },
  {
    id: 'lx-33',
    track: 'linux',
    order: 33,
    topic: 'Error Handling',
    title: 'Exit-Code Branching (grep -q && ||)',
    difficulty: 'Interview',
    description:
      'Use `grep -q` to quietly check whether `server.log` contains `"CRITICAL"`. Chain `&& echo "Critical alert"` and `|| echo "No critical errors"` so it prints the right status cleanly.',
    shortExplanation:
      '`grep -q` prints nothing — it only sets the exit code (`0` if found, `1` if not found). That makes `grep -q ... && ... || ...` the cleanest health-check pattern in Bash scripts.',
    contextNote: '`server.log` has INFO, WARN, and ERROR lines, but NO `"CRITICAL"` lines.',
    visual: {
      type: 'linux-pipe',
      title: 'Quiet Exit-Code Check Pattern',
      caption: '`grep -q` returns exit code `1` (not found), skipping `&&` and running `||`.',
      data: {
        stages: ['grep -q "CRITICAL" server.log', 'exit 1 (no match)', '|| echo "No critical errors"'],
        lines: [
          { text: 'Critical alert (skipped because && needs exit 0)', match: false },
          { text: 'No critical errors', match: true },
        ],
      },
    },
    challengeStarter: `# Quietly check server.log for "CRITICAL" using grep -q
# Print "Critical alert" if found (&&), or "No critical errors" if not found (||)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `grep -q` with `&&` for match and `||` for no match.',
      starterCode: `grep BLANK "CRITICAL" server.log BLANK echo "Critical alert" BLANK echo "No critical errors"
`,
    },
    hints: [
      '`-q` makes `grep` quiet so only the exit code is checked.',
      '`&&` runs on exit code `0` (match); `||` runs on non-zero (no match).',
      'Run `grep -q "CRITICAL" server.log && echo "Critical alert" || echo "No critical errors"`.',
    ],
    answer: `grep -q "CRITICAL" server.log && echo "Critical alert" || echo "No critical errors"`,
    answerExplanation:
      '`grep -q "CRITICAL" server.log` finds no match and exits with `1`, skipping `&&` and executing `|| echo "No critical errors"`.',
    relatedCheatsheetIds: ['lx-cs-grep', 'lx-cs-pipe'],
    validation: {
      linuxChecks: [
        { label: 'Uses `grep -q`', type: 'command_includes', target: '-q' },
        { label: 'Uses `||` fallback', type: 'command_includes', target: '||' },
        { label: 'Outputs `No critical errors`', type: 'stdout_exact', target: 'No critical errors' },
      ],
    },
  },
  {
    id: 'lx-34',
    track: 'linux',
    order: 34,
    topic: 'Services (systemd)',
    title: 'Start & Enable Redis on Boot',
    difficulty: 'Easy',
    description:
      '`redis` is currently stopped (`inactive`) and `disabled`. Start it now AND enable it so it starts automatically after a reboot (e.g. `systemctl enable --now redis` or `systemctl start` + `systemctl enable`).',
    shortExplanation:
      '`systemctl start` only starts a service right now; `systemctl enable` only schedules it for the next boot. Combining them with `systemctl enable --now <service>` does both in one command.',
    contextNote: 'Sandbox initial state: `redis.service` is `inactive (dead)` and `disabled`.',
    visual: {
      type: 'linux-pipe',
      title: 'Start Now + Enable on Boot',
      caption: '`enable --now` turns on both runtime state (`active`) and boot symlink (`enabled`).',
      data: {
        stages: ['redis (dead, disabled)', 'systemctl enable --now redis', 'active (running) + enabled'],
        lines: [
          { text: 'Loaded: loaded (/etc/systemd/system/redis.service; enabled)', match: true },
          { text: 'Active: active (running)', match: true },
        ],
      },
    },
    challengeStarter: `# Start redis now AND enable it to start automatically on boot
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `systemctl enable --now redis` (or `start` + `enable`).',
      starterCode: `systemctl BLANK --now redis
`,
    },
    hints: [
      'Use `enable` to persist across reboots and `--now` to also start it right away.',
      'Alternatively run two commands: `systemctl start redis && systemctl enable redis`.',
      'Run `systemctl enable --now redis`.',
    ],
    answer: `systemctl enable --now redis`,
    answerExplanation:
      '`systemctl enable --now redis` creates the boot symlink and starts `redis.service` immediately so it is both `active (running)` and `enabled`.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `systemctl`', type: 'command_includes', target: 'systemctl' },
        { label: '`redis.service` is active (running) and enabled', type: 'service_state', target: 'redis', expected: 'active,enabled' },
      ],
    },
  },
  {
    id: 'lx-35',
    track: 'linux',
    order: 35,
    topic: 'Services (systemd)',
    title: 'Zero-Downtime Config Reload (nginx)',
    difficulty: 'Easy',
    description:
      'You updated an SSL certificate in Nginx\'s config. Apply the new config to `nginx` **without dropping active user connections** using `systemctl reload`.',
    shortExplanation:
      '`systemctl restart` kills and recreates the process (briefly dropping traffic). `systemctl reload` tells the service to re-read its config gracefully with zero downtime.',
    contextNote: '`nginx.service` is currently `active (running)`.',
    visual: {
      type: 'linux-pipe',
      title: 'reload vs. restart on Live Web Servers',
      caption: '`reload` refreshes configuration in place without dropping open connections.',
      data: {
        stages: ['Updated nginx.conf', 'systemctl reload nginx', 'Config Applied (0 Downtime)'],
        lines: [
          { text: 'nginx.service stays active (running) with zero dropped requests', match: true },
        ],
      },
    },
    challengeStarter: `# Reload nginx configuration gracefully without restarting the daemon
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the graceful `systemctl` action for `nginx`.',
      starterCode: `systemctl BLANK nginx
`,
    },
    hints: [
      'Avoid `restart` when you only want to re-read config files.',
      'Use `reload` instead of `restart`.',
      'Run `systemctl reload nginx`.',
    ],
    answer: `systemctl reload nginx`,
    answerExplanation:
      '`systemctl reload nginx` signals Nginx to re-read its configuration files gracefully while keeping active client connections alive.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `reload` (not restart)', type: 'command_includes', target: 'reload' },
        { label: '`nginx.service` stays active and reloaded', type: 'service_state', target: 'nginx', expected: 'active,reloaded' },
      ],
    },
  },
  {
    id: 'lx-36',
    track: 'linux',
    order: 36,
    topic: 'Services (systemd)',
    title: 'Find All Failed Services (--failed)',
    difficulty: 'Core',
    description:
      'An alert fired on the production host. List all failed `systemd` services using `systemctl --failed` (or `systemctl list-units --type=service --state=failed`) to identify which unit crashed.',
    shortExplanation:
      '`systemctl --failed` immediately surfaces every broken service on a Linux host without making you guess service names one by one.',
    contextNote: 'One of the 4 sandbox units (`nginx`, `postgresql`, `redis`, `worker`) is currently in a `failed` state.',
    visual: {
      type: 'linux-pipe',
      title: 'Spotting Crashed Services Fast',
      caption: '`systemctl --failed` filters the unit table down to broken services only.',
      data: {
        stages: ['All systemd units', 'systemctl --failed', 'worker.service (failed)'],
        lines: [
          { text: 'nginx.service       loaded active   running', match: false },
          { text: 'postgresql.service  loaded active   running', match: false },
          { text: 'worker.service      loaded failed   failed  Background Job Worker', match: true },
        ],
      },
    },
    challengeStarter: `# List all failed systemd services on this server
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Pass the `--failed` flag to `systemctl`.',
      starterCode: `systemctl BLANK
`,
    },
    hints: [
      'Short form: `systemctl --failed`.',
      'Long form: `systemctl list-units --type=service --state=failed`.',
      'Run `systemctl --failed` to spot `worker.service`.',
    ],
    answer: `systemctl --failed`,
    answerExplanation:
      '`systemctl --failed` immediately isolates `worker.service` as the failed unit so you can inspect its logs next.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `systemctl`', type: 'command_includes', target: 'systemctl' },
        { label: 'Identifies failed `worker.service`', type: 'stdout_includes', target: 'worker.service' },
        { label: 'Shows `failed` state', type: 'stdout_includes', target: 'failed' },
      ],
    },
  },
  {
    id: 'lx-37',
    track: 'linux',
    order: 37,
    topic: 'Services (systemd)',
    title: 'Diagnose a Crashed Service (journalctl -u)',
    difficulty: 'Core',
    description:
      '`worker.service` is in a failed state. Read its `systemd` journal logs using `journalctl -u worker` (you can also add `-p err` or `-n 20`) to uncover why it crashed.',
    shortExplanation:
      '`journalctl -u <service>` reads the structured logs captured by `systemd` for that exact unit — including startup errors, exit codes, and stack traces.',
    contextNote: 'Use `journalctl -u worker` to see the exact `ERROR:` line explaining why `worker.service` exited.',
    visual: {
      type: 'linux-pipe',
      title: 'Reading Service Logs With journalctl',
      caption: '`-u worker` filters the system journal strictly to `worker.service`.',
      data: {
        stages: ['systemd journal', 'journalctl -u worker', 'ERROR: Cannot connect to redis'],
        lines: [
          { text: 'worker[2210]: Starting Background Job Worker...', match: false },
          { text: 'worker[2210]: ERROR: Cannot connect to redis://127.0.0.1:6379', match: true },
          { text: 'systemd[1]: Failed to start Background Job Worker.', match: true },
        ],
      },
    },
    challengeStarter: `# Inspect journalctl logs for the failed worker service
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `journalctl` with `-u` followed by the service name.',
      starterCode: `journalctl BLANK worker
`,
    },
    hints: [
      'Filter journal logs to a single unit using `-u <service>`.',
      'Optional flags: `-p err` (errors only), `-n 20` (last 20 lines), `--no-pager`.',
      'Run `journalctl -u worker`.',
    ],
    answer: `journalctl -u worker`,
    answerExplanation:
      '`journalctl -u worker` immediately reveals `ERROR: Cannot connect to redis://127.0.0.1:6379`, showing that `redis` must be started before `worker` can recover.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Uses `journalctl`', type: 'command_includes', target: 'journalctl' },
        { label: 'Uncovers the Redis connection error', type: 'stdout_includes', target: 'Cannot connect to redis://127.0.0.1:6379' },
      ],
    },
  },
  {
    id: 'lx-38',
    track: 'linux',
    order: 38,
    topic: 'Services (systemd)',
    title: 'Full Outage Recovery (daemon-reload + Dependency)',
    difficulty: 'Interview',
    description:
      'You just edited `/etc/systemd/system/worker.service`, and `worker` previously failed because `redis` was stopped. Recover the stack cleanly in 3 steps: reload systemd unit files (`systemctl daemon-reload`), start `redis`, and restart `worker` — then confirm `worker` is active.',
    shortExplanation:
      'After editing any `.service` file, `systemd` ignores changes until you run `systemctl daemon-reload`. And if service A depends on service B (`redis`), start the dependency first before restarting A.',
    contextNote: 'Try restarting `worker` before starting `redis` — the sandbox enforces the real dependency failure!',
    visual: {
      type: 'linux-pipe',
      title: '3-Step systemd Recovery Runbook',
      caption: 'Reload unit definitions → start dependency (`redis`) → restart `worker`.',
      data: {
        stages: ['systemctl daemon-reload', 'systemctl start redis', 'systemctl restart worker'],
        lines: [
          { text: 'redis.service  → active (running)', match: true },
          { text: 'worker.service → active (running)', match: true },
        ],
      },
    },
    challengeStarter: `# 1. Reload unit files (systemctl daemon-reload)
# 2. Start redis
# 3. Restart worker
# 4. Check worker status (systemctl is-active worker or systemctl status worker)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Chain `daemon-reload`, starting `redis`, restarting `worker`, and checking `is-active`.',
      starterCode: `systemctl BLANK
systemctl start BLANK
systemctl restart worker
systemctl is-active worker
`,
    },
    hints: [
      'Pick up `.service` file changes with `systemctl daemon-reload`.',
      'Start the dependency first: `systemctl start redis` (or `enable --now redis`).',
      'Then run `systemctl restart worker` and verify with `systemctl is-active worker`.',
    ],
    answer: `systemctl daemon-reload
systemctl start redis
systemctl restart worker
systemctl is-active worker`,
    answerExplanation:
      '`daemon-reload` refreshes the edited unit file, starting `redis` satisfies the dependency, and `systemctl restart worker` brings the worker cleanly back to `active`.',
    relatedCheatsheetIds: ['lx-cs-sysadmin'],
    validation: {
      linuxChecks: [
        { label: 'Ran `systemctl daemon-reload`', type: 'service_state', target: 'daemon-reload' },
        { label: '`redis.service` is active (running)', type: 'service_state', target: 'redis', expected: 'active' },
        { label: '`worker.service` recovered to active (running)', type: 'service_state', target: 'worker', expected: 'active' },
        { label: 'Verified active output', type: 'stdout_includes', target: 'active' },
      ],
    },
  },
];
