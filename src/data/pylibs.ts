export type PyLibCategory =
  | 'SysAdmin & Ops'
  | 'Built-in'
  | 'Automation'
  | 'Web & APIs'
  | 'Data & AI'
  | 'Testing';

export interface PyLibEntry {
  id: string;
  name: string;
  category: PyLibCategory;
  builtin: boolean;
  installCmd: string;
  tagline: string;
  explanation: string;
  bestFor: string;
  keyTools: { name: string; desc: string }[];
  example: string;
}

export const PYLIB_CATEGORIES: PyLibCategory[] = [
  'SysAdmin & Ops',
  'Built-in',
  'Automation',
  'Web & APIs',
  'Data & AI',
  'Testing',
];

export const PYTHON_LIBRARIES: PyLibEntry[] = [
  // SYSADMIN & OPS (System Support Essentials)
  {
    id: 'psutil',
    name: 'psutil',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install psutil',
    tagline: 'Check CPU, RAM, disk usage, and running processes on Windows & Linux.',
    explanation:
      'Gives you one clean cross-platform Python API for system health metrics — no need to parse different `top`, `df`, or `Get-Process` outputs across operating systems.',
    bestFor: 'Server health checks, disk-space alerts, spotting runaway CPU/memory processes.',
    keyTools: [
      { name: 'psutil.cpu_percent(interval=1)', desc: 'Measure live CPU usage percentage' },
      { name: 'psutil.virtual_memory().percent', desc: 'Check current RAM usage percentage' },
      { name: 'psutil.disk_usage("/")', desc: 'Check free and used disk space on a drive' },
      { name: 'psutil.process_iter(["name", "cpu_percent"])', desc: 'Loop through all running processes safely' },
    ],
    example: `import psutil

cpu = psutil.cpu_percent(interval=1)
ram = psutil.virtual_memory().percent
disk = psutil.disk_usage("/").percent
print(f"CPU: {cpu}% | RAM: {ram}% | Disk: {disk}%")`,
  },
  {
    id: 'paramiko',
    name: 'paramiko',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install paramiko',
    tagline: 'Connect to remote Linux servers via SSH and transfer files over SFTP.',
    explanation:
      'Lets your Python scripts log into remote servers using SSH keys or passwords, run diagnostic commands across dozens of hosts, and pull log files back via SFTP.',
    bestFor: 'Checking uptime/disk across Linux fleets, pulling remote logs, automated restarts.',
    keyTools: [
      { name: 'ssh.connect(host, username=..., key_filename=...)', desc: 'Open an SSH session to a server' },
      { name: 'ssh.exec_command("df -h")', desc: 'Run a remote shell command and read stdout/stderr' },
      { name: 'ssh.open_sftp()', desc: 'Upload or download files securely over SFTP' },
    ],
    example: `import paramiko

ssh = paramiko.SSHClient()
ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
ssh.connect("10.0.1.20", username="admin", key_filename="~/.ssh/id_ed25519")
_, stdout, _ = ssh.exec_command("uptime")
print(stdout.read().decode())
ssh.close()`,
  },
  {
    id: 'fabric',
    name: 'fabric',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install fabric',
    tagline: 'Simpler high-level SSH runner built on top of Paramiko.',
    explanation:
      'Wraps Paramiko into cleaner one-liners for running remote commands (`c.run`), running `sudo` tasks (`c.sudo`), and uploading/downloading files (`c.put` / `c.get`).',
    bestFor: 'Quick multi-server maintenance tasks, patching scripts, remote service restarts.',
    keyTools: [
      { name: 'Connection("web-01")', desc: 'Open a clean SSH connection object' },
      { name: 'c.run("systemctl status nginx")', desc: 'Run a command and inspect `.stdout` / `.ok`' },
      { name: 'c.get("/var/log/syslog", "local.log")', desc: 'Download a remote file in one line' },
    ],
    example: `from fabric import Connection

with Connection("admin@10.0.1.20") as c:
    res = c.run("df -h /", hide=True)
    print(res.stdout)`,
  },
  {
    id: 'netmiko',
    name: 'netmiko',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install netmiko',
    tagline: 'Automate SSH commands on network switches, routers, and firewalls.',
    explanation:
      'Handles tricky network device prompts (Cisco IOS, Juniper, Arista, FortiGate, etc.) automatically so you can pull interface status or back up configs safely.',
    bestFor: 'Backing up switch/router configs, checking VLAN/port status, network audits.',
    keyTools: [
      { name: 'ConnectHandler(**device)', desc: 'Connect to a network device by vendor type' },
      { name: 'conn.send_command("show ip int brief")', desc: 'Run a read-only diagnostic command' },
      { name: 'conn.send_config_set(cmds)', desc: 'Push configuration changes cleanly' },
    ],
    example: `from netmiko import ConnectHandler

switch = {"device_type": "cisco_ios", "host": "10.0.0.1", "username": "netops", "password": "secret"}
with ConnectHandler(**switch) as conn:
    print(conn.send_command("show ip interface brief"))`,
  },
  {
    id: 'pywin32',
    name: 'pywin32',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install pywin32',
    tagline: 'Control Windows Services, Event Logs, Registry, and COM apps from Python.',
    explanation:
      'Gives Python direct access to native Windows APIs so support engineers can check Windows services, read Event Viewer entries, or automate Outlook/Excel on Windows.',
    bestFor: 'Windows Server support, checking service states, reading Windows Event Logs.',
    keyTools: [
      { name: 'win32serviceutil.QueryServiceStatus("Spooler")', desc: 'Check whether a Windows service is running' },
      { name: 'win32serviceutil.RestartService("Spooler")', desc: 'Restart a stuck Windows service' },
      { name: 'win32evtlog.OpenEventLog(None, "System")', desc: 'Read Windows System or Application Event Logs' },
    ],
    example: `import win32serviceutil

status = win32serviceutil.QueryServiceStatus("Spooler")[1]
print("Running" if status == 4 else "Not Running")`,
  },
  {
    id: 'pyodbc',
    name: 'pyodbc',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install pyodbc',
    tagline: 'Connect Python to SQL Server, PostgreSQL, MySQL, or Oracle via ODBC.',
    explanation:
      'Essential in enterprise support environments running Microsoft SQL Server or mixed databases. Lets you run health queries, check blocked jobs, or export query results.',
    bestFor: 'Database health checks, automated SQL Server reports, support ticket data lookups.',
    keyTools: [
      { name: 'pyodbc.connect(conn_str)', desc: 'Open a database connection via ODBC driver' },
      { name: 'cursor.execute(sql, params)', desc: 'Run parameterized SQL queries safely' },
      { name: 'cursor.fetchall()', desc: 'Fetch all result rows as a list' },
    ],
    example: `import pyodbc

conn = pyodbc.connect("DRIVER={ODBC Driver 18 for SQL Server};SERVER=db-01;DATABASE=Ops;Trusted_Connection=yes;")
cur = conn.cursor()
cur.execute("SELECT name, state_desc FROM sys.databases")
for row in cur.fetchall():
    print(row.name, row.state_desc)`,
  },
  {
    id: 'pyyaml',
    name: 'PyYAML',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install pyyaml',
    tagline: 'Read and write YAML config files (Docker, Kubernetes, Ansible, CI/CD).',
    explanation:
      'Parses `.yaml` / `.yml` configuration files straight into Python dictionaries using `yaml.safe_load()`, making config audits and automated updates painless.',
    bestFor: 'Validating Docker Compose or Kubernetes manifests, editing app configs safely.',
    keyTools: [
      { name: 'yaml.safe_load(file)', desc: 'Safely parse YAML into a Python dictionary' },
      { name: 'yaml.safe_dump(data, file)', desc: 'Write a dictionary back into clean YAML' },
    ],
    example: `import yaml

with open("config.yaml") as f:
    cfg = yaml.safe_load(f)
print(cfg["server"]["port"])`,
  },
  {
    id: 'python-dotenv',
    name: 'python-dotenv',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install python-dotenv',
    tagline: 'Load passwords, tokens, and server hostnames safely from a `.env` file.',
    explanation:
      'Keeps sensitive credentials out of your scripts and Git history by reading key-value pairs from a local `.env` file into `os.getenv()`.',
    bestFor: 'Securing API tokens, SMTP passwords, and DB connection strings in support scripts.',
    keyTools: [
      { name: 'load_dotenv()', desc: 'Load variables from `.env` into environment' },
      { name: 'os.getenv("DB_PASS")', desc: 'Read a secret value safely in code' },
    ],
    example: `import os
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("ALERT_API_KEY")
print("Key loaded:", bool(api_key))`,
  },
  {
    id: 'rich',
    name: 'rich',
    category: 'SysAdmin & Ops',
    builtin: false,
    installCmd: 'pip install rich',
    tagline: 'Print crisp color tables, status badges, and progress bars in the terminal.',
    explanation:
      'Turns plain walls of terminal text into readable color-coded health tables, spinners, and clear tracebacks for internal support CLI tools.',
    bestFor: 'Server status dashboards in the terminal, readable audit output, progress bars.',
    keyTools: [
      { name: 'Console().print("[green]OK[/]")', desc: 'Print styled, colored status messages' },
      { name: 'Table(title="Servers")', desc: 'Build clean aligned tables in the terminal' },
      { name: 'track(items)', desc: 'Wrap any loop with an instant progress bar' },
    ],
    example: `from rich.console import Console
from rich.table import Table

table = Table(title="Server Health")
table.add_column("Host"); table.add_column("Status")
table.add_row("web-01", "[green]Online[/]")
Console().print(table)`,
  },

  // BUILT-IN (Standard Library)
  {
    id: 'pathlib',
    name: 'pathlib',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `from pathlib import Path`',
    tagline: 'Work with files and folders cleanly across Windows, Mac, and Linux.',
    explanation:
      'Replaces messy string path joining (`"folder/" + name`) with clean path objects. You can check if files exist, list folder contents, and read or write text in one line.',
    bestFor: 'Organizing files, reading configs, scanning folders for logs or CSVs.',
    keyTools: [
      { name: 'Path("data") / "file.txt"', desc: 'Join folder and file paths safely on any OS' },
      { name: 'path.exists()', desc: 'Check if a file or folder exists' },
      { name: 'path.read_text()', desc: 'Read a whole text file in one line' },
      { name: 'path.glob("*.log")', desc: 'Find all files matching a wildcard pattern' },
    ],
    example: `from pathlib import Path

logs_dir = Path("logs")
for file in logs_dir.glob("*.log"):
    print(file.name, file.stat().st_size)`,
  },
  {
    id: 'json',
    name: 'json',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import json`',
    tagline: 'Read and write JSON data for APIs and config files.',
    explanation:
      'Turns JSON text into regular Python dictionaries and lists (`loads`), or converts Python data back into clean JSON text (`dumps`) for saving or sending over the web.',
    bestFor: 'Parsing API responses, reading settings files, saving structured script output.',
    keyTools: [
      { name: 'json.loads(text)', desc: 'Parse a JSON string into a Python dict/list' },
      { name: 'json.dumps(obj, indent=2)', desc: 'Format Python data into pretty JSON text' },
      { name: 'json.load(file)', desc: 'Read JSON directly from an open file' },
      { name: 'json.dump(obj, file)', desc: 'Write Python data straight to a `.json` file' },
    ],
    example: `import json

raw = '{"user": "Maya", "roles": ["admin", "dev"]}'
data = json.loads(raw)
print(data["user"])  # Maya`,
  },
  {
    id: 'csv',
    name: 'csv',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import csv`',
    tagline: 'Read and write spreadsheet-style CSV files without extra installs.',
    explanation:
      'Handles commas inside quotes, headers, and row splitting properly so you never break data by doing `.split(",")` on real-world CSV files.',
    bestFor: 'Quick scripts that import or export simple tables when you do not need full pandas.',
    keyTools: [
      { name: 'csv.DictReader(f)', desc: 'Read each row as a dictionary using column headers' },
      { name: 'csv.writer(f)', desc: 'Write lists of values cleanly as CSV rows' },
      { name: 'csv.DictWriter(f, fieldnames)', desc: 'Write dictionaries straight to CSV with headers' },
    ],
    example: `import csv

with open("employees.csv", newline="") as f:
    for row in csv.DictReader(f):
        print(row["name"], row["salary"])`,
  },
  {
    id: 'datetime',
    name: 'datetime',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `from datetime import datetime, timedelta`',
    tagline: 'Work with dates, timestamps, formatting, and time differences.',
    explanation:
      'Lets you grab the current date/time, add or subtract days/hours (`timedelta`), and format dates cleanly into strings like `2026-12-07`.',
    bestFor: 'Timestamping backup files, calculating deadlines, filtering logs by date.',
    keyTools: [
      { name: 'datetime.now()', desc: 'Get current local date and time' },
      { name: 'dt.strftime("%Y-%m-%d")', desc: 'Format a date into clean text' },
      { name: 'timedelta(days=7)', desc: 'Add or subtract days, hours, or minutes' },
    ],
    example: `from datetime import datetime, timedelta

today = datetime.now()
next_week = today + timedelta(days=7)
print(next_week.strftime("%Y-%m-%d"))`,
  },
  {
    id: 're',
    name: 're',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import re`',
    tagline: 'Search, extract, and replace text using pattern matching (regex).',
    explanation:
      'When plain `.find()` or `.replace()` is not enough, `re` lets you match patterns like emails, phone numbers, dates, or error codes inside messy text.',
    bestFor: 'Pulling numbers or IDs out of logs, validating user input, cleaning text.',
    keyTools: [
      { name: 're.findall(pattern, text)', desc: 'Return every match as a list' },
      { name: 're.search(pattern, text)', desc: 'Find the first match anywhere in text' },
      { name: 're.sub(pattern, new, text)', desc: 'Replace matching patterns with new text' },
    ],
    example: `import re

log = "Order #4021 failed; retry Order #4022"
ids = re.findall(r"#\\d+", log)
print(ids)  # ['#4021', '#4022']`,
  },
  {
    id: 'collections',
    name: 'collections',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `from collections import Counter, defaultdict`',
    tagline: 'Supercharged containers like instant counters and auto-default dictionaries.',
    explanation:
      'Saves boilerplate code when counting items or grouping values. `Counter` tallies any list in a single line.',
    bestFor: 'Frequency counts, grouping records, finding top-N most common items.',
    keyTools: [
      { name: 'Counter(items)', desc: 'Count how often every item appears' },
      { name: 'counter.most_common(3)', desc: 'Get the top 3 most frequent items' },
      { name: 'defaultdict(list)', desc: 'Dictionary that auto-creates empty lists for new keys' },
    ],
    example: `from collections import Counter

colors = ["red", "blue", "red", "green", "red"]
counts = Counter(colors)
print(counts.most_common(1))  # [('red', 3)]`,
  },
  {
    id: 'subprocess',
    name: 'subprocess',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import subprocess`',
    tagline: 'Run Linux, PowerShell, or terminal commands from inside Python.',
    explanation:
      'Bridges Python with the operating system shell so your Python scripts can trigger Git, Docker, or system tools and capture their output safely.',
    bestFor: 'DevOps scripts, chaining CLI tools with Python logic, automated checks.',
    keyTools: [
      { name: 'subprocess.run(cmd, capture_output=True, text=True)', desc: 'Run a command and capture stdout/stderr' },
      { name: 'result.returncode', desc: 'Check if the command succeeded (`0` means OK)' },
      { name: 'result.stdout', desc: 'Read the printed output as a string' },
    ],
    example: `import subprocess

res = subprocess.run(["git", "status", "-s"], capture_output=True, text=True)
print(res.stdout)`,
  },
  {
    id: 'shutil',
    name: 'shutil',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import shutil`',
    tagline: 'Copy folders, move files, check free disk space, and build archive backups.',
    explanation:
      'Handles high-level file operations that `pathlib` does not — like copying whole directories, checking drive space (`disk_usage`), and zipping backup folders in one call.',
    bestFor: 'Automated folder backups, rotating old logs, checking disk capacity before writing.',
    keyTools: [
      { name: 'shutil.disk_usage("/")', desc: 'Get total, used, and free bytes on a disk' },
      { name: 'shutil.copytree(src, dst)', desc: 'Copy an entire folder and all subfolders' },
      { name: 'shutil.make_archive("bk", "zip", "logs")', desc: 'Zip an entire folder in one line' },
      { name: 'shutil.which("python")', desc: 'Find where a CLI tool is installed in PATH' },
    ],
    example: `import shutil

total, used, free = shutil.disk_usage("/")
free_gb = free // (1024 ** 3)
print(f"Free disk space: {free_gb} GB")`,
  },
  {
    id: 'logging',
    name: 'logging',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import logging`',
    tagline: 'Write timestamped INFO, WARNING, and ERROR logs to files cleanly.',
    explanation:
      'Way better than `print()` for scheduled support scripts. Automatically adds timestamps, severity levels, and writes to rotating log files so you can debug overnight failures.',
    bestFor: 'Audit trails for cron/scheduled jobs, troubleshooting unattended automation scripts.',
    keyTools: [
      { name: 'logging.basicConfig(filename="app.log", level=logging.INFO)', desc: 'Configure log file & level in one line' },
      { name: 'logging.info("Backup started")', desc: 'Record normal progress events' },
      { name: 'logging.error("Connection failed")', desc: 'Highlight errors clearly in the log' },
    ],
    example: `import logging

logging.basicConfig(
    filename="support.log",
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
)
logging.info("Health check started")
logging.warning("Disk usage over 85%")`,
  },
  {
    id: 'argparse',
    name: 'argparse',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import argparse`',
    tagline: 'Add command-line flags like `--host` and `--port` to your support scripts.',
    explanation:
      'Turns any one-off script into a reusable team CLI tool with named flags, default values, input validation, and an automatic `--help` screen.',
    bestFor: 'Building reusable admin tools that teammates can run without editing code.',
    keyTools: [
      { name: 'ArgumentParser(description=...)', desc: 'Create a CLI parser with auto `--help`' },
      { name: 'parser.add_argument("--host", required=True)', desc: 'Define required or optional flags' },
      { name: 'args = parser.parse_args()', desc: 'Read user-supplied flags into `args.host`' },
    ],
    example: `import argparse

parser = argparse.ArgumentParser(description="Check server port")
parser.add_argument("--host", required=True)
parser.add_argument("--port", type=int, default=443)
args = parser.parse_args()
print(f"Checking {args.host}:{args.port}")`,
  },
  {
    id: 'socket',
    name: 'socket',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import socket`',
    tagline: 'Test if TCP ports are open and resolve server hostnames or IPs.',
    explanation:
      'Lets you build fast, zero-dependency port checkers (like `nc -zv` or `Test-NetConnection`) to verify databases, web servers, or firewalls are reachable.',
    bestFor: 'Checking if ports 22/80/443/1433/5432 are open, DNS lookups, quick outage checks.',
    keyTools: [
      { name: 'socket.create_connection((host, port), timeout=3)', desc: 'Test if a TCP port accepts connections' },
      { name: 'socket.gethostbyname("example.com")', desc: 'Resolve a domain name to an IP address' },
      { name: 'socket.gethostname()', desc: 'Get the current machine hostname' },
    ],
    example: `import socket

try:
    with socket.create_connection(("127.0.0.1", 443), timeout=3):
        print("Port 443 is OPEN")
except OSError:
    print("Port 443 is CLOSED")`,
  },
  {
    id: 'smtplib',
    name: 'smtplib',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import smtplib`',
    tagline: 'Send automated alert emails when a server, disk, or job fails.',
    explanation:
      'Talks directly to your company SMTP mail relay so Python health checks can email your support team the moment something breaks.',
    bestFor: 'Disk full alerts, nightly backup summaries, failed job notifications.',
    keyTools: [
      { name: 'smtplib.SMTP(host, 587)', desc: 'Connect to an SMTP mail server' },
      { name: 'server.starttls()', desc: 'Upgrade the mail connection to encrypted TLS' },
      { name: 'server.send_message(msg)', desc: 'Send a formatted `EmailMessage` cleanly' },
    ],
    example: `import smtplib
from email.message import EmailMessage

msg = EmailMessage()
msg["Subject"] = "Alert: web-01 Disk 92%"
msg["From"] = "alerts@company.com"
msg["To"] = "support@company.com"
msg.set_content("Disk /var is at 92% on web-01.")`,
  },
  {
    id: 'zipfile',
    name: 'zipfile',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import zipfile`',
    tagline: 'Create, inspect, and extract `.zip` log bundles and backup archives.',
    explanation:
      'Lets you zip multiple diagnostic logs into one clean support bundle, or peek inside `.zip` files and extract specific logs without unzipping everything.',
    bestFor: 'Bundling logs for incident tickets, unpacking backup archives, verifying zip contents.',
    keyTools: [
      { name: 'ZipFile("logs.zip", "w")', desc: 'Create a new zip archive' },
      { name: 'zf.write("server.log")', desc: 'Add a file into the zip archive' },
      { name: 'zf.namelist()', desc: 'List files inside a zip without extracting' },
      { name: 'zf.extractall("out/")', desc: 'Extract all files into a target folder' },
    ],
    example: `import zipfile

with zipfile.ZipFile("incident-logs.zip", "w") as zf:
    zf.write("server.log")
    zf.write("auth.log")
print("Bundle created!")`,
  },
  {
    id: 'sqlite3',
    name: 'sqlite3',
    category: 'Built-in',
    builtin: true,
    installCmd: 'Built into Python — just `import sqlite3`',
    tagline: 'Zero-setup local SQL database built right into Python.',
    explanation:
      'Stores structured data in a single `.db` file — no database server required. Great for tracking server inventory, alert history, or deduplicating tickets.',
    bestFor: 'Local CMDB/inventory scripts, storing incident history, caching check results.',
    keyTools: [
      { name: 'sqlite3.connect("ops.db")', desc: 'Open or create a local SQLite database file' },
      { name: 'conn.execute(sql, params)', desc: 'Run SQL queries with safe parameters' },
      { name: 'conn.commit()', desc: 'Save inserted or updated rows to disk' },
    ],
    example: `import sqlite3

with sqlite3.connect("ops.db") as conn:
    conn.execute("CREATE TABLE IF NOT EXISTS checks (host TEXT, status TEXT)")
    conn.execute("INSERT INTO checks VALUES (?, ?)", ("web-01", "OK"))`,
  },

  // DATA & AI
  {
    id: 'pandas',
    name: 'pandas',
    category: 'Data & AI',
    builtin: false,
    installCmd: 'pip install pandas',
    tagline: 'Filter, group, clean, and analyze tables (like Excel + SQL in Python).',
    explanation:
      'The go-to library for tabular data. Loads CSV, Excel, JSON, or SQL tables into a `DataFrame` so you can filter rows, compute group averages, and export clean reports in a few lines.',
    bestFor: 'Data cleaning, business reports, joining spreadsheets, exploratory analysis.',
    keyTools: [
      { name: 'pd.read_csv("file.csv")', desc: 'Load a CSV file into a DataFrame table' },
      { name: 'df[df["salary"] > 80000]', desc: 'Filter rows matching a condition' },
      { name: 'df.groupby("dept")["salary"].mean()', desc: 'Group rows and calculate summaries' },
      { name: 'df.to_excel("out.xlsx", index=False)', desc: 'Export cleaned table back to Excel' },
    ],
    example: `import pandas as pd

df = pd.read_csv("employees.csv")
high = df[df["salary"] > 80000]
print(high.groupby("department")["salary"].mean())`,
  },
  {
    id: 'numpy',
    name: 'numpy',
    category: 'Data & AI',
    builtin: false,
    installCmd: 'pip install numpy',
    tagline: 'Fast math on large lists and grids of numbers.',
    explanation:
      'Powers almost the entire Python data & AI ecosystem under the hood. Performs vector math across thousands or millions of numbers far faster than plain Python loops.',
    bestFor: 'Numerical computing, statistics, matrix math, machine learning features.',
    keyTools: [
      { name: 'np.array([10, 20, 30])', desc: 'Create a fast numeric array' },
      { name: 'arr.mean() / arr.std()', desc: 'Compute average and standard deviation' },
      { name: 'arr * 1.1', desc: 'Apply math to every number at once without a loop' },
    ],
    example: `import numpy as np

prices = np.array([20, 45, 140, 420])
discounted = prices * 0.9
print(discounted.mean())`,
  },
  {
    id: 'matplotlib',
    name: 'matplotlib',
    category: 'Data & AI',
    builtin: false,
    installCmd: 'pip install matplotlib',
    tagline: 'Turn numbers and tables into line charts, bar charts, and plots.',
    explanation:
      'Python’s core charting library. Lets you build quick visual plots to spot trends or save publication-ready PNG/SVG charts straight from a script.',
    bestFor: 'Visualizing trends, comparing categories, exporting report graphs.',
    keyTools: [
      { name: 'plt.plot(x, y)', desc: 'Draw a line chart' },
      { name: 'plt.bar(labels, values)', desc: 'Draw a bar chart' },
      { name: 'plt.savefig("chart.png")', desc: 'Save the chart as an image file' },
    ],
    example: `import matplotlib.pyplot as plt

teams = ["Eng", "Sales", "Support"]
counts = [3, 2, 1]
plt.bar(teams, counts)
plt.savefig("headcount.png")`,
  },
  {
    id: 'scikit-learn',
    name: 'scikit-learn',
    category: 'Data & AI',
    builtin: false,
    installCmd: 'pip install scikit-learn',
    tagline: 'Friendly, battle-tested machine learning models in a few lines.',
    explanation:
      'Gives you a consistent `.fit()` and `.predict()` workflow for regression, classification, clustering, and train/test splitting without writing math from scratch.',
    bestFor: 'Predicting prices/churn, classifying text/records, clustering customers.',
    keyTools: [
      { name: 'train_test_split(X, y)', desc: 'Split data cleanly into training and test sets' },
      { name: 'model.fit(X_train, y_train)', desc: 'Train any ML model on labeled data' },
      { name: 'model.predict(X_test)', desc: 'Generate predictions on unseen rows' },
    ],
    example: `from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit([[1], [2], [3]], [10, 20, 30])
print(model.predict([[4]]))  # [40.]`,
  },

  // WEB & APIS
  {
    id: 'requests',
    name: 'requests',
    category: 'Web & APIs',
    builtin: false,
    installCmd: 'pip install requests',
    tagline: 'Call web APIs and download data with clean, human-readable code.',
    explanation:
      'The most popular way to talk to REST APIs in Python. Fetch live weather, currency rates, Slack webhooks, or GitHub data in two lines.',
    bestFor: 'Calling REST APIs, sending webhooks, downloading JSON or files from URLs.',
    keyTools: [
      { name: 'requests.get(url, timeout=10)', desc: 'Fetch data from a web URL or API' },
      { name: 'res.json()', desc: 'Parse the JSON API response straight into a dict' },
      { name: 'requests.post(url, json=data)', desc: 'Send JSON data to an API endpoint' },
    ],
    example: `import requests

res = requests.get("https://api.github.com/repos/python/cpython", timeout=10)
repo = res.json()
print(repo["stargazers_count"])`,
  },
  {
    id: 'fastapi',
    name: 'fastapi',
    category: 'Web & APIs',
    builtin: false,
    installCmd: 'pip install "fastapi[standard]"',
    tagline: 'Build fast, modern web APIs with automatic interactive docs.',
    explanation:
      'Turns regular Python functions with type hints into live HTTP endpoints — and automatically generates a Swagger UI docs page so you can test your API in the browser.',
    bestFor: 'Backend services, microservices, connecting frontends or AI agents to Python.',
    keyTools: [
      { name: 'app = FastAPI()', desc: 'Create your web API application' },
      { name: '@app.get("/items")', desc: 'Map a URL route to a Python function' },
      { name: 'BaseModel (Pydantic)', desc: 'Auto-validate incoming JSON request bodies' },
    ],
    example: `from fastapi import FastAPI

app = FastAPI()

@app.get("/hello/{name}")
def greet(name: str):
    return {"message": f"Hello {name}"}`,
  },
  {
    id: 'beautifulsoup4',
    name: 'beautifulsoup4',
    category: 'Web & APIs',
    builtin: false,
    installCmd: 'pip install beautifulsoup4',
    tagline: 'Extract titles, links, and tables cleanly from HTML web pages.',
    explanation:
      'Pairs with `requests` to parse messy HTML into a searchable tree so you can grab headlines, prices, or links by tag name or CSS selector.',
    bestFor: 'Web scraping static pages, pulling data from HTML reports or emails.',
    keyTools: [
      { name: 'BeautifulSoup(html, "html.parser")', desc: 'Parse HTML text into a searchable object' },
      { name: 'soup.select("a.title")', desc: 'Find elements using CSS selectors' },
      { name: 'el.get_text(strip=True)', desc: 'Grab clean text inside an HTML tag' },
    ],
    example: `from bs4 import BeautifulSoup

html = "<h1>CodeCaml</h1><p class='tag'>Learn scripting</p>"
soup = BeautifulSoup(html, "html.parser")
print(soup.select_one(".tag").get_text())`,
  },

  // AUTOMATION
  {
    id: 'openpyxl',
    name: 'openpyxl',
    category: 'Automation',
    builtin: false,
    installCmd: 'pip install openpyxl',
    tagline: 'Read, edit, and format Excel `.xlsx` workbooks automatically.',
    explanation:
      'Lets you open Excel files, loop through cells, add formulas, style headers, and save updated workbooks without ever opening Excel manually.',
    bestFor: 'Automating weekly Excel reports, cleaning sheets, adding formulas or formatting.',
    keyTools: [
      { name: 'load_workbook("sales.xlsx")', desc: 'Open an existing Excel file' },
      { name: 'ws["A1"] = "Total"', desc: 'Read or write any specific cell' },
      { name: 'wb.save("updated.xlsx")', desc: 'Save your changes to disk' },
    ],
    example: `from openpyxl import Workbook

wb = Workbook()
ws = wb.active
ws.append(["Item", "Price"])
ws.append(["Keyboard", 140])
wb.save("report.xlsx")`,
  },
  {
    id: 'playwright',
    name: 'playwright',
    category: 'Automation',
    builtin: false,
    installCmd: 'pip install playwright && playwright install',
    tagline: 'Automate real web browsers (clicking, typing, screenshots, scraping).',
    explanation:
      'Controls Chromium, Firefox, or WebKit cleanly from Python — ideal for sites that load data with JavaScript or for automating repetitive web workflows.',
    bestFor: 'Browser automation, end-to-end UI testing, scraping JavaScript-heavy pages.',
    keyTools: [
      { name: 'page.goto(url)', desc: 'Open a web page and wait for it to load' },
      { name: 'page.get_by_role("button").click()', desc: 'Click buttons reliably by accessible label' },
      { name: 'page.screenshot(path="shot.png")', desc: 'Capture a screenshot of the page' },
    ],
    example: `from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto("https://example.com")
    print(page.title())
    browser.close()`,
  },
  {
    id: 'watchdog',
    name: 'watchdog',
    category: 'Automation',
    builtin: false,
    installCmd: 'pip install watchdog',
    tagline: 'Watch folders in real time and react the moment files arrive or change.',
    explanation:
      'Monitors directories continuously without wasting CPU polling in a `while True` loop — triggers your handler instantly when a file is created, modified, or moved.',
    bestFor: 'Auto-processing incoming CSV/log drops, triggering alerts when crash dumps appear.',
    keyTools: [
      { name: 'Observer()', desc: 'Background watcher thread monitoring one or more folders' },
      { name: 'FileSystemEventHandler', desc: 'Subclass with `on_created` or `on_modified` hooks' },
      { name: 'observer.schedule(handler, path)', desc: 'Attach your handler to a target folder' },
    ],
    example: `from watchdog.events import FileSystemEventHandler
from watchdog.observers import Observer

class DropHandler(FileSystemEventHandler):
    def on_created(self, event):
        print("New file arrived:", event.src_path)`,
  },
  {
    id: 'schedule',
    name: 'schedule',
    category: 'Automation',
    builtin: false,
    installCmd: 'pip install schedule',
    tagline: 'Run recurring health checks or cleanup functions with plain-English timing.',
    explanation:
      'Lets a lightweight Python daemon run jobs every 5 minutes, every hour, or daily at 08:00 without writing complex cron expressions.',
    bestFor: 'Simple polling monitors, periodic cache/temp cleanup, recurring API health checks.',
    keyTools: [
      { name: 'schedule.every(5).minutes.do(fn)', desc: 'Schedule a function every N minutes' },
      { name: 'schedule.every().day.at("08:00").do(fn)', desc: 'Run a job once daily at a set time' },
      { name: 'schedule.run_pending()', desc: 'Execute any jobs that are due to run' },
    ],
    example: `import schedule, time

def check_health():
    print("Checking servers...")

schedule.every(5).minutes.do(check_health)
while True:
    schedule.run_pending()
    time.sleep(1)`,
  },

  // TESTING
  {
    id: 'pytest',
    name: 'pytest',
    category: 'Testing',
    builtin: false,
    installCmd: 'pip install pytest',
    tagline: 'Write simple automated tests using plain `assert` statements.',
    explanation:
      'Automatically discovers functions starting with `test_` and runs them, showing crystal-clear failure diffs so you catch bugs before shipping.',
    bestFor: 'Verifying functions work properly, preventing regressions when refactoring.',
    keyTools: [
      { name: 'assert result == expected', desc: 'Check expected output with plain Python syntax' },
      { name: 'pytest.raises(ValueError)', desc: 'Verify that bad input raises the right error' },
      { name: '@pytest.mark.parametrize', desc: 'Run one test across many input/output pairs' },
    ],
    example: `def apply_discount(price, percent):
    return price - (price * percent / 100)

def test_apply_discount():
    assert apply_discount(100, 20) == 80
    assert apply_discount(50, 10) == 45`,
  },
];
