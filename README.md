# CodeCaml

Interactive, browser-based scripting practice and textbook handbook for **Python, Linux Bash, SQL, and PowerShell** — built for beginners and System Support Engineers preparing for technical interviews.

## Features

- **137 Hands-On Practice Questions** across 4 difficulty tiers (`Beginner`, `Easy`, `Core`, `Interview`) in Python (39, including everyday Mini-Tools), Linux Bash (38, including `systemd` & `journalctl`), SQL (24), and PowerShell (36, including Christmas Tree & Mini Poker projects).
- **100% In-Browser Execution (Zero Backend):**
  - Real Python 3 via Pyodide WebAssembly
  - Real SQLite 3 via `sql.js` WebAssembly
  - Virtual Linux Bash & PowerShell 7 sandboxes (pipes, redirection, exit codes, `try / catch` + `-ErrorAction Stop`, Public/Private modules)
- **64-Chapter Textbook Knowledge Base** with interactive diagrams, common pitfalls, interview tips, and clean-code comparisons.
- **Printable 3-Column A4 Landscape Cheatsheets** (48 patterns, vector PDF export) + **PyLib** library guide for sysadmins.
- **Anti-Spoiler Practice Mode:** Blank Challenge first, guided fill-blank fallback, silent Tab autocomplete (`Auto: On / Off`), Light & One Dark themes, and private browser `localStorage` progress.

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```
