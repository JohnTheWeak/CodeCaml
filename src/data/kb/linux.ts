import type { KnowledgeArticle } from '../knowledgeBase';

export const LINUX_ARTICLES: KnowledgeArticle[] = [
  // ===================== 1. NAVIGATION =====================
  {
    id: 'kb-lx-navigation',
    track: 'linux',
    topicGroupId: 'files-nav',
    title: 'Navigation & Paths',
    subtitle: 'Find where you are, move between folders, and read what is inside them.',
    readMinutes: 4,
    mentalModel:
      'Picture the Linux filesystem as one giant upside-down tree. The root `/` is the trunk at the very top, every folder is a branch, and your terminal is always standing on one branch at a time.',
    sections: [
      {
        heading: '1. Check Where You Are with `pwd`',
        body: 'In a terminal, there is no visual folder window to remind you where you are. Run **`pwd`** (short for **print working directory**) anytime you feel lost. It prints your exact folder path starting from the root `/`.',
        code: `# Print your current folder
pwd
# Output: /home/learner`,
        note: 'Run `pwd` before editing or deleting anything on a real server. One second of checking prevents costly mistakes.',
      },
      {
        heading: '2. Move Around with `cd`',
        body: 'Use **`cd`** (short for **change directory**) to step into another folder. You can use handy shortcuts: **`~`** is your home folder, **`..`** moves up one level to the parent folder, and **`-`** jumps right back to the previous folder you were in.',
        code: `# Move into the logs subfolder
cd logs

# Go up one folder (back to /home/learner)
cd ..

# Jump straight back to the folder you just left
cd -

# Return to your home folder from anywhere
cd ~`,
      },
      {
        heading: '3. Absolute vs. Relative Paths',
        body: 'An **absolute path** starts with `/` and gives the full address from the top of the tree (like `/var/log/nginx`). It works no matter which folder you are currently in. A **relative path** does not start with `/` — it starts from your current folder (like `logs/app.log` or `./scripts/backup.sh`).',
        code: `# Absolute path — works from anywhere on the server
cd /var/log/nginx

# Relative path — looks for "logs" inside your current folder
cd logs

# "." means current folder; ".." means parent folder
ls ./scripts
ls ../backups`,
      },
      {
        heading: '4. Inspect Folders with `ls -la`',
        body: 'Plain `ls` lists normal files, but it hides **dotfiles** — files whose names start with a dot like `.env` or `.bashrc`. Add **`-a`** (all) to reveal hidden files, **`-l`** (long format) to show permissions, owner, and size, and **`-h`** (human-readable) to show sizes in KB/MB instead of raw bytes.',
        code: `# Show all files (including hidden dotfiles) with full details
ls -la

# Same view, with human-readable sizes (e.g., 4.2K, 12M)
ls -lah /var/log`,
        note: 'On Linux servers, secret configs like `.env` and SSH keys in `.ssh/` are dotfiles. Always use `ls -la` when troubleshooting.',
      },
    ],
    visual: {
      type: 'linux-tree',
      title: 'Visible vs. Hidden Files in `/home/learner`',
      caption: 'Toggle `-a` to see how hidden dotfiles like `.env` and `.bashrc` appear in your folder.',
      data: {
        mode: 'hidden',
        root: '/home/learner',
        items: [
          { name: '.env', type: 'file', hidden: true },
          { name: '.bashrc', type: 'file', hidden: true },
          { name: 'notes.txt', type: 'file', hidden: false },
          { name: 'server.log', type: 'file', hidden: false },
          { name: 'scripts/', type: 'dir', hidden: false },
          { name: 'logs/', type: 'dir', hidden: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Typing `cd var/log` instead of `cd /var/log`',
        why: 'Without the leading `/`, Linux looks for a `var/log` folder inside your current folder and fails with `No such file or directory`.',
        fix: 'Start system paths with a leading slash: `cd /var/log`.',
      },
      {
        mistake: 'Forgetting Linux is case-sensitive (`cd Logs` when the folder is `logs`)',
        why: 'Unlike Windows or macOS by default, Linux treats `Logs`, `logs`, and `LOGS` as three completely different names.',
        fix: 'Match exact capitalization, or press **Tab** after typing a couple letters to let Bash autocomplete the exact name.',
      },
      {
        mistake: 'Running `ls` and assuming a folder is empty when `.env` is inside',
        why: 'Plain `ls` hides every file or folder whose name starts with a dot `.`.',
        fix: 'Use `ls -la` whenever you inspect a project or config folder.',
      },
    ],
    interviewTips: [
      'Interviewers often ask: "What is the difference between `/var/log` and `var/log`?" Answer crisply: "`/var/log` is an absolute path from the root directory; `var/log` is a relative path starting from my current working directory."',
      'Know the key Linux system folders by heart: `/etc` holds config files, `/var/log` holds system and app logs, `/home` holds user folders, and `/tmp` holds temporary files.',
      'Mention `cd -` (jump to previous folder) and Tab completion — interviewers like seeing practical terminal habits.',
    ],
    styleGuide: {
      title: 'Clean, Predictable Navigation in Scripts',
      messyCode: `cd ..
cd ..
cd var
cd log
ls`,
      cleanCode: `# Jump directly using an absolute path and inspect details
cd /var/log
ls -lah`,
      whyBetter:
        'Chaining relative `cd ..` steps breaks the moment someone runs your script from a different folder. An absolute path works from anywhere, and `ls -lah` shows hidden files and readable sizes right away.',
      rules: [
        'Use absolute paths (`/var/log/nginx`) inside scripts so they work no matter where they are launched.',
        'Prefer `ls -la` or `ls -lah` when inspecting server folders so hidden dotfiles never surprise you.',
        'Use `cd -` to bounce between two directories instead of retyping long paths.',
        'Quote folder paths that contain spaces (`cd "/home/learner/my logs"`).',
      ],
    },
    practiceQuestionIds: ['lx-7', 'lx-1'],
  },

  // ===================== 2. FILES & FOLDERS =====================
  {
    id: 'kb-lx-files-folders',
    track: 'linux',
    topicGroupId: 'files-nav',
    title: 'Files & Folders',
    subtitle: 'Create, copy, move, rename, and safely delete files and directories.',
    readMinutes: 4,
    mentalModel:
      'Think of your terminal like a filing cabinet with no Recycle Bin. Creating (`mkdir`, `touch`), copying (`cp`), and moving (`mv`) are instant, and deleting (`rm`) shreds the paper immediately — so always check what you are holding before you shred.',
    sections: [
      {
        heading: '1. Create Folders and Empty Files (`mkdir -p`, `touch`)',
        body: '**`mkdir`** creates a new folder. Add **`-p`** (parents) to create nested folders in one go without failing if a parent folder already exists. **`touch`** creates an empty file if it does not exist, or updates its last-modified timestamp if it does.',
        code: `# Create nested folders safely in one command
mkdir -p backups/2026/nginx

# Create an empty log or placeholder file
touch backups/2026/nginx/audit.log`,
        note: 'Using `mkdir -p` in scripts is a great habit — it will not crash with "File exists" if you run the script twice.',
      },
      {
        heading: '2. Copy Files and Folders (`cp`, `cp -r`)',
        body: 'The pattern is always **`cp source destination`**. Always make a quick backup copy of a config file before editing it on a live server. To copy a whole folder and everything inside it, add **`-r`** (recursive).',
        code: `# Make a quick backup before editing a config
cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.bak

# Copy an entire folder recursively
cp -r logs/ logs_copy/`,
      },
      {
        heading: '3. Move or Rename with `mv`',
        body: 'Linux uses the exact same command, **`mv source destination`**, for both moving and renaming. If the destination is an existing folder, the file moves inside it. If the destination is a new name in the same folder, the file is renamed.',
        code: `# Move notes.txt into the archive folder
mkdir -p archive
mv notes.txt archive/

# Rename a file in place
mv server.log server.log.old`,
        note: 'Add a trailing slash (`archive/`) when moving into a folder. If `archive` does not exist yet, Linux tells you instead of accidentally renaming `notes.txt` to a file named `archive`.',
      },
      {
        heading: '4. Delete Safely (`rm`, `rm -r`)',
        body: '**`rm`** removes files permanently — there is **no Trash or Undo**. To delete a folder and all files inside it, you need **`rm -r`** (recursive). Never combine `rm -rf` with unverified wildcards or variables.',
        code: `# Remove a single temp file
rm temp.tmp

# Ask for confirmation before deleting each file (-i = interactive)
rm -i old_report.csv

# Preview first with ls, then delete a whole folder
ls old_cache/
rm -r old_cache/`,
      },
    ],
    visual: {
      type: 'linux-tree',
      title: 'Folder Creation & File Move',
      caption: 'Toggle to see how `mv notes.txt archive/` relocates the file without leaving a duplicate behind.',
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
    gotchas: [
      {
        mistake: 'Running `cp logs/ logs_backup/` without `-r`',
        why: '`cp` only copies single files by default and refuses folders with `omitting directory`.',
        fix: 'Add `-r` (or `-a` to preserve permissions and timestamps): `cp -r logs/ logs_backup/`.',
      },
      {
        mistake: 'Running `rm -rf $TEMP_DIR/*` when `$TEMP_DIR` is empty',
        why: 'If `$TEMP_DIR` is unset, Bash expands that to `rm -rf /*` — attempting to wipe the entire server!',
        fix: 'Always preview with `ls` first, quote variables, and guard against empty values: `rm -rf "\${TEMP_DIR:?}/"*`.',
      },
      {
        mistake: 'Accidentally overwriting an existing file with `mv` or `cp`',
        why: 'By default, `mv` and `cp` silently replace an existing destination file with the same name.',
        fix: 'Use `-i` (interactive prompt) or `-n` (no clobber / do not overwrite) when unsure: `cp -i a.conf b.conf`.',
      },
    ],
    interviewTips: [
      'When asked how you edit a production config file safely, say: "First I copy it to a `.bak` backup with `cp -p` (preserving permissions), make my change, test the config, and reload the service."',
      'Know the difference between `cp` and `mv`: `cp` duplicates the data onto new disk space, while `mv` inside the same drive simply updates the directory pointer — so `mv` is nearly instant even on huge files.',
      'Interviewers love hearing safety habits around `rm`: preview targets with `ls` or `find` first, and avoid blind `rm -rf`.',
    ],
    styleGuide: {
      title: 'Safe, Defensive File Operations',
      messyCode: `mkdir backups
mkdir backups/daily
cp server.log backups/daily
rm -rf $OLD_LOGS/*`,
      cleanCode: `mkdir -p backups/daily
cp -p server.log backups/daily/
ls -la "\${OLD_LOGS:?}"
rm -rf "\${OLD_LOGS:?}/"*.tmp`,
      whyBetter:
        '`mkdir -p` creates nested folders without failing if they exist, `cp -p` preserves timestamps and permissions, the trailing `/` protects against typos, and `\${OLD_LOGS:?}` aborts immediately if the variable is empty.',
      rules: [
        'Use `mkdir -p` instead of chained `mkdir` calls.',
        'Add a trailing `/` when copying or moving into a directory (`mv file.txt archive/`).',
        'Run `ls` on your wildcard pattern before running `rm` on it.',
        'Always quote paths and use `\${VAR:?}` before any `rm` command in a script.',
      ],
    },
    practiceQuestionIds: ['lx-4', 'lx-9'],
  },

  // ===================== 3. VIEWING FILES =====================
  {
    id: 'kb-lx-viewing-files',
    track: 'linux',
    topicGroupId: 'text-processing',
    title: 'Viewing Files',
    subtitle: 'Read small files, peek at the top or bottom of huge logs, and watch live traffic.',
    readMinutes: 4,
    mentalModel:
      'A 5-gigabyte log file is like a massive phone book. You do not dump the whole book onto your desk (`cat`) just to read the latest entry — you flip to the front (`head`), jump to the back (`tail`), or browse page by page (`less`).',
    sections: [
      {
        heading: '1. Print Short Files with `cat`',
        body: '**`cat`** (short for **concatenate**) dumps the entire contents of one or more files straight to your screen. It is great for short config files, notes, or CSVs under a hundred lines — but avoid using `cat` on massive production logs.',
        code: `# Read a short file completely
cat notes.txt

# Print with line numbers (-n)
cat -n /etc/hosts`,
      },
      {
        heading: '2. Peek at the Top with `head`',
        body: '**`head`** prints only the first lines of a file (default is `10`) and stops right away. Pass **`-n`** to pick an exact line count. This is ideal for checking CSV headers or seeing how a log file is formatted.',
        code: `# Show the first 10 lines (default)
head server.log

# Show only the first 2 lines
head -n 2 server.log

# Check the column headers of a huge CSV
head -n 1 users.csv`,
      },
      {
        heading: '3. Check Recent Events & Watch Live (`tail`, `tail -f`)',
        body: 'In server logs, the newest events sit at the very bottom. **`tail -n 20`** shows the last 20 lines so you see what just happened. Adding **`-f`** (**follow**) keeps the terminal open and prints new lines in real time as the app writes them.',
        code: `# View the last 2 lines of server.log
tail -n 2 server.log

# View the last 50 lines
tail -n 50 /var/log/nginx/error.log

# Watch new log lines arrive live (press Ctrl+C to stop)
tail -f /var/log/nginx/access.log`,
        note: 'Use `tail -F` (capital F) on busy servers — it keeps following even when log rotation renames and recreates the log file.',
      },
      {
        heading: '4. Browse Huge Files Safely with `less`',
        body: '**`less`** opens a file one screen at a time without loading the whole file into memory. You can scroll freely, search forward with **`/`**, jump to the bottom with **`G`**, jump to the top with **`g`**, and quit with **`q`**.',
        code: `# Open a big log file without freezing your terminal
less /var/log/syslog

# Inside less:
#   /ERROR   -> search forward for "ERROR"
#   n / N    -> next / previous match
#   G        -> jump to the end of the file
#   q        -> quit back to the shell`,
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Reading the Latest Log Lines with `tail -n 2`',
      caption: 'Click the stages to see how `tail -n 2` skips older entries and returns only the bottom 2 lines.',
      data: {
        stages: ['server.log', 'tail -n 2', 'Newest 2 Lines'],
        lines: [
          { text: '1: INFO Server started on port 8080', match: false },
          { text: '2: ERROR Database connection timed out', match: false },
          { text: '3: WARN High memory usage detected', match: false },
          { text: '4: ERROR Cache server unreachable', match: true },
          { text: '5: INFO Health check passed', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Running `cat` on a 2 GB log file over SSH',
        why: 'Your terminal floods with millions of lines, freezes your SSH window, and scrolls past the errors you wanted to see.',
        fix: 'Use `tail -n 50 app.log` for recent entries, `head -n 20 app.log` for the top, or `less app.log` to browse safely.',
      },
      {
        mistake: 'Getting stuck inside `less` and closing the whole terminal',
        why: '`less` takes over the terminal screen until you tell it to exit.',
        fix: 'Press **`q`** (quit) to return cleanly to your prompt. (If you are in `tail -f`, press **`Ctrl+C`**.)',
      },
      {
        mistake: 'Using `cat file | head -n 5` instead of `head -n 5 file`',
        why: 'Every extra command in a pipe spawns an extra process; `head` and `tail` read files directly.',
        fix: 'Pass the filename straight to the tool: `head -n 5 server.log`.',
      },
    ],
    interviewTips: [
      'A classic support question: "How do you inspect a 10 GB log file on a production box without running out of memory?" Answer: "Use `less` (which reads page by page), `tail -n` for recent lines, or `grep` — never `cat` or a heavy text editor."',
      'Mention `tail -f` when asked how you verify a fix while reproducing a bug: "I open a second terminal running `tail -f /var/log/app.log` and trigger the request to watch the exact error appear live."',
      'Bonus point: explain `tail -F` vs `tail -f` — `-F` handles log rotation automatically.',
    ],
    styleGuide: {
      title: 'Choosing the Right File Viewer',
      messyCode: `# Flooding the terminal just to see the last few lines
cat server.log
cat users.csv | head -n 5`,
      cleanCode: `# Read only the slice you actually need
tail -n 20 server.log
head -n 5 users.csv`,
      whyBetter:
        'Passing the filename directly to `tail` and `head` is faster, cleaner, and keeps your terminal scrollback readable during an outage.',
      rules: [
        'Use `cat` only for small files (under ~100 lines) or joining files together.',
        'Use `head -n N` to inspect headers and file structure.',
        'Use `tail -n N` for recent events and `tail -f` to watch live logs.',
        'Use `less` to scroll and search through large files safely.',
      ],
    },
    practiceQuestionIds: ['lx-8', 'lx-13'],
  },

  // ===================== 4. SEARCHING TEXT WITH GREP =====================
  {
    id: 'kb-lx-grep',
    track: 'linux',
    topicGroupId: 'text-processing',
    title: 'Searching Text with grep',
    subtitle: 'Find matching lines across one file or an entire folder in milliseconds.',
    readMinutes: 5,
    mentalModel:
      'Think of `grep` as a highlighter that scans a document line by line and rips out only the lines you care about — leaving all the noise behind.',
    sections: [
      {
        heading: '1. Basic Syntax: Pattern First, File Second',
        body: 'The basic shape is always **`grep "pattern" filename`**. Put quotes around the search word so spaces or special characters do not confuse Bash. By default, `grep` is **case-sensitive**, so `"error"` will not match `"ERROR"`.',
        code: `# Find exact case-sensitive matches
grep "ERROR" server.log

# Search for a phrase with spaces (quotes are required!)
grep "Failed password" auth.log`,
      },
      {
        heading: '2. Ignore Case (`-i`) and Invert Matches (`-v`)',
        body: 'Real logs mix `error`, `Error`, and `ERROR`. Add **`-i`** (ignore case) to catch all of them. Add **`-v`** (invert) to **hide** matching lines — perfect for stripping out noisy `INFO` or commented `#` lines.',
        code: `# Match "error", "Error", or "ERROR"
grep -i "error" server.log

# Hide routine INFO lines so only WARN and ERROR remain
grep -v "INFO" server.log`,
        note: 'Try `grep -v "^#" /etc/nginx/nginx.conf` to read a config file without comments cluttering the screen.',
      },
      {
        heading: '3. Count Matches (`-c`) and Show Line Numbers (`-n`)',
        body: 'When you just want a quick tally of how many lines matched, use **`-c`** (count). When you need to open a file and fix a bug at the exact line, use **`-n`** to print the line number next to every match.',
        code: `# Count how many lines contain ERROR
grep -c "ERROR" server.log

# Show line numbers alongside each match
grep -n "timeout" server.log`,
      },
      {
        heading: '4. Search Inside Folders Recursively (`-r`)',
        body: 'Do not know which file holds a setting or error message? Add **`-r`** (recursive) to search every file inside a folder and all its subfolders. You can combine flags like **`-rn`** or **`-ri`**.',
        code: `# Search all files in /etc/nginx for "server_name" with line numbers
grep -rn "server_name" /etc/nginx/

# Search all logs in the current folder for "timeout" (any case)
grep -ri "timeout" ./logs/`,
        note: 'Add `-l` (`grep -rl "pattern" .`) if you only want the filenames that matched instead of every matching line.',
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'How `grep -i` Filters a Log File',
      caption: 'Click through the stages to see how `grep -i "error"` keeps matching lines and drops INFO/WARN noise.',
      data: {
        stages: ['server.log', 'grep -i "error"', '3 Matching Lines'],
        lines: [
          { text: 'INFO Server started on port 8080', match: false },
          { text: 'ERROR Database connection timed out', match: true },
          { text: 'WARN High memory usage detected', match: false },
          { text: 'ERROR Failed to write session file', match: true },
          { text: 'ERROR Cache server unreachable', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Swapping the filename and search pattern: `grep server.log "ERROR"`',
        why: '`grep` treats the first argument as the search text and looks for a file named `ERROR`, failing with `No such file or directory`.',
        fix: 'Always put the pattern first and the file second: `grep "ERROR" server.log`.',
      },
      {
        mistake: 'Forgetting `-i` and thinking there are zero errors',
        why: '`grep "error" server.log` prints nothing if the log writes `ERROR` in uppercase.',
        fix: 'Use `grep -i "error" server.log` whenever you are unsure about capitalization.',
      },
      {
        mistake: 'Forgetting quotes around multi-word searches: `grep Failed password auth.log`',
        why: 'Without quotes, `grep` searches for `"Failed"` inside two files named `password` and `auth.log`.',
        fix: 'Quote phrases: `grep "Failed password" auth.log`.',
      },
    ],
    interviewTips: [
      'Be ready to rattle off the big five `grep` flags: `-i` (ignore case), `-v` (invert/exclude), `-c` (count), `-n` (line numbers), and `-r` (recursive across folders).',
      'If asked how to see context lines around an error (like a stack trace), mention `-C 3` (3 lines before and after), `-A 3` (after), and `-B 3` (before).',
      'If asked to search for multiple words at once (OR logic), mention `grep -E "ERROR|WARN" server.log`.',
    ],
    styleGuide: {
      title: 'Crisp, Fast grep Usage',
      messyCode: `cat server.log | grep ERROR | wc -l
grep Failed password auth.log`,
      cleanCode: `grep -c "ERROR" server.log
grep -n "Failed password" auth.log`,
      whyBetter:
        'Using `grep -c` directly skips both an unnecessary `cat` and an extra `wc -l` process, and quoting `"Failed password"` prevents Bash from splitting the phrase into separate filenames.',
      rules: [
        'Always put the search pattern first and the filename second.',
        'Quote patterns (`"Failed password"`) so spaces and regex characters stay intact.',
        'Use `grep -c "pat" file` instead of `cat file | grep "pat" | wc -l`.',
        'Combine short flags cleanly (`grep -rni "timeout" /var/log/`).',
      ],
    },
    practiceQuestionIds: ['lx-2', 'lx-14', 'lx-15'],
  },

  // ===================== 5. PIPES (|) =====================
  {
    id: 'kb-lx-pipes',
    track: 'linux',
    topicGroupId: 'pipes-redirect',
    title: 'Pipes (|): Chaining Commands',
    subtitle: 'Snap small single-purpose Linux tools together into powerful one-line workflows.',
    readMinutes: 4,
    mentalModel:
      'Think of a factory assembly line. Station 1 (`grep`) filters out bad parts, a conveyor belt (`|`) carries them straight to Station 2 (`awk`) which grabs the serial number, and another belt (`|`) sends them to Station 3 (`wc -l`) to count them.',
    sections: [
      {
        heading: '1. What the Pipe Symbol `|` Does',
        body: 'The vertical bar **`|`** takes the text output (**stdout**) of the command on its left and feeds it directly as input (**stdin**) into the command on its right. Nothing is saved to disk in between — data streams live from one command to the next.',
        code: `# Filter failed login lines, then count how many matched
grep "Failed password" auth.log | wc -l
# Output: 4`,
        note: 'When a command receives input from a pipe, you do **not** pass a filename to it — it reads from the pipe automatically.',
      },
      {
        heading: '2. Build Pipelines One Stage at a Time',
        body: 'Nobody writes a 6-stage pipeline perfectly on the first try. Start with stage 1, inspect the output, then add `|` and stage 2, inspect again, and keep going until you get the exact answer.',
        code: `# Step 1: Filter rows for engineering
grep "engineering" users.csv

# Step 2: Pull only the username column
grep "engineering" users.csv | cut -d, -f1

# Step 3: Sort the usernames alphabetically
grep "engineering" users.csv | cut -d, -f1 | sort`,
      },
      {
        heading: '3. The Classic Support Interview Pipeline',
        body: 'Once you trust pipes, you can answer complex log questions in seconds without opening Python or Excel. Here is the #1 interview pipeline to find the top IP address attacking an SSH server.',
        code: `grep "Failed password" auth.log \\
  | awk '{print $NF}' \\
  | sort \\
  | uniq -c \\
  | sort -nr \\
  | head -n 1
# Output: 3 10.0.0.5`,
        note: 'Notice the backslash `\\` at the end of each line — it lets you split a long pipeline across multiple lines so teammates can read each stage clearly.',
      },
      {
        heading: '4. Counting Lines (`wc -l`) and Unique Items',
        body: '**`wc -l`** (word count, lines flag) is the most common final stage of a pipe. Pair it with **`sort -u`** when you need to know how many **distinct** items appeared rather than total lines.',
        code: `# Total failed login attempts
grep "Failed password" auth.log | wc -l

# Number of UNIQUE attacker IP addresses
grep "Failed password" auth.log | awk '{print $NF}' | sort -u | wc -l`,
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'How Data Flows Through a Pipe',
      caption: 'Click each stage (or try the Order Puzzle) to watch `grep` filter `auth.log` before handing lines to `wc -l`.',
      data: {
        stages: ['grep "Failed password" auth.log', '| (pipe)', 'wc -l → 4'],
        lines: [
          { text: 'Accepted password for maya from 10.0.0.2', match: false },
          { text: 'Failed password for root from 10.0.0.5', match: true },
          { text: 'Failed password for admin from 10.0.0.5', match: true },
          { text: 'Failed password for guest from 10.0.0.9', match: true },
          { text: 'Failed password for root from 10.0.0.5', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Passing the filename again after a pipe: `grep "ERROR" server.log | wc -l server.log`',
        why: 'When you give `wc -l` a filename, it ignores the piped input and counts the entire `server.log` file instead.',
        fix: 'Omit the filename on piped commands: `grep "ERROR" server.log | wc -l`.',
      },
      {
        mistake: 'Confusing `|` (pipe to a command) with `>` (save to a file)',
        why: '`echo "Ready" | status.txt` tries to run `status.txt` as a program and fails with `command not found`.',
        fix: 'Use `|` only when the right side is a **command**; use `>` or `>>` when the right side is a **file**.',
      },
      {
        mistake: 'Writing `cat server.log | grep "ERROR"` everywhere',
        why: 'This is the classic "useless use of `cat`". `grep` can read files directly, so `cat` adds noise without adding value.',
        fix: 'Start with `grep "ERROR" server.log | ...` directly.',
      },
    ],
    interviewTips: [
      'When an interviewer gives you a log-analysis prompt, narrate your pipeline step by step: "First I filter with `grep`, then extract the IP with `awk`, sort and count with `sort | uniq -c`, and take the top match with `sort -nr | head -n 1`."',
      'Be clear on the difference between `|` (connects stdout of command A to stdin of command B) and `>` (writes stdout into a file).',
      'Mention `tee` if asked how to see piped output on screen AND save it to a file at the same time: `grep ERROR server.log | tee errors.txt | wc -l`.',
    ],
    styleGuide: {
      title: 'Readable Multi-Stage Pipelines',
      messyCode: `cat auth.log | grep "Failed password" | awk '{print $NF}' | sort | uniq -c | sort -nr | head -n 1`,
      cleanCode: `grep "Failed password" auth.log \\
  | awk '{print $NF}' \\
  | sort \\
  | uniq -c \\
  | sort -nr \\
  | head -n 1`,
      whyBetter:
        'Removing the extra `cat` simplifies the start, and placing each pipe stage on its own indented line lets any engineer read, debug, or comment out one step in seconds.',
      rules: [
        'Use `|` between commands and `>` / `>>` for files.',
        'Skip `cat file |` when the next command accepts a filename directly.',
        'Build complex pipelines one stage at a time and verify each step.',
        'Break long pipelines across lines with `\\` inside scripts for readability.',
      ],
    },
    practiceQuestionIds: ['lx-3', 'lx-25', 'lx-29', 'lx-30'],
  },

  // ===================== 6. REDIRECTION =====================
  {
    id: 'kb-lx-redirection',
    track: 'linux',
    topicGroupId: 'pipes-redirect',
    title: 'Redirection (>, >>, 2>, /dev/null)',
    subtitle: 'Send normal output and error messages to files — or silence them cleanly.',
    readMinutes: 4,
    mentalModel:
      'Every Linux command has two separate spouts: spout **1 (stdout)** pours normal results, and spout **2 (stderr)** pours error messages. Redirection attaches a hose to either spout to send it into a file or straight into the black hole `/dev/null`.',
    sections: [
      {
        heading: '1. Overwrite (`>`) vs. Append (`>>`)',
        body: 'A single **`>`** creates a file — or **erases everything already inside it** before writing the new output. Double **`>>`** is safe for logs and notes because it **appends** new lines to the bottom without touching existing content.',
        code: `# Create (or overwrite!) status.txt with "Ready"
echo "Ready" > status.txt

# Safely add a new line to the bottom of notes.txt
echo "Check backups" >> notes.txt`,
        note: 'Pause for one second every time you type a single `>`. If the file already has data you want to keep, use `>>` instead.',
      },
      {
        heading: '2. Redirecting Errors (`2>`)',
        body: 'Normal output uses stream number `1` (`>` is short for `1>`). Error messages use stream number **`2`**. That means `command > out.txt` saves normal output to the file, while errors still show up on your screen — unless you redirect **`2>`** too.',
        code: `# Save normal results to results.txt and errors to errors.log
find /var -name "*.log" > results.txt 2> errors.log

# Save BOTH normal output and errors into the same log file
./scripts/backup.sh > backup.log 2>&1`,
      },
      {
        heading: '3. Silence Noise with `/dev/null`',
        body: '**`/dev/null`** is Linux’s built-in black hole — anything sent there disappears instantly. System engineers use **`2>/dev/null`** all the time when running `find` across system folders so dozens of `"Permission denied"` messages do not drown out real results.',
        code: `# Find .conf files without drowning in "Permission denied" errors
find /etc -name "*.conf" 2>/dev/null

# Run a health check silently (discard both stdout and stderr)
grep -q "ERROR" server.log > /dev/null 2>&1`,
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Overwrite (`>`) vs. Append (`>>`)',
      caption: 'Click through the stages to see how `>>` keeps all existing lines in `notes.txt` and adds the new line at the bottom.',
      data: {
        stages: ['echo "Check backups"', '>> (append)', 'notes.txt (4 lines)'],
        lines: [
          { text: 'Review Linux paths (kept)', match: false },
          { text: 'Practice grep and pipes (kept)', match: false },
          { text: 'Verify chmod permissions (kept)', match: false },
          { text: 'Check backups (appended!)', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Using `>` instead of `>>` on an existing log or config file',
        why: 'Bash wipes the file down to 0 bytes **before** the command even runs, permanently erasing the previous contents.',
        fix: 'Use `>>` to append: `echo "Check backups" >> notes.txt`.',
      },
      {
        mistake: 'Writing `command 2>&1 > output.log` in the wrong order',
        why: 'Redirections are evaluated left to right! That order points stderr to the screen first, and only then points stdout to the file.',
        fix: 'Put the file first and `2>&1` second: `command > output.log 2>&1` (or in Bash, `command &> output.log`).',
      },
      {
        mistake: 'Reading and overwriting the same file in one command: `sort names.txt > names.txt`',
        why: 'Because `>` truncates `names.txt` before `sort` starts reading, `sort` reads an empty file and you lose all your data.',
        fix: 'Write to a new file first, then replace: `sort names.txt > names.sorted && mv names.sorted names.txt`.',
      },
    ],
    interviewTips: [
      'A classic Linux interview question: "What does `2>&1` mean?" Answer: "File descriptor `1` is standard output and `2` is standard error. `2>&1` sends standard error to the same place standard output is going."',
      'If asked what `/dev/null` is, call it "the null device — a special file that discards all data written to it, commonly used with `2>/dev/null` to hide noisy errors like Permission denied."',
      'Be ready to explain why `>` can accidentally wipe a file when `>>` was intended.',
    ],
    styleGuide: {
      title: 'Clean, Safe Redirection in Cron & Scripts',
      messyCode: `echo "Backup done" > /var/log/backup.log
find / -name "*.log" 2>&1 > found.txt`,
      cleanCode: `# Append so previous backup entries are preserved
echo "$(date): Backup done" >> /var/log/backup.log

# Redirect stdout first, discard permission errors cleanly
find /var -name "*.log" > found.txt 2>/dev/null`,
      whyBetter:
        'Appending with `>>` preserves log history, adding `$(date)` timestamps every entry, and placing `> found.txt` before `2>/dev/null` separates clean results from noisy errors.',
      rules: [
        'Use `>>` (append) for logs and notes; use `>` only when you intentionally want a fresh file.',
        'Always put `> file` **before** `2>&1` when combining stdout and stderr.',
        'Use `2>/dev/null` sparingly — never hide errors while debugging a broken script.',
        'Never redirect a command back into the same file it is currently reading (`cmd file > file`).',
      ],
    },
    practiceQuestionIds: ['lx-10', 'lx-19'],
  },

  // ===================== 7. SORT & UNIQ =====================
  {
    id: 'kb-lx-sort-uniq',
    track: 'linux',
    topicGroupId: 'text-processing',
    title: 'sort & uniq',
    subtitle: 'Order lines, remove duplicates, and rank the most frequent events in any log.',
    readMinutes: 4,
    mentalModel:
      'Think of `uniq` as someone who can only spot twin cards if they are sitting **side by side** in the deck. That is why you always shuffle the deck into order with `sort` first, then let `uniq` merge or count the twins.',
    sections: [
      {
        heading: '1. Why `sort` Must Come Before `uniq`',
        body: '**`uniq`** only compares each line to the line immediately above it. If `"maya"` appears on line 2 and again on line 5, plain `uniq` will **not** remove the duplicate. Running **`sort`** first puts identical lines right next to each other so `uniq` catches every match.',
        code: `# Sort names alphabetically, then remove duplicates
sort names.txt | uniq

# Shorter equivalent when you just want unique sorted lines
sort -u names.txt`,
      },
      {
        heading: '2. Counting Frequencies with `sort | uniq -c`',
        body: 'Adding **`-c`** to `uniq` prints how many times each line occurred right in front of it. This turns any column of log levels, usernames, or IP addresses into an instant summary table.',
        code: `# Count how many ERROR, INFO, and WARN lines are in server.log
awk '{print $3}' server.log | sort | uniq -c
# Output:
#       3 ERROR
#       3 INFO
#       1 WARN`,
      },
      {
        heading: '3. Numeric & Reverse Sorting (`-n`, `-r`)',
        body: 'By default, `sort` sorts **alphabetically** — which puts `"10"` before `"2"` because `"1"` comes before `"2"`. Always add **`-n`** (numeric) when sorting numbers, and **`-r`** (reverse) to put the largest counts at the very top.',
        code: `# Rank failed-login IPs from highest count to lowest
grep "Failed password" auth.log \\
  | awk '{print $NF}' \\
  | sort \\
  | uniq -c \\
  | sort -nr`,
        note: 'Need to sort by a specific column in a CSV? Use `-t,` (delimiter) and `-k2` (column 2): `sort -t, -k2 users.csv`.',
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Why `sort` Runs Before `uniq -c`',
      caption: 'Step through the pipeline (or try Order Puzzle) to see how `sort` groups identical items so `uniq -c` can tally them.',
      data: {
        stages: ["awk '{print $3}' server.log", 'sort', 'uniq -c', 'sort -nr'],
        lines: [
          { text: '3 ERROR (grouped & counted)', match: true },
          { text: '3 INFO (grouped & counted)', match: true },
          { text: '1 WARN (grouped & counted)', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Running `uniq names.txt` without sorting first',
        why: '`uniq` only collapses adjacent duplicate lines, so duplicates separated by other lines slip right through.',
        fix: 'Always sort first: `sort names.txt | uniq` (or `sort -u names.txt`).',
      },
      {
        mistake: 'Ranking counts with plain `sort -r` instead of `sort -nr`',
        why: 'Without `-n`, `sort` sorts text alphabetically, placing `9` above `100` because `"9"` > `"1"`.',
        fix: 'Always include `-n` when sorting counts or numbers: `sort -nr`.',
      },
      {
        mistake: 'Using `sort -u` when you actually wanted counts',
        why: '`sort -u` drops duplicates immediately, leaving nothing left for `uniq -c` to count (every count becomes `1`).',
        fix: 'Use plain `sort | uniq -c` whenever you need counts; use `sort -u` only when you want distinct items.',
      },
    ],
    interviewTips: [
      'Interviewers **love** asking: "Why do we put `sort` before `uniq`?" Give the exact one-liner: "`uniq` only removes or counts adjacent duplicate lines, so sorting first groups identical lines together."',
      'Know the difference between `sort -u | wc -l` (how many distinct IPs?) and `sort | uniq -c | sort -nr | head -n 5` (which 5 IPs hit us the most?).',
      'Remember `sort -h` (human numeric sort) — it sorts sizes like `12K`, `4.5M`, and `2.1G` from `du -h` accurately!',
    ],
    styleGuide: {
      title: 'Clean Frequency & Deduplication Pipelines',
      messyCode: `# Buggy: forgot sort before uniq, and forgot -n on counts
uniq names.txt
awk '{print $NF}' auth.log | sort | uniq -c | sort -r`,
      cleanCode: `# Deduplicate cleanly
sort -u names.txt

# Rank counts numerically from highest to lowest
awk '{print $NF}' auth.log | sort | uniq -c | sort -nr`,
      whyBetter:
        '`sort -u` deduplicates in one step without missing non-adjacent lines, and `sort -nr` guarantees `100` ranks above `9` when sorting frequency counts.',
      rules: [
        'Always `sort` before `uniq` or `uniq -c`.',
        'Use `sort -u` when you only want unique values, and `sort | uniq -c` when you want counts.',
        'Always add `-n` (`sort -nr`) whenever sorting numbers or `uniq -c` counts.',
        'Use `sort -hr` when sorting human-readable disk sizes from `du -h`.',
      ],
    },
    practiceQuestionIds: ['lx-11', 'lx-26', 'lx-30'],
  },

  // ===================== 8. CUT & AWK =====================
  {
    id: 'kb-lx-cut-awk',
    track: 'linux',
    topicGroupId: 'text-processing',
    title: 'cut & awk: Extracting Columns',
    subtitle: 'Pull specific fields out of CSVs, `/etc/passwd`, and space-separated logs.',
    readMinutes: 5,
    mentalModel:
      'Think of `cut` as a pair of scissors for neatly structured tables with a single divider (like commas `,` or colons `:`). Think of `awk` as a smart spreadsheet formula that handles messy multiple spaces, grabs the last column (`$NF`), and even filters or does math.',
    sections: [
      {
        heading: '1. Quick Column Slicing with `cut`',
        body: '**`cut`** splits every line using a single-character **delimiter** (`-d`) and keeps only the **fields** (`-f`) you ask for. It is super fast and clean for CSVs and colon-separated files like `/etc/passwd`.',
        code: `# Extract column 1 (usernames) from a comma-separated file
cut -d, -f1 users.csv

# Extract usernames (col 1) and shells (col 7) from /etc/passwd
cut -d: -f1,7 /etc/passwd`,
        note: 'Default delimiter for `cut` is a **Tab**, not a space. Always pass `-d,` for CSVs or `-d:` for `/etc/passwd`.',
      },
      {
        heading: '2. Why `awk` Beats `cut` on Space-Separated Logs',
        body: 'Log files and command outputs like `ps aux` or `df -h` align columns with **varying numbers of spaces**. `cut -d" "` breaks on multiple spaces because each extra space looks like an empty column. **`awk`** automatically treats any run of spaces or tabs as one clean separator!',
        code: `# Print column 3 (severity level: INFO/WARN/ERROR) from server.log
awk '{print $3}' server.log

# Print column 1 (user) and column 2 (PID) from ps aux
ps aux | awk '{print $1, $2}'`,
      },
      {
        heading: '3. Setting Delimiters (`-F`) and Grabbing the Last Column (`$NF`)',
        body: 'In `awk`, **`$1`** is column 1, **`$2`** is column 2, **`$0`** is the whole line, and **`$NF`** always means the **last column** on the line — even if lines have different lengths. Pass **`-F`** to choose a custom field separator like a comma.',
        code: `# Print column 2 (department) from users.csv
awk -F, '{print $2}' users.csv

# Grab the IP address at the end of every failed login line
grep "Failed password" auth.log | awk '{print $NF}'`,
        note: 'Always wrap `awk` programs in **single quotes** `\'...\'` so Bash leaves `$1`, `$2`, and `$NF` alone for `awk` to read.',
      },
      {
        heading: '4. Filtering Rows Inside `awk`',
        body: '`awk` can also run a condition before printing, letting you filter and extract columns in a single pass.',
        code: `# Show only rows in users.csv where column 2 is "engineering"
awk -F, '$2 == "engineering" {print $1}' users.csv

# Show filesystems from df -h that are over 80% full
df -h | awk 'NR > 1 && $5+0 > 80 {print $6, $5}'`,
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Pulling Column 2 with `awk -F,`',
      caption: 'Step through the stages to watch `awk -F, \'{print $2}\'` split each CSV row at the comma and print the department.',
      data: {
        stages: ['users.csv', "awk -F, '{print $2}'", 'Departments'],
        lines: [
          { text: 'maya,engineering → engineering', match: true },
          { text: 'liam,sales → sales', match: true },
          { text: 'noah,engineering → engineering', match: true },
          { text: 'ava,support → support', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Using double quotes with `awk`: `awk "{print $2}" server.log`',
        why: 'Inside double quotes, **Bash** expands `$2` to an empty shell argument before `awk` ever sees it, so `awk` runs `{print }` and prints the entire line!',
        fix: 'Always use single quotes around `awk` code: `awk \'{print $2}\' server.log`.',
      },
      {
        mistake: 'Using `cut -d" " -f2` on `df -h` or `ps aux` output',
        why: '`cut` treats every individual space as a new column, so columns padded with extra spaces shift unpredictably.',
        fix: 'Use `awk \'{print $2}\'` for any space-aligned terminal output.',
      },
      {
        mistake: 'Forgetting `-F,` on CSV files in `awk`',
        why: 'Without `-F,`, `awk` splits on whitespace, so `maya,engineering` becomes one giant `$1` and `$2` is empty.',
        fix: 'Specify the separator: `awk -F, \'{print $2}\' users.csv`.',
      },
    ],
    interviewTips: [
      'When asked "When do you use `cut` vs `awk`?", answer: "I use `cut` for simple single-character delimiters like CSV or `/etc/passwd`. I use `awk` whenever columns are separated by variable whitespace, when I need the last field (`$NF`), or when I want to reorder or filter columns."',
      'Memorize `$0` (whole line), `$1`/`$2` (fields), `$NF` (last field), and `NR` (current line number — e.g., `NR > 1` skips a header row).',
      'Remember `awk` can replace `grep | cut` in one command: `awk -F, \'/engineering/ {print $1}\' users.csv`.',
    ],
    styleGuide: {
      title: 'Clean, Bug-Free Column Extraction',
      messyCode: `# Double quotes break $NF, and cut breaks on padded spaces
awk "{print $NF}" auth.log
ps aux | cut -d" " -f2`,
      cleanCode: `# Single quotes protect awk fields; awk handles variable spaces
awk '{print $NF}' auth.log
ps aux | awk '{print $2}'`,
      whyBetter:
        'Single quotes stop Bash from accidentally swallowing `$NF` and `$2`, and using `awk` on `ps aux` avoids misaligned columns caused by multiple spaces.',
      rules: [
        'Always wrap `awk` programs in single quotes `\'...\'`.',
        'Use `cut -d, -f1` for clean single-delimiter files, and `awk` for space-aligned outputs.',
        'Use `$NF` whenever the target value (like an IP address) sits at the end of the line.',
        'Use `NR > 1` in `awk` to skip header lines cleanly.',
      ],
    },
    practiceQuestionIds: ['lx-12', 'lx-18', 'lx-26', 'lx-25'],
  },

  // ===================== 9. SED & TR =====================
  {
    id: 'kb-lx-sed-tr',
    track: 'linux',
    topicGroupId: 'text-processing',
    title: 'sed & tr: Editing Text Streams',
    subtitle: 'Find and replace words on the fly with `sed` and swap single characters with `tr`.',
    readMinutes: 4,
    mentalModel:
      'Think of **`tr`** as a simple letter-for-letter stamp (turning every `a` into `A`, or deleting commas). Think of **`sed`** as a fast find-and-replace editor that edits text as it flows past — without opening a file in an editor.',
    sections: [
      {
        heading: '1. Find & Replace with `sed`',
        body: 'The #1 `sed` pattern is **`sed \'s/old/new/g\' file`**. Here **`s`** means substitute, `old` is what to find, `new` is the replacement, and **`g`** (global) replaces **every** match on each line instead of just the first one.',
        code: `# Replace every ERROR with CRITICAL (prints to screen, safe preview)
sed 's/ERROR/CRITICAL/g' server.log

# Use "|" as delimiter when replacing paths with slashes "/"
sed 's|/var/www|/srv/app|g' nginx.conf`,
        note: 'By default, `sed` **does not modify the original file** — it only prints the edited text to stdout. That makes testing safe!',
      },
      {
        heading: '2. Editing Files In Place Safely (`sed -i`)',
        body: 'Once your preview looks right, add **`-i`** to update the file in place. On servers, add a backup suffix like **`-i.bak`** so `sed` automatically saves a copy of the original file before rewriting it.',
        code: `# Step 1: Preview first!
sed 's/8080/8443/g' app.conf

# Step 2: Apply in place and keep a backup copy (app.conf.bak)
sed -i.bak 's/8080/8443/g' app.conf`,
      },
      {
        heading: '3. Character Swaps & Case Conversion with `tr`',
        body: '**`tr`** (short for **translate**) reads from a pipe or input redirection and swaps individual characters one for one. It is the fastest way to change text to uppercase/lowercase, replace delimiters, or strip unwanted characters with **`-d`** (delete).',
        code: `# Convert lowercase letters to uppercase
cat names.txt | tr 'a-z' 'A-Z'

# Replace commas with spaces
tr ',' ' ' < users.csv

# Squeeze repeated spaces into a single space (-s)
echo "web-01    healthy    99%" | tr -s ' '`,
        note: '`tr` does **not** accept a filename as an argument — always pipe into it (`cat file | tr ...`) or redirect input (`tr ... < file`).',
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Live Stream Substitution with `sed`',
      caption: 'Click through the stages to watch `sed \'s/ERROR/CRITICAL/g\'` rewrite matching words without changing the original file.',
      data: {
        stages: ['server.log', "sed 's/ERROR/CRITICAL/g'", 'Updated Stream'],
        lines: [
          { text: 'INFO Server started → INFO Server started', match: false },
          { text: 'ERROR Database timed out → CRITICAL Database timed out', match: true },
          { text: 'ERROR Failed to write session → CRITICAL Failed to write session', match: true },
          { text: 'ERROR Cache unreachable → CRITICAL Cache unreachable', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting the trailing `g` in `sed \'s/old/new/\'`',
        why: 'Without `g`, `sed` replaces only the **first** occurrence on each line and leaves any other matches untouched.',
        fix: 'Add `g` when you want all matches on a line replaced: `sed \'s/ERROR/CRITICAL/g\' server.log`.',
      },
      {
        mistake: 'Passing a filename directly to `tr`: `tr \'a-z\' \'A-Z\' names.txt`',
        why: '`tr` only reads standard input — giving it a third argument causes an `extra operand` error.',
        fix: 'Pipe or redirect the file: `cat names.txt | tr \'a-z\' \'A-Z\'` or `tr \'a-z\' \'A-Z\' < names.txt`.',
      },
      {
        mistake: 'Using `/` inside `sed` when replacing file paths: `sed \'s//var/log//tmp/g\'`',
        why: 'The extra slashes break `sed` syntax and throw an `unknown option` error.',
        fix: 'Pick any other character as the delimiter, like `|` or `#`: `sed \'s|/var/log|/tmp|g\'`.',
      },
    ],
    interviewTips: [
      'When asked the difference between `tr` and `sed`, keep it simple: "`tr` works on individual characters (like uppercasing or deleting newlines), while `sed` works on full words, patterns, and lines."',
      'Always mention previewing `sed` output **before** adding `-i` (or using `-i.bak`) when changing config files on a live server.',
      'Bonus tip: `sed -n \'10,20p\' server.log` prints only lines 10 through 20 of a large log file.',
    ],
    styleGuide: {
      title: 'Safe, Readable Stream Edits',
      messyCode: `# Hard-to-read escaped slashes and risky immediate overwrite
sed -i 's/\\/var\\/log\\/app/\\/srv\\/logs\\/app/g' service.conf`,
      cleanCode: `# Alternate delimiter "|" keeps paths clean; -i.bak saves a backup
sed -i.bak 's|/var/log/app|/srv/logs/app|g' service.conf`,
      whyBetter:
        'Switching the `sed` delimiter from `/` to `|` removes messy backslash escapes (`\\/`) so paths stay easy to verify, and `-i.bak` guarantees an instant rollback file.',
      rules: [
        'Always wrap `sed` and `tr` arguments in single quotes `\'...\'`.',
        'Preview `sed` output first before running `sed -i` on real config files.',
        'Use `|` or `#` as the `sed` delimiter whenever replacing URLs or file paths.',
        'Remember `tr` reads from stdin (`|` or `<`), never from a filename argument.',
      ],
    },
    practiceQuestionIds: ['lx-17', 'lx-16'],
  },

  // ===================== 10. FIND =====================
  {
    id: 'kb-lx-find',
    track: 'linux',
    topicGroupId: 'files-nav',
    title: 'Finding Files with find',
    subtitle: 'Search folder trees by filename, file type, size, or age — even across thousands of files.',
    readMinutes: 5,
    mentalModel:
      'While `grep` searches **inside** files for text, `find` searches the **filing cabinet itself** — looking at file names, folders, sizes, and last-modified dates across every nested subfolder.',
    sections: [
      {
        heading: '1. Find by Name (`-name` and `-iname`)',
        body: 'The pattern is **`find <start-folder> <tests>`**. Use `.` to start from your current folder. Always put **quotes** around wildcards like `"*.log"` so Bash passes the pattern to `find` instead of expanding it too early.',
        code: `# Find all .log files in the current folder and all subfolders
find . -name "*.log"

# Case-insensitive name search (-iname matches .LOG and .log)
find /var/log -iname "*error*.log"`,
      },
      {
        heading: '2. Filter by Type (`-type f` vs `-type d`)',
        body: 'Add **`-type f`** to match only regular files, or **`-type d`** to match only directories (folders). Combining tests acts like AND — every test must match.',
        code: `# Find only files (skip folders) named "*.conf" under /etc
find /etc -type f -name "*.conf" 2>/dev/null

# Find all folders named "logs" inside /home
find /home -type d -name "logs"`,
      },
      {
        heading: '3. Find Huge or Old Files (`-size`, `-mtime`)',
        body: 'When a server disk hits 95%, `find` is your best friend. **`-size +100M`** finds files larger than 100 megabytes (`+` means greater than, `-` means less than). **`-mtime +30`** finds files last modified more than 30 days ago.',
        code: `# Find files larger than 100 MB under /var/log
find /var/log -type f -size +100M

# Find .log files older than 30 days
find /var/log -type f -name "*.log" -mtime +30`,
        note: 'Memory trick for `-mtime`: **`+7`** means older than 7 days ago; **`-7`** means modified within the last 7 days.',
      },
      {
        heading: '4. Preview Before Taking Action (`-exec`)',
        body: '`find` can run a command on every match using **`-exec ... {} +`** (where `{}` stands for each found path). Always run `find` **without** `-exec rm` first to visually verify the exact list of files.',
        code: `# Step 1: Preview which old temp files match
find /tmp -type f -name "*.tmp" -mtime +7

# Step 2: Safely inspect details or remove them
find /tmp -type f -name "*.tmp" -mtime +7 -exec ls -lh {} +`,
      },
    ],
    visual: {
      type: 'linux-tree',
      title: 'Recursive File Search with `find . -name "*.log"`',
      caption: 'Toggle the `.log` filter to see how `find` scans both the top folder and nested folders like `logs/app.log`.',
      data: {
        mode: 'find',
        root: '/home/learner',
        items: [
          { name: 'server.log', type: 'file', match: true },
          { name: 'auth.log', type: 'file', match: true },
          { name: 'notes.txt', type: 'file', match: false },
          { name: 'logs/app.log', type: 'file', match: true },
          { name: 'docs/guide.md', type: 'file', match: false },
          { name: 'scripts/backup.sh', type: 'file', match: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting quotes around wildcards: `find . -name *.log`',
        why: 'If your current folder already has `server.log` and `auth.log`, Bash expands `*.log` before `find` runs, causing a syntax error or skipping nested logs.',
        fix: 'Always quote wildcard patterns: `find . -name "*.log"`.',
      },
      {
        mistake: 'Confusing `find` with `grep`',
        why: '`find` searches **file attributes** (name, size, age); `grep` searches **text inside files**.',
        fix: 'Use `find` to locate files by name/size/age, and `grep -r` to locate text inside files.',
      },
      {
        mistake: 'Using `-mtime 7` instead of `-mtime +7` for "older than 7 days"',
        why: 'Without `+`, `-mtime 7` matches files modified **exactly** 7 days ago — missing everything 8, 9, or 30 days old.',
        fix: 'Use `+7` for "more than 7 days old" and `-7` for "within the last 7 days".',
      },
    ],
    interviewTips: [
      'A top-5 sysadmin interview question: "Disk space is at 98%. How do you find and clean up log files older than 30 days?" Answer: "First preview them with `find /var/log -type f -name "*.log" -mtime +30`, confirm nothing critical is included, then archive or delete them."',
      'Be ready to explain why `"*.log"` needs quotes — it stops the shell from expanding the wildcard before `find` receives it.',
      'Mention `2>/dev/null` when searching from `/` as a non-root user so `"Permission denied"` lines do not hide valid matches.',
    ],
    styleGuide: {
      title: 'Clean, Safe `find` Commands',
      messyCode: `find . -name *.log
find /var/log -mtime +30 -delete`,
      cleanCode: `# Always quote globs and specify -type f
find . -type f -name "*.log"

# Preview targets first, then check sizes before deleting
find /var/log -type f -name "*.log" -mtime +30 -exec ls -lh {} +`,
      whyBetter:
        'Quoting `"*.log"` prevents shell glob bugs, `-type f` ensures folders are never accidentally matched, and previewing with `-exec ls -lh {} +` avoids accidental deletions.',
      rules: [
        'Always quote wildcard patterns in `find` (`-name "*.log"`).',
        'Include `-type f` (files) or `-type d` (folders) to keep searches precise.',
        'Run `find` as a read-only preview before adding `-delete` or `-exec rm`.',
        'Add `2>/dev/null` when searching system directories as a regular user.',
      ],
    },
    practiceQuestionIds: ['lx-6'],
  },

  // ===================== 11. FILE PERMISSIONS & CHMOD =====================
  {
    id: 'kb-lx-permissions',
    track: 'linux',
    topicGroupId: 'perms-links',
    title: 'File Permissions & chmod',
    subtitle: 'Read `rwx` permission strings, change access with `chmod`, and set owners with `chown`.',
    readMinutes: 5,
    mentalModel:
      'Every file in Linux has three separate lockboxes — one for the **Owner**, one for the **Group**, and one for **Others**. Inside each box are three switches: **Read (`r` = 4)**, **Write (`w` = 2)**, and **Execute (`x` = 1)**.',
    sections: [
      {
        heading: '1. Reading `ls -l` Permission Strings',
        body: 'Look at `-rwxr-xr-x`. The first character is the file type (**`-`** normal file, **`d`** folder, **`l`** symlink). The remaining 9 characters split into 3 groups of 3: **Owner** (`rwx`), **Group** (`r-x`), and **Others** (`r-x`).',
        code: `# Inspect permissions, owner, and group
ls -l scripts/backup.sh
# -rw-r--r-- 1 learner learner 240 Dec 9 10:00 scripts/backup.sh
#  |  |  |
#  |  |  +-- Others: r-- (read only)
#  |  +----- Group:  r-- (read only)
#  +-------- Owner:  rw- (read + write, NOT executable yet)`,
      },
      {
        heading: '2. Symbolic vs. Numeric (`chmod +x` and `chmod 755`)',
        body: '**`chmod`** (change mode) updates permissions. Use **symbolic mode** like **`chmod +x`** to quickly flip one switch on (`+`) or off (`-`). Use **numeric (octal) mode** to set all three groups at once by adding **`r=4`**, **`w=2`**, **`x=1`** (`rwx` = 4+2+1 = `7`, `r-x` = 4+0+1 = `5`, `rw-` = 4+2+0 = `6`, `r--` = `4`).',
        code: `# Add execute permission so a script can run
chmod +x scripts/backup.sh

# Common standard numeric modes:
chmod 755 scripts/backup.sh   # rwxr-xr-x (scripts & public folders)
chmod 644 notes.txt           # rw-r--r-- (normal text/config files)
chmod 600 .env                # rw------- (private secrets & SSH keys)`,
        note: 'To enter (`cd`) into a **folder**, you need the **`x`** (execute) bit on that folder — without `x`, you cannot step inside it.',
      },
      {
        heading: '3. Changing Ownership with `chown`',
        body: 'Permissions only help if the right user owns the file. **`chown`** (change owner) sets the owner and group using **`user:group`**. You usually need `sudo` to hand a file to another user (like `www-data` for Nginx).',
        code: `# Set owner to www-data and group to www-data
sudo chown www-data:www-data /var/www/html/index.html

# Change ownership of an entire folder recursively (-R)
sudo chown -R www-data:www-data /var/www/html/`,
      },
    ],
    visual: {
      type: 'linux-perms',
      title: 'Interactive Linux Permission Matrix',
      caption: 'Click any `r`, `w`, or `x` switch for Owner, Group, or Others to see how symbolic and numeric modes (`644`, `755`, `600`) match up.',
      data: {
        fileName: 'scripts/backup.sh',
        initialMode: '644',
      },
    },
    gotchas: [
      {
        mistake: 'Running `chmod 777` to "fix" a permission error',
        why: '`777` (`rwxrwxrwx`) lets **any** user or compromised process on the server overwrite and run your file — a major security hole.',
        fix: 'Use least-privilege modes: `600` for secrets/keys, `644` for regular files, `750` or `755` for scripts, and fix the owner with `chown` if needed.',
      },
      {
        mistake: 'Getting `Permission denied` when running `./scripts/backup.sh`',
        why: 'New files start with `644` (`rw-r--r--`) — Linux blocks running them as programs until the execute (`x`) bit is set.',
        fix: 'Make the script executable first: `chmod +x scripts/backup.sh`.',
      },
      {
        mistake: 'Leaving an SSH private key readable by others (`644`)',
        why: 'SSH refuses to use a private key if Group or Others can read it (`WARNING: UNPROTECTED PRIVATE KEY FILE`).',
        fix: 'Lock private keys down to Owner-only: `chmod 600 ~/.ssh/id_ed25519`.',
      },
    ],
    interviewTips: [
      'Be able to translate `755`, `644`, and `600` on the spot: `755` = `rwxr-xr-x` (scripts/dirs), `644` = `rw-r--r--` (normal files), `600` = `rw-------` (secrets/SSH keys).',
      'If asked why `chmod 777` is bad in production, say: "It violates least privilege — any local user or service account can modify an executable file or steal secrets."',
      'Bonus question: "What does the `x` permission mean on a directory?" Answer: "It lets you enter (`cd`) and access files inside the directory, whereas `r` lets you list the filenames."',
    ],
    styleGuide: {
      title: 'Least-Privilege Permissions & Clean Ownership',
      messyCode: `# Dangerous: wide-open permissions on scripts and secrets
chmod 777 scripts/backup.sh
chmod 777 .env`,
      cleanCode: `# Least-privilege: owner runs/edits, group runs, secrets private
chmod 750 scripts/backup.sh
chmod 600 .env`,
      whyBetter:
        '`750` lets the owner and trusted group run the script while keeping everyone else out, and `600` ensures database passwords inside `.env` can only be read by the owner.',
      rules: [
        'Never use `chmod 777` — always ask who actually needs read, write, and execute.',
        'Use `600` for secrets (`.env`, SSH keys), `644` for normal files, and `755`/`750` for scripts.',
        'Check both `chmod` (permissions) and `chown` (owner/group) when troubleshooting `Permission denied`.',
        'Use `ls -la` right after `chmod` or `chown` to verify the change took effect.',
      ],
    },
    practiceQuestionIds: ['lx-5'],
  },

  // ===================== 12. SYMLINKS & TAR ARCHIVES =====================
  {
    id: 'kb-lx-symlinks-tar',
    track: 'linux',
    topicGroupId: 'perms-links',
    title: 'Symlinks & tar Archives',
    subtitle: 'Create lightweight shortcuts with `ln -s` and pack or unpack `.tar.gz` backups with `tar`.',
    readMinutes: 4,
    mentalModel:
      'A **symlink** is a signpost pointing to another file — it takes almost zero space and always shows the live file. A **`.tar.gz` archive** is a vacuum-sealed moving box: `tar` packs all the files into one box, and `gzip` squeezes the air out.',
    sections: [
      {
        heading: '1. Creating Symbolic Links (`ln -s`)',
        body: 'The order is always **`ln -s <existing-target> <new-link-name>`** (just like `cp` and `mv`: original first, new name second). Servers use symlinks everywhere — like pointing `latest.log` to today’s log or pointing `/etc/nginx/sites-enabled/` to config files in `sites-available/`.',
        code: `# Create a symlink named latest.log pointing to server.log
ln -s server.log latest.log

# Verify where a symlink points (note the leading "l" and arrow "->")
ls -l latest.log
# lrwxrwxrwx 1 learner learner 10 Dec 9 10:00 latest.log -> server.log`,
        note: 'To update an existing symlink cleanly to a new target, use `ln -sfn new_target link_name`.',
      },
      {
        heading: '2. Bundling & Compressing with `tar -czf`',
        body: '**`tar`** bundles files and folders into a single archive. The classic backup combo is **`tar -czf archive.tar.gz folder`**: **`-c`** creates an archive, **`-z`** compresses it with gzip, and **`-f`** specifies the archive filename (always put the filename right after `-f`!).',
        code: `# Pack and gzip-compress the logs folder into one backup file
tar -czf logs_backup.tar.gz logs

# Add -v (verbose) if you want to see every file being packed
tar -czvf logs_backup.tar.gz logs`,
      },
      {
        heading: '3. Inspecting (`-tzf`) and Extracting (`-xzf`) Archives',
        body: 'Before unpacking an unknown archive into your current folder, peek inside it with **`-t`** (list contents) so it does not scatter hundreds of files everywhere. Then extract with **`-x`** (extract) — and add **`-C target_dir`** to unpack straight into a chosen folder.',
        code: `# List what is inside the archive WITHOUT extracting it
tar -tzf logs_backup.tar.gz

# Extract the archive into the current folder
tar -xzf logs_backup.tar.gz

# Extract cleanly into a specific folder
mkdir -p restored_logs
tar -xzf logs_backup.tar.gz -C restored_logs/`,
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Bundling & Compressing with `tar -czf`',
      caption: 'Click through the stages to see how `-c` (create), `-z` (gzip), and `-f` (file) pack `logs/` into one portable archive.',
      data: {
        stages: ['logs/', 'tar -czf', 'logs_backup.tar.gz'],
        lines: [
          { text: 'logs/app.log → compressed inside logs_backup.tar.gz', match: true },
          { text: 'logs/access.log → compressed inside logs_backup.tar.gz', match: true },
          { text: 'notes.txt (not included)', match: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Swapping the argument order in `ln -s`: `ln -s latest.log server.log`',
        why: 'The existing file MUST come first and the new shortcut second — reversing them fails if `server.log` already exists or creates a broken link.',
        fix: 'Remember "Target first, Link second": `ln -s server.log latest.log`.',
      },
      {
        mistake: 'Putting flags after `-f`: `tar -cfz logs_backup.tar.gz logs`',
        why: '`-f` immediately consumes whatever comes right after it as the filename — so `-cfz` creates a file literally named `z`!',
        fix: 'Always put **`f` last** right before the archive filename: `tar -czf logs_backup.tar.gz logs`.',
      },
      {
        mistake: 'Deleting the target of a symlink and leaving a "dangling" broken link',
        why: 'A symlink stores a path, not a copy of the data. If you delete `server.log`, `latest.log` still exists but fails with `No such file or directory` when read.',
        fix: 'Check targets with `ls -l` or `readlink -f latest.log` before deleting linked files. Removing the symlink itself (`rm latest.log`) is safe and leaves `server.log` intact.',
      },
    ],
    interviewTips: [
      'A frequent Linux question: "What is the difference between a soft (symbolic) link and a hard link?" Answer: "A symlink (`ln -s`) is a pointer to a path — it can link folders and cross filesystems, and breaks if the target is deleted. A hard link points directly to the underlying inode data on the same filesystem."',
      'Memorize the 3 `tar` combos: **`-czf`** (Create), **`-tzf`** (Test/list), **`-xzf`** (eXtract) — always with `f` last before the filename.',
      'Mention inspecting archives with `tar -tzf` before extracting — it shows you avoid accidental "tarbombs" that clutter a server directory.',
    ],
    styleGuide: {
      title: 'Clean Symlinks & Safe Archive Handling',
      messyCode: `# Wrong flag order and blind extraction in current folder
tar -cfz backup.tar.gz logs
tar -xzf unknown_bundle.tar.gz`,
      cleanCode: `# Put -f right before the filename
tar -czf logs_backup.tar.gz logs

# Inspect first, then extract into a clean folder
tar -tzf unknown_bundle.tar.gz | head -n 20
mkdir -p /tmp/unpacked && tar -xzf unknown_bundle.tar.gz -C /tmp/unpacked`,
      whyBetter:
        'Keeping `f` last prevents creating stray files named `z`, and checking contents with `tar -tzf` before extracting into a dedicated folder prevents scattering files across `/home` or `/etc`.',
      rules: [
        'In `ln -s target link`, always put the existing target first and the new link name second.',
        'Always place `-f` last in `tar` flags (`-czf`, `-xzf`, `-tzf`), immediately before the filename.',
        'Always inspect unknown archives with `tar -tzf` before extracting them.',
        'Use `tar -xzf file.tar.gz -C target_dir` to unpack neatly into a chosen directory.',
      ],
    },
    practiceQuestionIds: ['lx-20', 'lx-21'],
  },

  // ===================== 13. PROCESSES =====================
  {
    id: 'kb-lx-processes',
    track: 'linux',
    topicGroupId: 'sysadmin',
    title: 'Processes: ps, grep, top & kill',
    subtitle: 'See what is running on a server, spot CPU hogs, and stop stuck programs gracefully.',
    readMinutes: 4,
    mentalModel:
      'Every running program in Linux is a **process** with a unique ID badge called a **PID** (Process ID). `ps aux` takes a snapshot photo of everyone in the building, `top` is a live security camera, and `kill` sends them a polite "please wrap up" note (`SIGTERM`) — or a forceful escort out (`SIGKILL`).',
    sections: [
      {
        heading: '1. Find Running Processes with `ps aux | grep`',
        body: '**`ps aux`** prints a snapshot of every running process on the system, showing the **USER**, **PID**, **%CPU**, **%MEM**, and the **COMMAND**. Pipe it into **`grep`** to find a specific app and grab its PID.',
        code: `# Find the running nginx process and its PID
ps aux | grep nginx

# Cleaner alternative that skips showing the grep command itself
pgrep -a nginx`,
        note: 'When you run `ps aux | grep nginx`, you may see a second line for `grep nginx` itself — check the command column so you grab the real service PID.',
      },
      {
        heading: '2. Watch Live CPU & Memory with `top`',
        body: 'When a server feels sluggish, run **`top`** (or **`htop`** if installed) to see a live leaderboard of processes sorted by CPU usage. Press **`P`** to sort by CPU, **`M`** to sort by memory, and **`q`** to quit.',
        code: `# Open live process monitor (press q to exit)
top

# One-shot snapshot of top 5 CPU-hungry processes (great in scripts)
ps aux --sort=-%cpu | head -n 6`,
      },
      {
        heading: '3. Stop Stuck Processes Cleanly (`kill` vs `kill -9`)',
        body: 'Despite its name, **`kill <PID>`** sends a polite shutdown signal (**`SIGTERM`**, signal `15`) so the app can finish writing files and close connections cleanly. Only use **`kill -9 <PID>`** (**`SIGKILL`**) as a last resort when a frozen process ignores `SIGTERM`.',
        code: `# Step 1: Ask the process to shut down gracefully (SIGTERM)
kill 890

# Step 2: Check if it actually exited
ps -p 890

# Step 3: Last resort ONLY if it is still frozen (SIGKILL)
kill -9 890`,
        note: 'If a process is managed by `systemd` (like `nginx` or `postgres`), use `systemctl stop nginx` instead of `kill` — otherwise `systemd` may automatically restart it!',
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Locating a Running Process with `ps aux | grep`',
      caption: 'Click through the stages to see how `grep nginx` isolates the web server PID (`890`) from the full process list.',
      data: {
        stages: ['ps aux', '|', 'grep nginx'],
        lines: [
          { text: 'root      412  0.0  0.2 /usr/sbin/sshd -D', match: false },
          { text: 'www-data  890  0.3  1.1 nginx: worker process', match: true },
          { text: 'postgres 1024  0.5  2.4 postgres: main server', match: false },
          { text: 'learner  1180  0.1  0.8 python3 worker.py', match: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Jumping straight to `kill -9` on a database or web server',
        why: '`kill -9` (`SIGKILL`) kills the process instantly with zero cleanup, which can corrupt open database writes or leave stale lock files behind.',
        fix: 'Try graceful `kill <PID>` (`SIGTERM`) first, wait a few seconds, and use `kill -9` only if it refuses to exit.',
      },
      {
        mistake: 'Trying to `kill` a `systemd` service instead of stopping it via `systemctl`',
        why: '`systemd` watches critical services and will immediately spawn a new process if you kill the old one.',
        fix: 'Check `systemctl status <service>` and use `sudo systemctl stop <service>` or `restart`.',
      },
      {
        mistake: 'Killing the wrong PID from `ps aux | grep`',
        why: 'Reading the wrong column (like PPID or `%MEM`) or grabbing the `grep` line itself causes errors or stops the wrong program.',
        fix: 'Remember column 2 of `ps aux` is always the **PID**, or use `pgrep -a <name>` to show only PID + command.',
      },
    ],
    interviewTips: [
      'A classic interview question: "What is the difference between `kill` (`SIGTERM`, 15) and `kill -9` (`SIGKILL`, 9)?" Answer: "`SIGTERM` asks the process to shut down gracefully so it can flush data and release locks. `SIGKILL` forces the kernel to terminate it immediately — use it only as a last resort."',
      'If asked how to diagnose high CPU on a Linux box, walk through: "`top` or `ps aux --sort=-%cpu | head` to identify the PID, inspect what command it is running, check its logs, and gracefully restart or kill it if stuck."',
      'Bonus point: explain a **zombie process** (`Z` state in `ps`) — a finished child process waiting for its parent to read its exit code; `kill -9` cannot kill a zombie because it is already dead.',
    ],
    styleGuide: {
      title: 'Calm, Graceful Process Triage',
      messyCode: `# Blindly force-killing without checking or trying graceful stop
kill -9 890`,
      cleanCode: `# 1. Inspect the exact process first
ps aux | grep nginx

# 2. Ask it to stop gracefully, then verify
kill 890
ps -p 890`,
      whyBetter:
        'Verifying the PID first prevents killing the wrong program, and trying `kill` (`SIGTERM`) before `kill -9` protects open files and database transactions.',
      rules: [
        'Inspect the process (`ps aux | grep <name>` or `pgrep -a <name>`) before sending any signal.',
        'Always try graceful `kill <PID>` (`SIGTERM`) before forceful `kill -9` (`SIGKILL`).',
        'Use `systemctl stop/restart` for managed services instead of raw `kill`.',
        'Use `ps aux --sort=-%cpu | head` or `ps aux --sort=-%mem | head` for quick resource triage.',
      ],
    },
    practiceQuestionIds: ['lx-22'],
  },

  // ===================== 14. ENVIRONMENT VARIABLES =====================
  {
    id: 'kb-lx-env-vars',
    track: 'linux',
    topicGroupId: 'sysadmin',
    title: 'Environment Variables',
    subtitle: 'Store configuration in `$VAR`, pass it to child commands with `export`, and quote safely.',
    readMinutes: 4,
    mentalModel:
      'Think of environment variables as sticky notes taped to the wall of your terminal room. A plain variable (`APP_ENV=prod`) stays inside your own notepad, while **`export APP_ENV=prod`** pins it on the wall so every script or app you launch from that shell can read it too.',
    sections: [
      {
        heading: '1. Setting Variables & Exporting (`export`)',
        body: 'In Bash, there must be **no spaces** around the `=` sign when setting a variable. Use **`export`** so child processes (like Python scripts, Node apps, or subshells) inherit the variable. Put **`$`** in front of the name when reading its value back.',
        code: `# Set and export an environment variable (NO spaces around =)
export APP_ENV=production

# Read its value back with $
echo "$APP_ENV"
# Output: production`,
        note: 'Variables exported in a terminal only last for that terminal session. To make one permanent, add the `export` line to `~/.bashrc` (or `/etc/environment` system-wide).',
      },
      {
        heading: '2. Inspecting the Environment (`env` and `PATH`)',
        body: 'Run **`env`** (or `printenv`) to see every exported variable currently active. The most important variable in Linux is **`PATH`** — a colon-separated list of folders Bash searches whenever you type a command like `ls` or `python3`.',
        code: `# List all active environment variables
env

# Check which folders Linux searches for commands
echo "$PATH"

# Add a custom scripts folder to your PATH
export PATH="$HOME/scripts:$PATH"`,
      },
      {
        heading: '3. Double Quotes vs. Single Quotes',
        body: 'Quoting rules in Bash are simple and crucial: **double quotes `"..."`** expand `$VAR` into its value (while still protecting spaces), whereas **single quotes `\'...\'`** keep everything 100% literal.',
        code: `export APP_ENV=production

# Double quotes EXPAND the variable
echo "Running in $APP_ENV"
# Output: Running in production

# Single quotes keep $APP_ENV literal (no expansion)
echo 'Running in $APP_ENV'
# Output: Running in $APP_ENV`,
        note: 'Need to join a variable directly next to letters? Wrap the name in curly braces: `echo "\${APP_ENV}_backup.log"` → `production_backup.log`.',
      },
    ],
    visual: {
      type: 'variable-boxes',
      title: 'How Shell Environment Variables Expand',
      caption: 'Edit the values inside `APP_ENV` or `APP_PORT` to see how double-quoted `echo` expands them live.',
      data: {
        boxes: [
          { name: 'APP_ENV', value: 'production', type: 'env' },
          { name: 'APP_PORT', value: '8080', type: 'env' },
        ],
        template: 'echo "$APP_ENV running on port $APP_PORT"',
        result: 'production running on port 8080',
      },
    },
    gotchas: [
      {
        mistake: 'Putting spaces around `=`: `export APP_ENV = production`',
        why: 'Bash thinks `APP_ENV` is a command name and `=` and `production` are arguments, failing with `not a valid identifier` or `command not found`.',
        fix: 'Remove all spaces around `=`: `export APP_ENV=production`.',
      },
      {
        mistake: 'Forgetting `export` before launching an app or script',
        why: 'A plain `APP_ENV=production` exists only inside your current shell — Python or Node scripts launched from it will not see `APP_ENV`.',
        fix: 'Use `export APP_ENV=production` (or pass it inline for a single command: `APP_ENV=production python3 app.py`).',
      },
      {
        mistake: 'Overwriting `PATH` instead of appending to it: `export PATH="/my/bin"`',
        why: 'You just wiped out `/usr/bin` and `/bin`, so basic commands like `ls` and `grep` suddenly say `command not found`!',
        fix: 'Always include the existing `$PATH`: `export PATH="$HOME/bin:$PATH"`.',
      },
    ],
    interviewTips: [
      'Interviewers often ask: "What is the difference between `VAR=1` and `export VAR=1`?" Answer: "`VAR=1` is a local shell variable visible only in the current shell; `export VAR=1` makes it an environment variable inherited by child processes."',
      'Be ready to explain `PATH`: "When I type `grep`, Bash searches each colon-separated directory in `$PATH` from left to right and runs the first matching executable it finds. `which grep` shows which one wins."',
      'Know the quoting rule cold: double quotes (`"..."`) expand `$VAR`; single quotes (`\'...\'`) keep text literal.',
    ],
    styleGuide: {
      title: 'Clean, Safe Shell Variables',
      messyCode: `APP_ENV = production
export PATH=/home/learner/scripts
echo $APP_ENV`,
      cleanCode: `export APP_ENV="production"
export PATH="$HOME/scripts:$PATH"
echo "$APP_ENV"`,
      whyBetter:
        'Removing spaces around `=` fixes syntax errors, preserving `:$PATH` keeps system commands working, and double-quoting `"$APP_ENV"` prevents word-splitting bugs if a value ever contains spaces.',
      rules: [
        'Never put spaces around `=` in Bash assignments (`export APP_ENV="production"`).',
        'Use `UPPER_SNAKE_CASE` for exported environment variables (`APP_ENV`, `DB_HOST`).',
        'Always double-quote variable expansions (`echo "$APP_ENV"`, `cp "$src" "$dst"`).',
        'Always preserve `$PATH` when adding a new folder (`export PATH="$HOME/bin:$PATH"`).',
      ],
    },
    practiceQuestionIds: ['lx-23'],
  },

  // ===================== 15. SERVICES, DISK & PORTS =====================
  {
    id: 'kb-lx-services-disk-ports',
    track: 'linux',
    topicGroupId: 'sysadmin',
    title: 'Services, Disk & Ports',
    subtitle: 'Run the first-60-seconds server triage checklist with `systemctl`, `df`, `du`, and `ss`.',
    readMinutes: 5,
    mentalModel:
      'Think of troubleshooting a broken server like checking a car that will not start. Before tearing apart the engine, check four gauges read-only: **Fuel tank (`df -h` disk space)**, **Engine status (`systemctl status`)**, **Doors open (`ss -tulnp` ports)**, and **Dashboard warnings (`tail` / `journalctl` logs)**.',
    sections: [
      {
        heading: '1. Inspect & Manage Services with `systemctl`',
        body: 'Modern Linux servers use **`systemd`** to start, stop, and watch background services (daemons) like `nginx`, `postgresql`, and `sshd`. Always run **`systemctl status`** first — it is read-only and shows whether a service is `active (running)`, `failed`, or `inactive (dead)` along with its last few log lines.',
        code: `# Check service health safely (read-only)
systemctl status nginx

# Reload config without dropping active connections (preferred when supported)
sudo systemctl reload nginx

# Restart a crashed service, or enable it to start on boot
sudo systemctl restart nginx
sudo systemctl enable nginx`,
        note: 'Need deeper logs for a failed service? Run `journalctl -u nginx -n 30 --no-pager`.',
      },
      {
        heading: '2. Check Disk Space (`df -h`) & Find Space Hogs (`du`)',
        body: 'A full disk silently breaks logins, databases, and logging. Run **`df -h`** (**disk free**, human-readable) to see which partition is full. Then use **`du -sh`** (**disk usage**, summary + human-readable) to see which folder is eating all the space.',
        code: `# Check free space on every mounted drive
df -h

# Isolate the root mount quickly
df -h | grep /dev/sda1

# Find the biggest folders inside /var/log
du -sh /var/log/* | sort -hr | head -n 5`,
        note: 'If `df -h` says free space exists but writes still fail with `No space left on device`, check **`df -i`** — the disk may have run out of **inodes** (millions of tiny files).',
      },
      {
        heading: '3. Check Listening Ports with `ss -tulnp`',
        body: 'Is your web server actually listening on port 443, or is another app hogging that port? **`ss -tulnp`** (the modern replacement for `netstat -tulnp`) lists listening **T**CP and **U**DP sockets (**`-l`** listening, **`-n`** numeric ports, **`-p`** owning process & PID).',
        code: `# List all listening TCP/UDP ports with owning processes
ss -tulnp

# Verify which service owns HTTPS port 443
ss -tulnp | grep :443
# Output: tcp LISTEN 0 511 0.0.0.0:443 ... users:(("nginx",pid=890,fd=7))`,
        note: 'Run `sudo ss -tulnp` on a real server — without `sudo`, Linux hides the `-p` process name for services owned by other users.',
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Finding Which Process Owns Port 443',
      caption: 'Click through the stages to watch `ss -tulnp | grep :443` pinpoint `nginx` (PID `890`) listening on HTTPS.',
      data: {
        stages: ['ss -tulnp', '|', 'grep :443'],
        lines: [
          { text: 'tcp LISTEN 0.0.0.0:22   (sshd, pid=412)', match: false },
          { text: 'tcp LISTEN 0.0.0.0:80   (nginx, pid=890)', match: false },
          { text: 'tcp LISTEN 0.0.0.0:443  (nginx, pid=890)', match: true },
          { text: 'tcp LISTEN 127.0.0.1:5432 (postgres, pid=1024)', match: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Blindly running `systemctl restart` before checking `status` or logs',
        why: 'Restarting clears in-memory clues and can make a bad config fail harder — plus if the disk is 100% full, restarting will fail anyway.',
        fix: 'Inspect read-only first: `df -h`, `systemctl status <svc>`, `ss -tulnp`, and `tail` the logs.',
      },
      {
        mistake: 'Confusing `df` (filesystem free space) with `du` (folder disk usage)',
        why: 'Running `du -sh /` on a huge server crawls every single file and takes minutes when you just wanted the 1-second `df -h` overview.',
        fix: 'Start with `df -h` to find the full mount point, then drill down with `du -sh /var/* | sort -hr`.',
      },
      {
        mistake: 'Seeing `127.0.0.1:8080` in `ss -tulnp` and wondering why external users cannot connect',
        why: '`127.0.0.1` (localhost) only accepts connections from the same machine, whereas `0.0.0.0` accepts traffic on all network interfaces.',
        fix: 'Check the bind address in `ss -tulnp` (`127.0.0.1` vs `0.0.0.0`) whenever a service works locally but fails remotely.',
      },
    ],
    interviewTips: [
      'When asked "A user says the website is down — what are your first 4 commands?", deliver a calm, read-only sequence: "1) `df -h` to rule out a full disk, 2) `systemctl status nginx` to see if the service is active, 3) `ss -tulnp | grep :443` to confirm it is listening, and 4) `tail -n 50` / `journalctl -u nginx` to read the latest errors."',
      'Memorize the `ss -tulnp` flags: **`t`** TCP, **`u`** UDP, **`l`** listening, **`n`** numeric (fast, no DNS lookup), **`p`** process/PID.',
      'Bonus point: mention `df -i` (inodes) and deleted-but-still-open log files (`lsof +L1`) when asked why `df -h` says 100% full even after someone deleted a giant log file.',
    ],
    styleGuide: {
      title: 'Read-Only First Server Triage',
      messyCode: `# Guessing and restarting blindly without checking root cause
sudo systemctl restart nginx
du -sh /`,
      cleanCode: `# 1. Check disk mounts in 1 second
df -h

# 2. Check service state & listening port (read-only)
systemctl status nginx --no-pager
sudo ss -tulnp | grep :443

# 3. Drill into big log folders only if disk is high
du -sh /var/log/* | sort -hr | head -n 5`,
      whyBetter:
        'Gathering read-only evidence (`df -h`, `systemctl status`, `ss -tulnp`) takes under 30 seconds, avoids unnecessary downtime, and points directly to the real root cause.',
      rules: [
        'Always inspect read-only (`df -h`, `systemctl status`, `ss -tulnp`) before restarting services.',
        'Prefer `systemctl reload` over `restart` when applying config changes to live web servers.',
        'Start disk triage with `df -h`, then drill down into specific folders with `du -sh <dir>/* | sort -hr`.',
        'Check `127.0.0.1` vs `0.0.0.0` in `ss -tulnp` whenever a service is unreachable externally.',
      ],
    },
    practiceQuestionIds: ['lx-24', 'lx-27', 'lx-28'],
  },
  {
    id: 'kb-lx-error-handling',
    track: 'linux',
    topicGroupId: 'pipes-redirect',
    title: 'Error Handling ($?, && / ||, 2> & set -euo pipefail)',
    subtitle: 'How Bash reports success or failure through exit codes, handles fallbacks, and stops broken scripts early.',
    readMinutes: 5,
    mentalModel:
      'Bash does not have `try / except`. Instead, every single Linux command quietly stamps a secret return ticket called an **exit code** (`$?`): **`0` means success** ("0 problems"), and **any non-zero number (`1`–`255`) means failure**. Every error-handling pattern in Bash simply reacts to that number.',
    sections: [
      {
        heading: '1. Exit Codes (`$?`) & Quiet Checks (`grep -q`)',
        body: 'Right after any command runs, **`$?`** holds its exit code (`0` = succeeded, non-zero = failed). Commands like **`grep -q`** (quiet) print nothing on purpose — they only set `$?` so your script can branch cleanly.',
        code: `grep -q "ERROR" server.log
echo $?   # 0 if found, 1 if not found

test -f config.yaml
echo $?   # 0 if file exists, 1 if missing`,
        note: 'Always check `$?` immediately — the very next command (even `echo`) overwrites `$?` with its own exit code.',
      },
      {
        heading: '2. Conditional Chaining (`&&` and `||`)',
        body: '**`cmd1 && cmd2`** runs `cmd2` **only if `cmd1` succeeded** (exit `0`). **`cmd1 || cmd2`** runs `cmd2` **only if `cmd1` failed** (exit non-zero). Combining them gives you crisp one-line fallbacks and health checks.',
        code: `# Run fallback if config is missing (and hide the raw error)
cat missing.conf 2>/dev/null || echo "Using defaults"

# Branch on whether CRITICAL appears in logs
grep -q "CRITICAL" server.log && echo "Critical alert" || echo "No critical errors"`,
      },
      {
        heading: '3. Separating Normal Output (`1>`) From Errors (`2>`)',
        body: 'Errors travel on stream **`2`** (`stderr`), separate from normal output on stream **`1`** (`stdout`). Use **`2> errors.log`** to capture error messages into a log file, **`2>/dev/null`** to silence expected noise, or **`> all.log 2>&1`** to combine both streams.',
        code: `# Save stderr to a dedicated error log
cat missing.conf 2> errors.log

# Silence noisy "Permission denied" errors during find
find /etc -name "*.conf" 2>/dev/null

# Log both stdout and stderr together (for cron jobs)
./scripts/backup.sh >> /var/log/backup.log 2>&1`,
      },
      {
        heading: '4. Fail-Fast Scripts With `set -euo pipefail`',
        body: 'By default, a Bash script **keeps blindly running** even after a line fails (potentially deleting the wrong folder!). Adding **`set -euo pipefail`** at the top of production scripts stops immediately on any error, catches misspelled variables (`-u`), and catches failures hidden inside pipes (`pipefail`).',
        code: `#!/usr/bin/env bash
set -euo pipefail

# If cd fails, the script stops right here instead of deleting current folder!
cd /var/tmp/old_cache
rm -rf ./*`,
        note: 'When `set -e` is active, commands intentionally followed by `|| fallback` will NOT abort the script.',
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'How stderr (`2>`) & Fallback (`||`) Work Together',
      caption: 'Stream 2 goes to `/dev/null` while exit code `1` triggers the `||` fallback command.',
      data: {
        stages: ['cat missing.conf 2>/dev/null', 'Exit Code = 1 (||)', 'echo "Using defaults"'],
        lines: [
          { text: 'cat: missing.conf: No such file (discarded via 2>/dev/null)', match: false },
          { text: 'Using defaults', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Assuming `cmd1 | cmd2` fails when `cmd1` crashes',
        why: 'Without `set -o pipefail`, a pipeline only reports the exit code of the **last** command (`cmd2`), hiding earlier crashes.',
        fix: 'Add `set -euo pipefail` at the top of every Bash script so any failed stage in a pipe is caught.',
      },
      {
        mistake: 'Writing `cmd 2>&1 > output.log` in the wrong order',
        why: 'Bash evaluates redirections left to right, so `2>&1` copies stderr to the screen BEFORE stdout gets redirected to the file.',
        fix: 'Always put the file first and `2>&1` second: `cmd > output.log 2>&1`.',
      },
      {
        mistake: 'Hiding errors with `2>/dev/null` during debugging',
        why: 'Throwing away stderr hides permission errors, typos, and missing files while you are trying to figure out why a script broke.',
        fix: 'Only use `2>/dev/null` for known, expected noise (like `find` permission warnings), and log real errors with `2> errors.log`.',
      },
    ],
    interviewTips: [
      'If asked "What does `set -euo pipefail` do?", break it down cleanly: **`-e`** exits on error, **`-u`** errors on unset variables, and **`-o pipefail`** ensures a pipeline fails if ANY command in the pipe fails.',
      'Be ready to explain exit codes: **`0`** = success, **non-zero (`1`–`255`)** = error, checked via **`$?`**, and acted on with **`&&`** (on success) and **`||`** (on failure).',
      'Know the classic `grep -q` pattern: interviewers love `grep -q "pattern" file && ... || ...` because it avoids messy subshells and unnecessary output.',
    ],
    styleGuide: {
      title: 'Fail-Safe Bash Scripting',
      messyCode: `#!/bin/bash
cd /opt/app/cache
rm -rf *
cat config.ini > /dev/null`,
      cleanCode: `#!/usr/bin/env bash
set -euo pipefail

cd /opt/app/cache || { echo "Cache folder missing" >&2; exit 1; }
rm -rf ./*
cat config.ini 2>/dev/null || echo "Using defaults"`,
      whyBetter:
        'Without `set -euo pipefail` or `|| exit 1`, a failed `cd` leaves the script in the wrong directory and `rm -rf *` wipes the wrong files. Writing error messages to `>&2` keeps stderr clean.',
      rules: [
        'Start production Bash scripts with `set -euo pipefail`.',
        'Guard dangerous commands (`cd`, `rm`, `mv`) with `|| exit 1` or `set -e`.',
        'Write your own script error messages to stderr using `echo "Error: ..." >&2`.',
        'Use `grep -q` instead of piping `grep` to `wc -l` when you only need a yes/no check.',
      ],
    },
    practiceQuestionIds: ['lx-31', 'lx-32', 'lx-33'],
  },
  {
    id: 'kb-lx-systemd',
    track: 'linux',
    topicGroupId: 'sysadmin',
    title: 'Managing Services With systemd (systemctl & journalctl)',
    subtitle: 'Controlling background daemons, writing clean .service unit files, and diagnosing crashes with journalctl.',
    readMinutes: 6,
    mentalModel:
      'Think of **`systemd`** as the control room of a Linux server. Instead of starting programs manually in random terminals, `systemd` launches every background daemon in dependency order, restarts crashed apps automatically, and pipes every service\'s stdout/stderr into a centralized flight recorder called **`journalctl`**.',
    sections: [
      {
        heading: '1. Service Lifecycle: `status`, `start`, `stop`, `reload` vs. `restart`',
        body: 'Always inspect with **`systemctl status`** first — it is read-only and shows whether a unit is `active (running)`, `inactive (dead)`, or `failed`. When updating config files on a live web server like `nginx`, prefer **`reload`** (re-reads config with zero downtime) over **`restart`** (stops and restarts the process, dropping live connections).',
        code: `# Read-only inspection (always start here)
systemctl status nginx --no-pager

# Graceful zero-downtime config refresh
sudo systemctl reload nginx

# Full stop + start (when binaries or env vars change)
sudo systemctl restart worker`,
        note: 'Use `systemctl is-active nginx` in scripts — it prints `active` and returns exit code `0` (or `3` if stopped/failed).',
      },
      {
        heading: '2. Boot Persistence: `start` vs. `enable` (`enable --now`)',
        body: 'A classic beginner surprise: **`systemctl start`** only starts a service **right now** (it stays dead after a reboot), while **`systemctl enable`** only schedules it for the **next boot** (it does NOT start it now). Adding **`--now`** does both cleanly in one command.',
        code: `# Start immediately AND enable on every future reboot
sudo systemctl enable --now redis

# Stop immediately AND disable on future reboots
sudo systemctl disable --now redis

# Check boot state in scripts
systemctl is-enabled redis`,
      },
      {
        heading: '3. Anatomy of a `.service` Unit File & `daemon-reload`',
        body: 'Custom services live in **`/etc/systemd/system/<name>.service`** and have three short sections: **`[Unit]`** (description & startup order), **`[Service]`** (what command to run, as which user, and restart policy), and **`[Install]`** (when to start at boot). Whenever you create or edit a `.service` file, you **must** run **`sudo systemctl daemon-reload`** so `systemd` re-reads it.',
        code: `# /etc/systemd/system/worker.service
[Unit]
Description=Background Job Worker
After=network.target redis.service

[Service]
User=app
WorkingDirectory=/opt/worker
ExecStart=/usr/bin/python3 /opt/worker/main.py
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target`,
        note: 'After saving `/etc/systemd/system/worker.service`, always run `sudo systemctl daemon-reload` before `systemctl restart worker`.',
      },
      {
        heading: '4. Finding Crashes & Reading Logs With `--failed` & `journalctl`',
        body: 'When a server misbehaves, run **`systemctl --failed`** to list every crashed unit immediately. Then pull that unit\'s structured logs with **`journalctl -u <service>`** — add **`-p err`** for error lines only, **`-n 30`** for the last 30 lines, or **`-f`** to follow live logs.',
        code: `# List every failed service on the host
systemctl --failed

# Read logs for worker.service (last 30 lines, no pager)
journalctl -u worker -n 30 --no-pager

# Filter to errors only since 1 hour ago
journalctl -u worker -p err --since "1 hour ago"`,
      },
    ],
    visual: {
      type: 'linux-pipe',
      title: 'Standard systemd Outage Triage Flow',
      caption: 'Spot the failed unit → inspect `journalctl -u` → fix dependency → restart cleanly.',
      data: {
        stages: ['systemctl --failed', 'journalctl -u worker -p err', 'start redis && restart worker'],
        lines: [
          { text: 'worker.service loaded failed failed Background Job Worker', match: true },
          { text: 'ERROR: Cannot connect to redis://127.0.0.1:6379', match: true },
          { text: 'redis.service + worker.service → active (running)', match: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Editing a `.service` file and running `systemctl restart` without `daemon-reload`',
        why: '`systemd` caches unit files in memory, so your edits are ignored until you tell `systemd` to reload unit definitions.',
        fix: 'Always run **`sudo systemctl daemon-reload`** right after editing or adding any file in `/etc/systemd/system/`.',
      },
      {
        mistake: 'Running `systemctl start redis` and assuming it will survive a server reboot',
        why: '`start` only launches the process for the current session; without `enable`, it stays stopped after a reboot.',
        fix: 'Use **`sudo systemctl enable --now redis`** (or verify afterwards with `systemctl is-enabled redis`).',
      },
      {
        mistake: 'Using `kill -9` on a `systemd`-managed service to stop it',
        why: 'Services with `Restart=always` or `Restart=on-failure` are immediately respawned by `systemd` when killed directly.',
        fix: 'Always manage daemon lifecycles through **`sudo systemctl stop <service>`** or **`restart`**.',
      },
    ],
    interviewTips: [
      '**"What is the difference between `systemctl reload` and `restart`?"** — `reload` tells the running daemon to re-read its config files without dropping active connections (zero downtime); `restart` stops and starts a brand-new process.',
      '**"What is the difference between `start` and `enable`?"** — `start` affects the service **right now**; `enable` creates a boot symlink so it starts automatically after a **reboot** (`enable --now` does both).',
      '**"How do you deploy a new `.service` file and troubleshoot it if it fails?"** — Put it in `/etc/systemd/system/`, run `sudo systemctl daemon-reload`, `sudo systemctl enable --now <svc>`, and inspect failures with `systemctl status <svc>` and `journalctl -u <svc> -p err`.',
    ],
    styleGuide: {
      title: 'Production-Safe Background Services',
      messyCode: `# Fragile hack: runs as root, dies on reboot, no log rotation
nohup python3 /opt/worker/main.py > /tmp/worker.log 2>&1 &`,
      cleanCode: `# /etc/systemd/system/worker.service
[Unit]
Description=Background Job Worker
After=network.target redis.service

[Service]
User=app
ExecStart=/usr/bin/python3 /opt/worker/main.py
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target`,
      whyBetter:
        'A proper `.service` unit runs under a least-privilege user (`User=app`), waits for dependencies (`After=redis.service`), restarts cleanly on crashes, survives reboots, and logs natively to `journalctl`.',
      rules: [
        'Always set a non-root `User=` in `[Service]` unless root is strictly required.',
        'Declare dependencies with `After=` / `Wants=` so services boot in the right order.',
        'Set `Restart=on-failure` and `RestartSec=5` to recover from transient crashes without tight crash loops.',
        'Run `sudo systemctl daemon-reload` after every `.service` edit and verify with `systemctl status` + `journalctl -u`.',
      ],
    },
    practiceQuestionIds: ['lx-24', 'lx-34', 'lx-35', 'lx-36', 'lx-37', 'lx-38'],
  },
];
