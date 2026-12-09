import type { KnowledgeArticle } from '../knowledgeBase';

export const SQL_ARTICLES: KnowledgeArticle[] = [
  // ===================== 1. SELECT & WHERE =====================
  {
    id: 'kb-sql-select-where',
    track: 'sql',
    topicGroupId: 'query-filter',
    title: 'SELECT, WHERE & Execution Order',
    subtitle: 'Pick the exact columns and rows you need, and understand the real order SQL runs your query.',
    readMinutes: 4,
    mentalModel:
      'Think of a database table like a spreadsheet of servers. Even though you **write** `SELECT` first, SQL actually works like a careful office clerk: first it grabs the right sheet (`FROM`), then it crosses out rows you do not care about (`WHERE`), and only at the end does it copy the columns you asked for (`SELECT`).',
    sections: [
      {
        heading: '1. Picking Columns with SELECT and FROM',
        body: '`FROM` tells SQL which table to open, and `SELECT` lists the exact columns you want back. You can rename any column in the output with `AS` (called an **alias**, a short display label). Avoid `SELECT *` in scripts because pulling every column wastes memory and breaks if someone adds a new column later.',
        code: `SELECT
    hostname,
    env,
    cpu_pct AS cpu_usage
FROM servers;`,
        note: 'SQL keywords are not case-sensitive, so `select` and `SELECT` both work. Writing keywords in UPPERCASE makes your queries much easier to scan.',
      },
      {
        heading: '2. Filtering Rows with WHERE',
        body: '`WHERE` checks every row one by one and keeps only the rows where your condition is true. You can compare numbers with `=`, `!=` (not equal), `>`, `<`, `>=`, and `<=`, and combine checks using `AND`, `OR`, and `NOT`. Always wrap text values in **single quotes** like `\'prod\'`.',
        code: `SELECT hostname, cpu_pct, status
FROM servers
WHERE env = 'prod'
  AND cpu_pct > 80;`,
        note: 'When you mix `AND` and `OR` in the same `WHERE` clause, wrap the `OR` part in parentheses `(...)` so SQL checks the exact group you intended.',
      },
      {
        heading: '3. The Real Order SQL Runs Your Query',
        body: 'Beginners often get surprised when a column alias from `SELECT` does not work inside `WHERE`. That happens because SQL runs clauses in this order: **`FROM` -> `WHERE` -> `SELECT`**. Since `WHERE` runs before `SELECT`, any nickname you created with `AS` does not exist yet during filtering.',
        code: `-- Repeat the real expression in WHERE (not the alias)
SELECT
    hostname,
    used_gb * 100 / total_gb AS disk_pct
FROM servers
WHERE used_gb * 100 / total_gb >= 90;`,
        note: 'Remember the shortcut order: **F**rom -> **W**here -> **S**elect. Knowing this single rule prevents half of all beginner SQL errors.',
      },
    ],
    visual: {
      type: 'sql-filter',
      title: 'Watch WHERE Filter Server Rows',
      caption: 'Toggle the filter rule (or try Guess Mode) to see which servers survive `WHERE cpu_pct > 80`.',
      data: {
        rule: 'cpu_pct > 80',
        columns: ['hostname', 'env', 'cpu_pct'],
        rows: [
          { cells: ['web-01', 'prod', 92], keep: true },
          { cells: ['web-02', 'prod', 45], keep: false },
          { cells: ['db-01', 'prod', 88], keep: true },
          { cells: ['app-dev', 'staging', 30], keep: false },
          { cells: ['cache-01', 'prod', 84], keep: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Using double quotes for text values like `WHERE env = "prod"`',
        why: 'In standard SQL, double quotes are for table or column names, not text strings. SQLite sometimes forgives it, but PostgreSQL and SQL Server will throw an error.',
        fix: 'Always wrap text values in single quotes: `WHERE env = \'prod\'`.',
      },
      {
        mistake: 'Writing `==` instead of `=` for equality checks',
        why: 'Coming from Python or JavaScript, it is easy to type `==`. SQL uses a single `=` to compare values.',
        fix: 'Write `WHERE status = \'DOWN\'` with one equals sign.',
      },
      {
        mistake: 'Mixing `AND` and `OR` without parentheses',
        why: 'SQL evaluates `AND` before `OR`. Writing `WHERE env = \'prod\' OR env = \'staging\' AND cpu_pct > 80` returns every prod server even when CPU is low.',
        fix: 'Add parentheses around the `OR` check: `WHERE (env = \'prod\' OR env = \'staging\') AND cpu_pct > 80`.',
      },
    ],
    interviewTips: [
      'Interviewers love asking: "What order does SQL execute clauses in?" Answer crisply: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.',
      'If asked why `SELECT *` is discouraged in production scripts, mention three points: it pulls unneeded data over the network, slows queries down, and can break downstream code if columns are added or reordered.',
      'When filtering logs or users in a live test, state your `WHERE` logic out loud before typing so the interviewer sees you catch `AND`/`OR` precedence.',
    ],
    styleGuide: {
      title: 'Readable SELECT & WHERE Queries',
      messyCode: `select * from servers where env="prod" and cpu_pct>80 or env="staging" and cpu_pct>90`,
      cleanCode: `SELECT
    hostname,
    env,
    cpu_pct
FROM servers
WHERE (env = 'prod' AND cpu_pct > 80)
   OR (env = 'staging' AND cpu_pct > 90);`,
      whyBetter:
        'UPPERCASE keywords stand out from column names, explicit columns avoid pulling useless data, single quotes follow standard SQL, and parentheses make the `AND`/`OR` logic unmistakable.',
      rules: [
        'Write SQL keywords in UPPERCASE (`SELECT`, `FROM`, `WHERE`, `AND`) and column names in lowercase.',
        'Put each major clause on its own line and list explicit column names instead of `SELECT *`.',
        'Always use single quotes `\'...\'` for text values.',
        'Use parentheses whenever a `WHERE` clause combines `AND` and `OR`.',
      ],
    },
    practiceQuestionIds: ['sql-1', 'sql-8'],
  },

  // ===================== 2. DISTINCT, IN, BETWEEN & LIKE =====================
  {
    id: 'kb-sql-filtering-operators',
    track: 'sql',
    topicGroupId: 'query-filter',
    title: 'DISTINCT, IN, BETWEEN & LIKE',
    subtitle: 'Remove repeated values and match lists, number ranges, and text patterns cleanly.',
    readMinutes: 5,
    mentalModel:
      'Think of these four tools as shortcuts on a filter form: `DISTINCT` hides repeat entries in a dropdown, `IN` checks multiple checkboxes at once, `BETWEEN` slides a min-to-max range bar, and `LIKE` works like a search box with `*` wildcards (written `%` in SQL).',
    sections: [
      {
        heading: '1. Removing Duplicates with DISTINCT',
        body: 'When a log table has 10,000 rows and you only want to see which unique servers reported errors, put `DISTINCT` right after `SELECT`. If you list two columns after `DISTINCT`, SQL keeps each unique **pair** of those two columns.',
        code: `SELECT DISTINCT service_name
FROM error_logs
ORDER BY service_name ASC;`,
        note: '`DISTINCT` applies to the whole row of columns you selected, not just the first column.',
      },
      {
        heading: '2. Matching Lists with IN and Ranges with BETWEEN',
        body: 'Instead of chaining five `OR` checks (`status = 500 OR status = 502 OR status = 503`), use `IN (...)` to match any value in a list. Use `BETWEEN low AND high` for numbers or dates—remember that `BETWEEN` is **inclusive**, meaning both the start and end values count as matches.',
        code: `SELECT request_id, service_name, status_code
FROM access_logs
WHERE status_code IN (500, 502, 503)
  AND response_ms BETWEEN 1000 AND 5000;`,
        note: 'You can flip either operator with `NOT`: `NOT IN (\'dev\', \'test\')` or `NOT BETWEEN 200 AND 299`.',
      },
      {
        heading: '3. Searching Text Patterns with LIKE',
        body: '`LIKE` searches text using two special wildcards. **`%`** matches zero or more characters of any kind, while **`_`** (underscore) matches exactly one single character. In SQLite, `LIKE` is case-insensitive for basic English letters (`A-Z`).',
        code: `-- Starts with 'web-'
SELECT hostname FROM servers WHERE hostname LIKE 'web-%';

-- Contains 'prod' anywhere in the name
SELECT hostname FROM servers WHERE hostname LIKE '%prod%';

-- Matches 'app-01', 'app-02', etc. (exactly two chars after 'app-')
SELECT hostname FROM servers WHERE hostname LIKE 'app-__';`,
        note: 'Putting `%` at the start (`\'%error%\'`) forces the database to scan every row instead of using a fast index, so use prefix searches (`\'web-%\'`) when you can.',
      },
    ],
    visual: {
      type: 'sql-filter',
      title: 'Pattern Matching with LIKE',
      caption: 'Toggle the filter to see how `hostname LIKE \'%prod%\'` picks out production servers.',
      data: {
        rule: "hostname LIKE '%prod%'",
        columns: ['hostname', 'region', 'status'],
        rows: [
          { cells: ['web-prod-01', 'us-east', 'UP'], keep: true },
          { cells: ['web-stage-01', 'us-east', 'UP'], keep: false },
          { cells: ['db-prod-02', 'eu-west', 'UP'], keep: true },
          { cells: ['cache-dev-01', 'us-west', 'DOWN'], keep: false },
          { cells: ['prod-api-03', 'us-east', 'UP'], keep: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Using `*` instead of `%` inside `LIKE`',
        why: 'Linux shells use `*` as a wildcard, but SQL uses `%` for any number of characters and `_` for one character. `LIKE \'web-*\'` looks for a literal asterisk.',
        fix: 'Use `%`: `WHERE hostname LIKE \'web-%\'`.',
      },
      {
        mistake: 'Forgetting that `BETWEEN` includes both endpoints',
        why: '`WHERE price BETWEEN 10 AND 50` includes items costing exactly 10 and 50. With timestamps, `BETWEEN \'2026-01-01\' AND \'2026-01-31\'` can accidentally miss events later on Jan 31 if times are stored.',
        fix: 'For timestamps, prefer `>= \'2026-01-01\' AND < \'2026-02-01\'`. For plain integers or dates, `BETWEEN` is safe and clear.',
      },
      {
        mistake: 'Writing `NOT IN` when the list contains a `NULL`',
        why: 'Because nothing equals `NULL`, `x NOT IN (\'a\', NULL)` evaluates to unknown and silently returns **zero rows**!',
        fix: 'Never put `NULL` inside `NOT IN`; filter out `NULL` values separately with `IS NOT NULL`.',
      },
    ],
    interviewTips: [
      'If an interviewer asks about `LIKE \'%term%\'` performance, explain that a leading `%` usually prevents the database from using a standard B-tree index, forcing a full table scan.',
      'Be ready to explain the difference between `%` (zero or more characters) and `_` (exactly one character) in `LIKE`.',
      'Mention that `IN` is much cleaner to read and maintain than a long chain of `OR` conditions.',
    ],
    styleGuide: {
      title: 'Clean List & Pattern Filters',
      messyCode: `SELECT hostname FROM servers WHERE env = 'prod' OR env = 'dr' OR env = 'staging' AND cpu_pct >= 50 AND cpu_pct <= 90`,
      cleanCode: `SELECT DISTINCT hostname
FROM servers
WHERE env IN ('prod', 'dr', 'staging')
  AND cpu_pct BETWEEN 50 AND 90
ORDER BY hostname ASC;`,
      whyBetter:
        '`IN` replaces repetitive `OR` chains and avoids precedence bugs, `BETWEEN` clearly states the inclusive range, and `DISTINCT` + `ORDER BY` guarantees a tidy unique list.',
      rules: [
        'Use `IN (...)` instead of 3 or more `col = ... OR col = ...` checks.',
        'Use `BETWEEN a AND b` for inclusive numeric ranges.',
        'Remember `%` (any characters) and `_` (one character) for `LIKE` patterns.',
        'Pair `SELECT DISTINCT` with `ORDER BY` when presenting lists to humans.',
      ],
    },
    practiceQuestionIds: ['sql-7', 'sql-9'],
  },

  // ===================== 3. NULL & COALESCE =====================
  {
    id: 'kb-sql-null-coalesce',
    track: 'sql',
    topicGroupId: 'query-filter',
    title: 'NULL & COALESCE',
    subtitle: 'Handle missing data safely without falling into the `= NULL` trap.',
    readMinutes: 4,
    mentalModel:
      'Think of `NULL` as a sealed mystery envelope, not the number `0` or an empty blank `""`. If you hold two sealed envelopes and ask "Are the numbers inside equal?" the honest answer is "I do not know"—which is why `NULL = NULL` is never true in SQL.',
    sections: [
      {
        heading: '1. Why `= NULL` Fails (Always Use `IS NULL`)',
        body: 'In SQL, `NULL` means "unknown or missing." Any normal comparison with `NULL` (`= NULL`, `!= NULL`, `< NULL`) produces **UNKNOWN**, not true, so `WHERE` silently drops the row. To test for missing values, always use **`IS NULL`** or **`IS NOT NULL`**.',
        code: `-- Find open tickets with no engineer assigned yet
SELECT ticket_id, subject
FROM tickets
WHERE assigned_to IS NULL;

-- Find tickets that DO have an owner
SELECT ticket_id, assigned_to
FROM tickets
WHERE assigned_to IS NOT NULL;`,
        note: 'Writing `WHERE email != \'a@b.com\'` also skips rows where `email` is `NULL`! If you want `NULL` rows included, add `OR email IS NULL`.',
      },
      {
        heading: '2. Replacing NULL with COALESCE',
        body: '`COALESCE(value1, value2, ...)` checks its inputs from left to right and returns the **first non-NULL value** it finds. It is the standard way to turn ugly blanks into clean fallback labels like `\'Unassigned\'` or `0` in reports and CSV exports.',
        code: `SELECT
    ticket_id,
    subject,
    COALESCE(assigned_to, 'Unassigned') AS owner
FROM tickets
ORDER BY ticket_id ASC;`,
        note: 'You can pass more than two arguments to `COALESCE`, such as `COALESCE(mobile_phone, office_phone, \'No Phone\')`.',
      },
      {
        heading: '3. How NULL Behaves in Math and Aggregates',
        body: 'Adding anything to `NULL` (`100 + NULL`) gives `NULL`. On the other hand, aggregate functions like `SUM(col)`, `AVG(col)`, and `COUNT(col)` automatically ignore `NULL` cells—except `COUNT(*)`, which counts every row even if some columns are `NULL`.',
        code: `-- Compare total rows vs rows with a recorded email
SELECT
    COUNT(*) AS total_users,
    COUNT(email) AS users_with_email
FROM contacts;`,
        note: 'If every row in a group has `NULL` for `total`, `SUM(total)` returns `NULL`. Wrap it as `COALESCE(SUM(total), 0)` to show `0` instead.',
      },
    ],
    visual: {
      type: 'sql-filter',
      title: 'How COALESCE Fills Missing Values',
      caption: 'Toggle to highlight the `NULL` row that `COALESCE(email, \'No Email\')` replaces.',
      data: {
        rule: "COALESCE(email, 'No Email')",
        columns: ['name', 'raw_email', 'contact_email'],
        rows: [
          { cells: ['Maya', 'maya@co.com', 'maya@co.com'], keep: false },
          { cells: ['Liam', 'NULL', 'No Email'], keep: true },
          { cells: ['Ava', 'ava@co.com', 'ava@co.com'], keep: false },
          { cells: ['Noah', 'NULL', 'No Email'], keep: true },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Writing `WHERE assigned_to = NULL` or `WHERE assigned_to != NULL`',
        why: 'Comparisons with `NULL` evaluate to unknown, so the query runs without an error message yet returns zero rows—a silent bug.',
        fix: 'Always write `WHERE assigned_to IS NULL` or `WHERE assigned_to IS NOT NULL`.',
      },
      {
        mistake: 'Thinking `COUNT(column)` and `COUNT(*)` always give the same number',
        why: '`COUNT(*)` counts every row in the table, while `COUNT(email)` skips rows where `email` is `NULL`.',
        fix: 'Use `COUNT(*)` for total rows and `COUNT(column)` only when you intentionally want to count non-missing values.',
      },
      {
        mistake: 'Confusing `NULL` with an empty string `\'\'` or `0`',
        why: '`COALESCE(\'\', \'N/A\')` returns `\'\'` (empty text), not `\'N/A\'`, because an empty string is a real text value, not `NULL`.',
        fix: 'Remember that `NULL` means absent data; clean empty strings separately if your CSV import wrote `\'\'` instead of `NULL`.',
      },
    ],
    interviewTips: [
      'A classic screening trap: "What does `SELECT * FROM users WHERE manager_id != 5` return if some rows have `manager_id = NULL`?" Answer: It excludes the `NULL` rows too, because `NULL != 5` is unknown. You must add `OR manager_id IS NULL`.',
      'Know the exact difference between `COUNT(*)` (counts all rows) and `COUNT(col)` (counts only non-NULL values in `col`).',
      'Prefer `COALESCE(col, fallback)` over vendor-specific functions like `IFNULL` or `NVL` because `COALESCE` works across SQLite, PostgreSQL, MySQL, and SQL Server.',
    ],
    styleGuide: {
      title: 'Safe NULL Handling in Reports',
      messyCode: `SELECT name, email FROM contacts WHERE email != NULL`,
      cleanCode: `SELECT
    name,
    COALESCE(email, 'No Email') AS contact_email
FROM contacts
WHERE is_active = 1
ORDER BY name ASC;`,
      whyBetter:
        '`!= NULL` silently returns zero rows, whereas `COALESCE` keeps every active user and turns missing emails into a clear, readable fallback column.',
      rules: [
        'Always check missing values with `IS NULL` and `IS NOT NULL`—never `= NULL` or `!= NULL`.',
        'Use standard `COALESCE(col, default)` so your SQL works on every database engine.',
        'Wrap `LEFT JOIN` sums in `COALESCE(SUM(col), 0)` when zero should display as `0`.',
        'Give every `COALESCE(...)` expression a clean column alias with `AS`.',
      ],
    },
    practiceQuestionIds: ['sql-13', 'sql-21'],
  },

  // ===================== 4. ORDER BY, LIMIT & OFFSET =====================
  {
    id: 'kb-sql-order-limit',
    track: 'sql',
    topicGroupId: 'sort-aggregate',
    title: 'ORDER BY, LIMIT & OFFSET',
    subtitle: 'Sort query results predictably and slice out top-N items or paginated pages.',
    readMinutes: 4,
    mentalModel:
      'Think of `ORDER BY` as clicking a column header in a spreadsheet to sort it, `LIMIT` as taking only the first few lines from the top of the page, and `OFFSET` as skipping past the rows you already read on Page 1.',
    sections: [
      {
        heading: '1. Sorting Rows with ORDER BY',
        body: 'Database tables do not guarantee a fixed row order unless you ask for one. Use **`ORDER BY column ASC`** for smallest-to-largest (or A-to-Z) and **`ORDER BY column DESC`** for largest-to-smallest (or newest-to-oldest). `ASC` is the default, though writing it explicitly makes your intent crystal clear.',
        code: `SELECT hostname, cpu_pct, memory_pct
FROM servers
ORDER BY cpu_pct DESC, hostname ASC;`,
        note: 'Listing a second column (`hostname ASC`) breaks ties cleanly whenever two servers have the exact same `cpu_pct`.',
      },
      {
        heading: '2. Grabbing Top Rows with LIMIT',
        body: 'When a log table holds millions of rows, you rarely want all of them dumped to your terminal. Add `LIMIT 5` at the very end of your query to return only the first 5 rows after sorting.',
        code: `-- Top 3 most expensive cloud servers this month
SELECT hostname, monthly_cost
FROM cloud_billing
ORDER BY monthly_cost DESC
LIMIT 3;`,
        note: 'Because `ORDER BY` runs right after `SELECT`, you **can** sort by a column alias you created in `SELECT` (like `ORDER BY total_cost DESC`).',
      },
      {
        heading: '3. Skipping Rows with OFFSET',
        body: '`OFFSET n` skips the first `n` rows before `LIMIT` starts counting. Support engineers use `LIMIT` + `OFFSET` for paging through logs (Page 2 = `LIMIT 10 OFFSET 10`) or grabbing the 2nd highest value (`LIMIT 1 OFFSET 1`).',
        code: `-- Find the 2nd highest distinct server cost
SELECT DISTINCT monthly_cost
FROM cloud_billing
ORDER BY monthly_cost DESC
LIMIT 1 OFFSET 1;`,
        note: 'Always include `DISTINCT` when asking for the "2nd highest value," otherwise two tied #1 rows would make `OFFSET 1` return the #1 value again.',
      },
    ],
    visual: {
      type: 'sql-sort',
      title: 'How ORDER BY and LIMIT Work Together',
      caption: 'Toggle `ORDER BY price DESC` and `LIMIT 3` to watch rows sort and slice.',
      data: {
        rows: [
          { name: 'db-prod-01 (monthly)', price: 420 },
          { name: 'web-01 (monthly)', price: 85 },
          { name: 'gpu-node-01 (monthly)', price: 590 },
          { name: 'cache-01 (monthly)', price: 55 },
          { name: 'api-01 (monthly)', price: 140 },
        ],
        limit: 3,
      },
    },
    gotchas: [
      {
        mistake: 'Using `LIMIT` without `ORDER BY`',
        why: 'Without `ORDER BY`, SQL is free to return whichever rows it happens to read first on disk, so "top 5" can change between runs.',
        fix: 'Always pair `LIMIT` with an explicit `ORDER BY` clause.',
      },
      {
        mistake: 'Writing `ORDER BY a, b DESC` thinking both columns sort descending',
        why: '`DESC` only applies to the column right next to it (`b`). Column `a` silently stays `ASC`.',
        fix: 'Write the direction on every column: `ORDER BY a DESC, b DESC`.',
      },
      {
        mistake: 'Forgetting `DISTINCT` when finding the 2nd highest value with `OFFSET 1`',
        why: 'If two rows tie for #1 (e.g., `110000`, `110000`, `95000`), `LIMIT 1 OFFSET 1` without `DISTINCT` returns `110000` instead of `95000`.',
        fix: 'Add `DISTINCT`: `SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;`.',
      },
    ],
    interviewTips: [
      '"Find the 2nd highest salary" is one of the most famous SQL interview questions. Give the `SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1` solution and mention why `DISTINCT` prevents tie bugs.',
      'Explain that `ORDER BY` and `LIMIT` run at the very end of query execution—after `FROM`, `WHERE`, `GROUP BY`, `HAVING`, and `SELECT`.',
      'If asked about paging huge tables, mention that very large `OFFSET` values (like `OFFSET 100000`) get slow because the database still has to walk past those rows.',
    ],
    styleGuide: {
      title: 'Predictable Sorting & Slicing',
      messyCode: `select name, price from products limit 3`,
      cleanCode: `SELECT
    name,
    price
FROM products
ORDER BY price DESC, name ASC
LIMIT 3;`,
      whyBetter:
        'Adding `ORDER BY price DESC, name ASC` guarantees the exact same top 3 rows every time, even if two products share the same price.',
      rules: [
        'Always pair `LIMIT` with `ORDER BY` so results are deterministic.',
        'Add a tie-breaker column (`ORDER BY price DESC, name ASC`) when values can tie.',
        'Specify `ASC` or `DESC` explicitly on every column in `ORDER BY`.',
        'Put `LIMIT` and `OFFSET` as the final line of the query.',
      ],
    },
    practiceQuestionIds: ['sql-2', 'sql-8', 'sql-24'],
  },

  // ===================== 5. AGGREGATES & GROUP BY =====================
  {
    id: 'kb-sql-group-by',
    track: 'sql',
    topicGroupId: 'sort-aggregate',
    title: 'Aggregates & GROUP BY',
    subtitle: 'Collapse raw rows into clean summary totals, counts, and averages per category.',
    readMinutes: 5,
    mentalModel:
      'Imagine dumping a pile of support tickets onto a table and sorting them into labeled bins—one bin per team (`Engineering`, `Sales`, `Support`). `GROUP BY` creates the bins, and functions like `COUNT(*)`, `SUM()`, and `AVG()` measure each bin and write one summary line on the outside.',
    sections: [
      {
        heading: '1. The Five Core Aggregate Functions',
        body: 'An **aggregate function** takes many rows and squashes them into a single summary number. The five you will use every week are **`COUNT(*)`** (number of rows), **`SUM(col)`** (total), **`AVG(col)`** (mean average), **`MIN(col)`** (smallest), and **`MAX(col)`** (largest). Wrap `AVG()` in **`ROUND(AVG(col), 2)`** to avoid ugly 10-digit decimals.',
        code: `SELECT
    COUNT(*) AS total_incidents,
    ROUND(AVG(resolve_mins), 1) AS avg_resolve_mins,
    MAX(resolve_mins) AS slowest_mins
FROM incidents;`,
        note: 'Without `GROUP BY`, aggregates treat the entire table as one big bucket and return a single summary row.',
      },
      {
        heading: '2. Creating Buckets with GROUP BY',
        body: 'Add `GROUP BY column` to run your aggregates separately inside each bucket. For example, grouping an `error_logs` table by `service_name` gives you one row per service showing how many errors it logged.',
        code: `SELECT
    service_name,
    COUNT(*) AS error_count,
    ROUND(AVG(response_ms)) AS avg_ms
FROM error_logs
GROUP BY service_name
ORDER BY error_count DESC;`,
        note: 'You can group by multiple columns too, such as `GROUP BY env, service_name` to count errors per environment and service.',
      },
      {
        heading: '3. The Golden Rule of GROUP BY',
        body: 'Every column you put in `SELECT` must either be **listed in `GROUP BY`** or **wrapped inside an aggregate** (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`). Think about why: if you group employees by `department`, Engineering has 3 different names, so SQL cannot guess which single `name` to print unless you group by it or aggregate it.',
        code: `SELECT
    department,
    COUNT(*) AS headcount,
    SUM(salary) AS total_payroll
FROM employees
GROUP BY department;`,
        note: 'SQLite may let you break this rule by picking an arbitrary value, but PostgreSQL and MySQL will reject it—always follow the golden rule so your SQL is rock-solid everywhere.',
      },
    ],
    visual: {
      type: 'sql-group',
      title: 'How GROUP BY Buckets Rows',
      caption: 'Switch between Raw Rows and Grouped view to watch employees collapse into department counts.',
      data: {
        buckets: [
          { label: 'Engineering', items: ['Maya', 'Noah', 'Zoe'] },
          { label: 'Sales', items: ['Liam', 'Omar'] },
          { label: 'Support', items: ['Ava'] },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Selecting an ungrouped column like `SELECT department, name, COUNT(*) FROM employees GROUP BY department`',
        why: 'Each department bucket holds multiple people, so `name` has no single right answer. Most databases throw a syntax error, and SQLite returns a random person’s name.',
        fix: 'Only include grouped columns (`department`) and aggregates (`COUNT(*)`, `AVG(salary)`) in `SELECT`.',
      },
      {
        mistake: 'Forgetting `AS` aliases on aggregate columns',
        why: 'Without an alias, the output column is literally named `ROUND(AVG(price))`, which is awkward in dashboards, CSV exports, and `ORDER BY`.',
        fix: 'Always name calculated columns cleanly: `ROUND(AVG(price)) AS avg_price`.',
      },
      {
        mistake: 'Confusing `SUM()` with `COUNT()`',
        why: '`COUNT(*)` counts **how many rows** are in the bucket, while `SUM(amount)` **adds up the numbers** inside those rows.',
        fix: 'Use `COUNT(*)` for "how many orders/errors" and `SUM(total)` for "how much revenue/bytes."',
      },
    ],
    interviewTips: [
      'Always mention the Golden Rule of `GROUP BY`: every non-aggregated column in `SELECT` must appear in `GROUP BY`.',
      'Be ready to explain `COUNT(DISTINCT user_id)`—it counts how many **unique** users appeared in each bucket instead of counting repeated visits.',
      'Combine `WHERE` (before grouping) with `GROUP BY` when asked for metrics on a subset, like "count errors per service from the last 24 hours."',
    ],
    styleGuide: {
      title: 'Clean Grouped Summary Queries',
      messyCode: `select category, round(avg(price)), count(*) from products group by category`,
      cleanCode: `SELECT
    category,
    COUNT(*) AS item_count,
    ROUND(AVG(price)) AS avg_price
FROM products
GROUP BY category
ORDER BY avg_price DESC;`,
      whyBetter:
        'Every aggregate has a clear `AS` alias, one column per line makes metrics easy to read and reorder, and `ORDER BY avg_price DESC` puts the biggest numbers at the top.',
      rules: [
        'Give every aggregate a descriptive alias (`AS headcount`, `AS avg_price`, `AS total_spent`).',
        'Put every non-aggregated `SELECT` column into `GROUP BY`.',
        'Use `ROUND(AVG(...))` when clean whole numbers or 2-decimal figures are expected.',
        'Sort summary tables with `ORDER BY` so the most important buckets appear first.',
      ],
    },
    practiceQuestionIds: ['sql-3', 'sql-10', 'sql-11'],
  },

  // ===================== 6. HAVING VS WHERE =====================
  {
    id: 'kb-sql-having-vs-where',
    track: 'sql',
    topicGroupId: 'sort-aggregate',
    title: 'HAVING vs WHERE',
    subtitle: 'Know exactly when to filter raw rows with `WHERE` and when to filter grouped totals with `HAVING`.',
    readMinutes: 4,
    mentalModel:
      'Think of a security guard at a factory with two checkpoints. **`WHERE`** stands at the front door and checks each individual box **before** sorting into bins. **`HAVING`** stands after the sorting machine and throws out entire bins that are too small (for example, fewer than 2 items).',
    sections: [
      {
        heading: '1. Why WHERE Cannot Filter Aggregates',
        body: 'Because SQL runs `WHERE` **before** `GROUP BY`, counts and sums do not exist yet when `WHERE` runs. If you write `WHERE COUNT(*) >= 2`, the database stops with an error. `HAVING` runs right **after** `GROUP BY`, so it can inspect `COUNT(*)`, `SUM()`, and `AVG()` for each finished bucket.',
        code: `-- Keep only departments with 2 or more employees
SELECT
    department,
    COUNT(*) AS headcount
FROM employees
GROUP BY department
HAVING COUNT(*) >= 2;`,
        note: 'Full execution order so far: `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`.',
      },
      {
        heading: '2. Using WHERE and HAVING Together',
        body: 'Real support and analytics queries often use both in the same statement. Put individual row filters (like `status = 500` or `salary > 50000`) in **`WHERE`** so SQL throws away irrelevant rows early, then put bucket filters (like `COUNT(*) >= 10`) in **`HAVING`**.',
        code: `-- Find services with 10+ server errors (HTTP 500) today
SELECT
    service_name,
    COUNT(*) AS error_count
FROM access_logs
WHERE status_code = 500
GROUP BY service_name
HAVING COUNT(*) >= 10
ORDER BY error_count DESC;`,
        note: 'Filtering rows early in `WHERE` makes your query faster because `GROUP BY` has fewer rows to sort into buckets.',
      },
      {
        heading: '3. The #1 Interview Pattern: Finding Duplicates',
        body: 'Support engineers and interviewers constantly ask how to spot duplicate emails, duplicate user accounts, or repeated failed logins. Group by the column you want to check and add **`HAVING COUNT(*) > 1`** to show only the values that appeared more than once.',
        code: `SELECT
    email,
    COUNT(*) AS occurrences
FROM accounts
GROUP BY email
HAVING COUNT(*) > 1
ORDER BY email ASC;`,
        note: 'Memorize `GROUP BY col HAVING COUNT(*) > 1`—it shows up in almost every SQL technical screen.',
      },
    ],
    visual: {
      type: 'sql-group',
      title: 'How HAVING Drops Small Buckets',
      caption: 'Rows group by department first, then `HAVING COUNT(*) >= 2` drops Support (count: 1).',
      data: {
        minCount: 2,
        buckets: [
          { label: 'Engineering', items: ['Maya', 'Noah', 'Zoe'] },
          { label: 'Sales', items: ['Liam', 'Omar'] },
          { label: 'Support', items: ['Ava'] },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Putting `COUNT(*)` or `SUM()` inside `WHERE`',
        why: '`WHERE` runs before `GROUP BY`, so no group totals exist yet—SQL rejects it with "misuse of aggregate".',
        fix: 'Move aggregate conditions to `HAVING` right after `GROUP BY`.',
      },
      {
        mistake: 'Putting a plain row filter like `HAVING env = \'prod\'` instead of `WHERE`',
        why: 'Even if it works on a grouped column, filtering in `HAVING` forces SQL to group every staging and dev row first, then throw them away.',
        fix: 'Filter raw rows in `WHERE` before `GROUP BY`, and reserve `HAVING` for aggregate checks.',
      },
      {
        mistake: 'Using a `SELECT` alias inside `HAVING` on strict databases',
        why: 'SQLite and MySQL sometimes allow `HAVING headcount >= 2`, but PostgreSQL and SQL Server reject it because `HAVING` runs before `SELECT`.',
        fix: 'Write the aggregate expression directly in `HAVING`: `HAVING COUNT(*) >= 2`.',
      },
    ],
    interviewTips: [
      'When asked "What is the difference between `WHERE` and `HAVING`?", give the one-sentence gold answer: "`WHERE` filters individual rows before `GROUP BY`; `HAVING` filters grouped buckets after `GROUP BY` using aggregates like `COUNT` or `AVG`."',
      'Expect a duplicate-finding question (`GROUP BY email HAVING COUNT(*) > 1`). Practice writing it cleanly without hesitation.',
      'Explain that putting non-aggregate filters in `WHERE` instead of `HAVING` improves performance by shrinking the data before grouping.',
    ],
    styleGuide: {
      title: 'Clean WHERE + GROUP BY + HAVING',
      messyCode: `SELECT department, COUNT(*) FROM employees GROUP BY department HAVING department != 'Temp' AND COUNT(*) >= 2`,
      cleanCode: `SELECT
    department,
    COUNT(*) AS headcount
FROM employees
WHERE department != 'Temp'
GROUP BY department
HAVING COUNT(*) >= 2
ORDER BY headcount DESC;`,
      whyBetter:
        'Moving `department != \'Temp\'` into `WHERE` drops unwanted rows before grouping, `HAVING` stays focused strictly on the group count, and `AS headcount` gives a readable output column.',
      rules: [
        'Use `WHERE` for raw row filters and `HAVING` for aggregate filters (`COUNT`, `SUM`, `AVG`).',
        'Write the real aggregate (`HAVING COUNT(*) >= 2`) instead of relying on a `SELECT` alias.',
        'Always place `HAVING` directly after `GROUP BY` and before `ORDER BY`.',
        'Keep the clause order clean: `SELECT` -> `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `ORDER BY`.',
      ],
    },
    practiceQuestionIds: ['sql-4', 'sql-19', 'sql-22'],
  },

  // ===================== 7. INNER JOIN =====================
  {
    id: 'kb-sql-inner-join',
    track: 'sql',
    topicGroupId: 'joins-unions',
    title: 'INNER JOIN',
    subtitle: 'Connect two related tables by their shared ID column and keep only matching pairs.',
    readMinutes: 5,
    mentalModel:
      'Think of two lists: an `orders` list with only a `customer_id` number (`1`, `2`, `3`), and a `customers` directory matching each ID to a person’s name. `INNER JOIN` acts like a matchmaker that staples every order to its matching customer—and skips anything that has no match on the other side.',
    sections: [
      {
        heading: '1. Matching Tables on a Shared Key',
        body: 'Databases split data across separate tables so a customer’s name is stored once instead of repeated on every order. To bring them back together, write `INNER JOIN other_table ON left.key = right.key`. The column connecting the two tables (like `orders.customer_id = customers.id`) is called the **join key**.',
        code: `SELECT
    c.name,
    o.id AS order_id,
    o.total
FROM orders AS o
INNER JOIN customers AS c
    ON o.customer_id = c.id
ORDER BY o.id ASC;`,
        note: 'Short table aliases (`orders AS o`, `customers AS c`) save typing and make it obvious which table each column came from.',
      },
      {
        heading: '2. Avoiding Ambiguous Column Names',
        body: 'Both `orders` and `customers` usually have a column named `id`. If you just write `SELECT id`, SQL stops with an "ambiguous column name" error because it does not know which table’s `id` you mean. Always prefix shared column names with the table name or alias (`o.id`, `c.id`).',
        code: `SELECT
    s.hostname,
    a.severity,
    a.message
FROM alerts AS a
INNER JOIN servers AS s
    ON a.server_id = s.id
WHERE a.severity = 'CRITICAL';`,
        note: 'Qualifying every column with its alias (`s.hostname`, `a.severity`) is a great habit even when column names are unique.',
      },
      {
        heading: '3. Combining INNER JOIN with GROUP BY',
        body: 'One of the most common day-to-day queries joins two tables first and then summarizes the result with `GROUP BY`. Remember: SQL executes `FROM` and `JOIN` first, then `WHERE`, then `GROUP BY`.',
        code: `SELECT
    c.name,
    COUNT(*) AS order_count,
    SUM(o.total) AS total_spent
FROM orders AS o
INNER JOIN customers AS c
    ON o.customer_id = c.id
GROUP BY c.name
ORDER BY total_spent DESC;`,
        note: 'Keep in mind: `INNER JOIN` silently drops any customer who has zero orders. If you need to include zero-order customers, use `LEFT JOIN` instead.',
      },
    ],
    visual: {
      type: 'sql-join',
      title: 'Tracing an INNER JOIN Match',
      caption: 'Click any order on the left to watch `orders.customer_id` match `customers.id` on the right.',
      data: {
        leftTitle: 'orders',
        rightTitle: 'customers',
        leftRows: [
          { id: 101, fk: 1, extra: '$250' },
          { id: 102, fk: 2, extra: '$85' },
          { id: 103, fk: 1, extra: '$410' },
          { id: 104, fk: 3, extra: '$120' },
        ],
        rightRows: [
          { id: 1, name: 'Maya', extra: 'Austin' },
          { id: 2, name: 'Liam', extra: 'Seattle' },
          { id: 3, name: 'Ava', extra: 'Boston' },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting the `ON` condition or using old comma joins `FROM orders, customers`',
        why: 'Without a matching `ON` rule, SQL pairs every row in Table A with every row in Table B (a **Cartesian cross join**)—turning two 1,000-row tables into 1,000,000 nonsense rows.',
        fix: 'Always write explicit `INNER JOIN table ON left.key = right.key`.',
      },
      {
        mistake: 'Joining on the wrong columns (like `o.id = c.id` instead of `o.customer_id = c.id`)',
        why: 'Order #101 has nothing to do with Customer #101; joining primary keys to primary keys silently produces wrong matches or zero rows.',
        fix: 'Always connect the **foreign key** (`orders.customer_id`) to the parent **primary key** (`customers.id`).',
      },
      {
        mistake: 'Selecting an unqualified `id` column across joined tables',
        why: 'When both tables have an `id` column, `SELECT id` fails with an ambiguous column error.',
        fix: 'Prefix every column with its table alias: `o.id`, `c.name`.',
      },
    ],
    interviewTips: [
      'Be ready to explain what happens to unmatched rows in an `INNER JOIN`: they are excluded from the result completely.',
      'Know what happens when a key matches multiple rows on the other side (one-to-many): Maya has 2 orders, so she appears in 2 joined rows—which is why `SUM(o.total)` works cleanly, while summing a customer-level column twice would double-count!',
      'Using explicit `INNER JOIN ... ON` with clean aliases (`c`, `o`) immediately signals professional SQL habits to an interviewer.',
    ],
    styleGuide: {
      title: 'Clean Explicit INNER JOINs',
      messyCode: `SELECT name, total FROM orders, customers WHERE orders.customer_id = customers.id`,
      cleanCode: `SELECT
    c.name,
    o.total
FROM orders AS o
INNER JOIN customers AS c
    ON o.customer_id = c.id
ORDER BY o.id ASC;`,
      whyBetter:
        'Explicit `INNER JOIN ... ON` separates join keys from `WHERE` filters so you never create an accidental cross-join, and aliases (`o`, `c`) keep column ownership clear.',
      rules: [
        'Always write `INNER JOIN ... ON` instead of comma-separated tables in `FROM`.',
        'Use short, meaningful table aliases (`c` for `customers`, `o` for `orders`, not `t1`, `t2`).',
        'Prefix every selected column with its table alias (`c.name`, `o.total`).',
        'Keep join rules in `ON` and data filters in `WHERE`.',
      ],
    },
    practiceQuestionIds: ['sql-5', 'sql-11'],
  },

  // ===================== 8. LEFT JOIN =====================
  {
    id: 'kb-sql-left-join',
    track: 'sql',
    topicGroupId: 'joins-unions',
    title: 'LEFT JOIN & Missing Matches',
    subtitle: 'Keep every row from your main table and spot records that have no match on the right.',
    readMinutes: 5,
    mentalModel:
      'Imagine taking attendance with a master roster on the left and a sign-in sheet on the right. `LEFT JOIN` keeps **every single person on the master roster**—anyone who signed in gets their sign-in time, and anyone who never showed up stays on the list with `NULL` next to their name.',
    sections: [
      {
        heading: '1. Keeping Unmatched Rows with LEFT JOIN',
        body: 'In `FROM table_a LEFT JOIN table_b`, **`table_a` is the left table**. SQL keeps every row from `table_a`, attaches matching rows from `table_b`, and fills all `table_b` columns with `NULL` whenever no match exists.',
        code: `SELECT
    c.name,
    o.id AS order_id,
    o.total
FROM customers AS c
LEFT JOIN orders AS o
    ON c.id = o.customer_id
ORDER BY c.id ASC;`,
        note: 'Notice that `customers` goes first (on the left) because we want to keep every customer, even those without orders.',
      },
      {
        heading: '2. Finding Missing Matches (`WHERE right.id IS NULL`)',
        body: 'Because unmatched rows get `NULL` on the right side, adding **`WHERE o.id IS NULL`** after a `LEFT JOIN` is the cleanest way to find "things that are missing"—servers with no backups, users with no logins, or customers with zero orders.',
        code: `-- Find servers that have NO backup record
SELECT s.hostname
FROM servers AS s
LEFT JOIN backups AS b
    ON s.id = b.server_id
WHERE b.id IS NULL;`,
        note: 'Always check the right table’s primary key (`b.id IS NULL`) rather than an optional column that might naturally be `NULL`.',
      },
      {
        heading: '3. Counting and Summing Safely After a LEFT JOIN',
        body: 'When you summarize a `LEFT JOIN`, watch out for two classics: `SUM(o.total)` returns `NULL` for zero-order customers, so wrap it in **`COALESCE(SUM(o.total), 0)`**. And **`COUNT(*)`** would wrongly return `1` for an unmatched row (because the customer row itself exists!), so use **`COUNT(o.id)`** to count actual orders.',
        code: `SELECT
    c.name,
    COUNT(o.id) AS order_count,
    COALESCE(SUM(o.total), 0) AS total_spent
FROM customers AS c
LEFT JOIN orders AS o
    ON c.id = o.customer_id
GROUP BY c.name
ORDER BY total_spent DESC;`,
        note: 'This `LEFT JOIN` + `COALESCE(SUM(...), 0)` pattern is one of the highest-value SQL habits you can learn.',
      },
    ],
    visual: {
      type: 'sql-join',
      title: 'How LEFT JOIN Keeps Unmatched Rows',
      caption: 'Click Maya (matched) vs Noah (no matching order) to see why `orders.id` becomes `NULL` for Noah.',
      data: {
        leftTitle: 'customers',
        rightTitle: 'orders',
        leftRows: [
          { id: 1, fk: 1, extra: 'Maya' },
          { id: 2, fk: 2, extra: 'Liam' },
          { id: 4, fk: 99, extra: 'Noah (no order)' },
        ],
        rightRows: [
          { id: 1, name: 'Order #101', extra: '$250' },
          { id: 2, name: 'Order #102', extra: '$85' },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Filtering a right-table column in `WHERE` (like `WHERE o.status = \'paid\'`) after a `LEFT JOIN`',
        why: 'Unmatched left rows have `o.status = NULL`, so `WHERE o.status = \'paid\'` throws them away and silently turns your `LEFT JOIN` back into an `INNER JOIN`!',
        fix: 'Put right-table filters inside the `ON` clause: `LEFT JOIN orders AS o ON c.id = o.customer_id AND o.status = \'paid\'`.',
      },
      {
        mistake: 'Using `COUNT(*)` instead of `COUNT(o.id)` on a `LEFT JOIN`',
        why: 'An unmatched customer still produces 1 row (with `NULL` on the right), so `COUNT(*)` reports `1` order instead of `0`.',
        fix: 'Count the right table’s key: `COUNT(o.id)` ignores `NULL` and returns `0`.',
      },
      {
        mistake: 'Putting the tables in the wrong order (`FROM orders LEFT JOIN customers`)',
        why: '`LEFT JOIN` keeps every row from the **first** table (`FROM`). Putting `orders` first drops customers who never ordered.',
        fix: 'Always put the master table you want to keep completely in the `FROM` clause.',
      },
    ],
    interviewTips: [
      'Two of the most common interview questions are "Find customers with zero orders" (`LEFT JOIN ... WHERE o.id IS NULL`) and "Show total spend for every customer including $0" (`LEFT JOIN` + `COALESCE(SUM(o.total), 0)`).',
      'If an interviewer asks why a `LEFT JOIN` suddenly dropped unmatched rows, immediately check if a `WHERE` condition is filtering a column from the right-hand table.',
      'Mention the `COUNT(*)` vs `COUNT(right.id)` distinction—it shows real hands-on debugging experience.',
    ],
    styleGuide: {
      title: 'Zero-Loss LEFT JOIN Reporting',
      messyCode: `SELECT customers.name, SUM(orders.total) FROM customers LEFT JOIN orders ON customers.id = orders.customer_id GROUP BY customers.name`,
      cleanCode: `SELECT
    c.name,
    COUNT(o.id) AS order_count,
    COALESCE(SUM(o.total), 0) AS total_spent
FROM customers AS c
LEFT JOIN orders AS o
    ON c.id = o.customer_id
GROUP BY c.name
ORDER BY total_spent DESC, c.name ASC;`,
      whyBetter:
        '`COUNT(o.id)` accurately returns `0` for unmatched customers, `COALESCE` replaces `NULL` totals with `0`, and explicit sorting keeps the report clean and predictable.',
      rules: [
        'Put the table whose rows must NEVER be lost in the `FROM` (left) position.',
        'Use `WHERE right.id IS NULL` to isolate unmatched records.',
        'Use `COUNT(right.id)` (not `COUNT(*)`) and `COALESCE(SUM(...), 0)` when summarizing a `LEFT JOIN`.',
        'Put right-table filter conditions in `ON`, not `WHERE`, unless you want to drop unmatched rows.',
      ],
    },
    practiceQuestionIds: ['sql-14', 'sql-21'],
  },

  // ===================== 9. UNION VS UNION ALL =====================
  {
    id: 'kb-sql-union',
    track: 'sql',
    topicGroupId: 'joins-unions',
    title: 'UNION vs UNION ALL',
    subtitle: 'Stack results from two queries vertically and decide whether to drop or keep duplicates.',
    readMinutes: 4,
    mentalModel:
      'A `JOIN` glues two tables **side-by-side** (adding more columns). A `UNION` stacks two lists **on top of each other** (adding more rows), like copying January’s log sheet and pasting February’s log sheet right underneath it.',
    sections: [
      {
        heading: '1. Stacking Queries with UNION',
        body: '`UNION` combines the rows of two `SELECT` statements into one single list and **automatically removes duplicate rows**. Both queries must return the **exact same number of columns** with compatible data types (for example, text lined up with text).',
        code: `-- One deduplicated contact list from two tables
SELECT email FROM active_users
UNION
SELECT email FROM archived_users
ORDER BY email ASC;`,
        note: 'The output column names always come from the **first** `SELECT` statement, and `ORDER BY` goes once at the very end.',
      },
      {
        heading: '2. Keeping All Rows (and Speed) with UNION ALL',
        body: '`UNION ALL` stacks both results **without** checking for duplicates. Because SQL does not have to sort or hash every row to look for repeats, `UNION ALL` is much faster—and it is required whenever duplicate rows are meaningful (like combining two months of log events).',
        code: `-- Combine error logs from two regions without dropping repeat events
SELECT 'us-east' AS region, hostname, error_code
FROM us_east_logs
UNION ALL
SELECT 'eu-west' AS region, hostname, error_code
FROM eu_west_logs
ORDER BY region ASC, hostname ASC;`,
        note: 'Adding a literal tag like `\'us-east\' AS region` is a handy trick so you still know which table each stacked row came from.',
      },
      {
        heading: '3. UNION vs JOIN in One Glance',
        body: 'Beginners sometimes mix up `JOIN` and `UNION`. Use **`JOIN`** when you want to add **more columns** to each row (e.g., attaching a customer name to an order). Use **`UNION`** when both tables already have the **same kind of rows** (e.g., `active_users` and `archived_users`) and you want one combined vertical list.',
        code: `SELECT hostname, 'web' AS tier FROM web_servers
UNION ALL
SELECT hostname, 'db' AS tier FROM db_servers
ORDER BY tier ASC, hostname ASC;`,
      },
    ],
    visual: {
      type: 'sql-filter',
      title: 'How UNION Drops Duplicate Rows',
      caption: 'Toggle the filter to see `UNION` keep unique emails and drop the duplicate `liam@co.com`.',
      data: {
        rule: 'UNION removes duplicate rows (UNION ALL keeps all 4)',
        columns: ['source_table', 'email', 'kept_by_UNION'],
        rows: [
          { cells: ['active_users', 'maya@co.com', 'Keep'], keep: true },
          { cells: ['active_users', 'liam@co.com', 'Keep'], keep: true },
          { cells: ['archived_users', 'ava@co.com', 'Keep'], keep: true },
          { cells: ['archived_users', 'liam@co.com', 'Duplicate dropped'], keep: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Selecting a different number of columns in the two `SELECT` statements',
        why: 'SQL cannot stack a 2-column row on top of a 3-column row and immediately throws a syntax error.',
        fix: 'Match the exact column count and order in both queries (use `NULL AS col_name` as a placeholder if one table lacks a column).',
      },
      {
        mistake: 'Putting `ORDER BY` on the first `SELECT` instead of at the very end',
        why: 'In standard SQL and SQLite, `ORDER BY` applies to the final combined result, not the top half.',
        fix: 'Put a single `ORDER BY` at the bottom after the last `SELECT`.',
      },
      {
        mistake: 'Using `UNION` by habit when you really want `UNION ALL`',
        why: '`UNION` can accidentally delete legitimate identical rows (like two $50 log entries) and wastes CPU sorting huge tables.',
        fix: 'Default to `UNION ALL` when combining logs or already-disjoint tables; use `UNION` only when you specifically want duplicates removed.',
      },
    ],
    interviewTips: [
      'Almost every SQL screen asks: "What is the difference between `UNION` and `UNION ALL`?" Answer: "`UNION` removes duplicate rows (which requires extra sorting/dedup work), while `UNION ALL` keeps all rows and is faster."',
      'Be ready to explain the two structural rules: both `SELECT`s must have the same number of columns, and matching positions should have compatible types.',
      'Explain clearly when to pick `JOIN` (horizontal—combine columns via keys) vs `UNION` (vertical—stack similar rows).',
    ],
    styleGuide: {
      title: 'Clean Vertical Stacking with UNION',
      messyCode: `select email from active_users union all select email from archived_users`,
      cleanCode: `SELECT email
FROM active_users
UNION
SELECT email
FROM archived_users
ORDER BY email ASC;`,
      whyBetter:
        'Placing `UNION` on its own line visually separates the two stacked queries, choosing `UNION` intentionally deduplicates overlapping emails, and `ORDER BY` at the bottom keeps the output tidy.',
      rules: [
        'Put `UNION` or `UNION ALL` on its own line between the two queries.',
        'Keep identical column counts, order, and compatible types in every `SELECT`.',
        'Use `UNION ALL` by default for speed unless you specifically need deduplication.',
        'Place `ORDER BY` once at the very end of the combined query.',
      ],
    },
    practiceQuestionIds: ['sql-15'],
  },

  // ===================== 10. CASE LABELS =====================
  {
    id: 'kb-sql-case',
    track: 'sql',
    topicGroupId: 'query-filter',
    title: 'CASE Labels',
    subtitle: 'Add `if / else` logic inside SQL queries to label rows and build custom buckets.',
    readMinutes: 4,
    mentalModel:
      'Think of `CASE` like a conveyor belt scanner inspecting each row from top to bottom. As soon as a row matches the **first** `WHEN` sign, it gets that sticker and leaves the scanner; if none match, it gets the `ELSE` fallback sticker.',
    sections: [
      {
        heading: '1. Basic CASE WHEN ... THEN ... ELSE ... END',
        body: 'A `CASE` expression works just like an `if / elif / else` block inside a `SELECT` list. Always close it with **`END`** and give the new column a clear alias with **`AS`**.',
        code: `SELECT
    hostname,
    cpu_pct,
    CASE
        WHEN cpu_pct >= 90 THEN 'Critical'
        WHEN cpu_pct >= 75 THEN 'Warning'
        ELSE 'Healthy'
    END AS health_status
FROM servers
ORDER BY cpu_pct DESC;`,
        note: 'If you leave out `ELSE` and no `WHEN` condition matches, SQL fills the cell with `NULL`. Writing an explicit `ELSE` is almost always safer.',
      },
      {
        heading: '2. Why Condition Order Matters',
        body: 'SQL checks `WHEN` lines **from top to bottom and stops at the very first match**. Always put the strictest or highest threshold first—otherwise an earlier rule will swallow rows meant for a later branch.',
        code: `-- RIGHT: check >= 90 before >= 75
SELECT
    id,
    total,
    CASE
        WHEN total >= 500 THEN 'Enterprise'
        WHEN total >= 200 THEN 'Large'
        ELSE 'Standard'
    END AS order_tier
FROM orders;`,
        note: 'If you put `WHEN total >= 200` first, a `600` order would match `>= 200` and get labeled `Large` instead of `Enterprise`!',
      },
      {
        heading: '3. Conditional Counting with SUM(CASE ...)',
        body: 'A favorite trick of support engineers and analysts is putting `CASE` inside `SUM()` to count multiple statuses side-by-side in one single pass over the table.',
        code: `SELECT
    env,
    COUNT(*) AS total_servers,
    SUM(CASE WHEN status = 'UP' THEN 1 ELSE 0 END) AS up_count,
    SUM(CASE WHEN status = 'DOWN' THEN 1 ELSE 0 END) AS down_count
FROM servers
GROUP BY env;`,
        note: 'Putting `1` for matches and `0` for non-matches inside `SUM(...)` turns any condition into a quick pivot-table counter.',
      },
    ],
    visual: {
      type: 'flow-branch',
      title: 'How CASE Picks a Branch',
      caption: 'Drag the `cpu_pct` slider to watch `CASE WHEN cpu_pct < 80` switch labels.',
      data: {
        variable: 'cpu_pct',
        min: 20,
        max: 100,
        initial: 65,
        threshold: 80,
        conditionLabel: 'cpu_pct < 80',
        trueBranch: "THEN 'Normal'",
        falseBranch: "ELSE 'High Load'",
      },
    },
    gotchas: [
      {
        mistake: 'Forgetting the `END` keyword before `AS label`',
        why: 'Every `CASE` block must close with `END`—missing it causes a syntax error right at `AS`.',
        fix: 'Always finish with `END AS column_name`.',
      },
      {
        mistake: 'Checking looser thresholds before stricter ones',
        why: '`CASE` stops at the first true `WHEN`. Putting `WHEN cpu >= 50` above `WHEN cpu >= 90` means `95` never reaches the `90` branch.',
        fix: 'Order your `WHEN` checks from most specific (or highest) down to most general.',
      },
      {
        mistake: 'Returning mixed data types from different `THEN` branches',
        why: 'Returning a number in one `THEN` (`100`) and text in another (`\'N/A\'`) causes type errors or messy sorting in many databases.',
        fix: 'Keep every `THEN` and `ELSE` returning the same type (all text or all numbers).',
      },
    ],
    interviewTips: [
      'If asked to count multiple categories in separate columns (like "show passed vs failed jobs per server in one row"), immediately reach for `SUM(CASE WHEN ... THEN 1 ELSE 0 END)`.',
      'Mention that `CASE` evaluates top-to-bottom and short-circuits on the first matching `WHEN`, so threshold ordering matters.',
      'Point out that omitting `ELSE` silently returns `NULL` for unmatched rows—adding an explicit `ELSE` prevents unexpected blanks.',
    ],
    styleGuide: {
      title: 'Clean Multi-Line CASE Expressions',
      messyCode: `SELECT id, total, CASE WHEN total >= 200 THEN 'Large' ELSE 'Standard' END AS size FROM orders`,
      cleanCode: `SELECT
    id,
    total,
    CASE
        WHEN total >= 200 THEN 'Large'
        ELSE 'Standard'
    END AS size
FROM orders
ORDER BY id ASC;`,
      whyBetter:
        'Indenting each `WHEN` and `ELSE` on its own line lets you scan the rules in one second and immediately spot missing `END` keywords or wrong threshold order.',
      rules: [
        'Put `CASE`, each `WHEN ... THEN`, `ELSE`, and `END AS alias` on separate indented lines.',
        'Always include an explicit `ELSE` fallback unless `NULL` is truly intended.',
        'Order numeric `WHEN` checks strictly from highest to lowest (or lowest to highest).',
        'Return the same data type from every `THEN` and `ELSE` branch.',
      ],
    },
    practiceQuestionIds: ['sql-6'],
  },

  // ===================== 11. SUBQUERIES =====================
  {
    id: 'kb-sql-subqueries',
    track: 'sql',
    topicGroupId: 'cte-window',
    title: 'Subqueries',
    subtitle: 'Nest one query inside another to filter against dynamic values like averages or lookup lists.',
    readMinutes: 5,
    mentalModel:
      'Think of a subquery like asking a coworker a quick question before you finish your task: "Hey, what is the average server response time?" Once they hand you back `240 ms`, you plug `240` right into your `WHERE` filter—no hardcoding needed.',
    sections: [
      {
        heading: '1. Scalar Subqueries in WHERE (One Single Value)',
        body: 'A **scalar subquery** is an inner `SELECT` wrapped in parentheses `(...)` that returns **one single value** (1 row, 1 column). SQL runs the inner query first, then plugs that answer straight into your outer comparison like `>` or `=`.',
        code: `-- Find employees earning more than the company average
SELECT name, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
);`,
        note: 'Hardcoding `WHERE salary > 82167` breaks the moment someone gets hired or receives a raise. A subquery recalculates the average fresh every run.',
      },
      {
        heading: '2. List Subqueries with IN',
        body: 'When the inner query returns a **list of values** (many rows, 1 column), pair it with **`IN`** (or `NOT IN`) instead of `=`. This is great for checking whether a server or customer appears in another table.',
        code: `-- Find servers that had at least one CRITICAL alert
SELECT hostname, env
FROM servers
WHERE id IN (
    SELECT DISTINCT server_id
    FROM alerts
    WHERE severity = 'CRITICAL'
);`,
        note: 'If a subquery with `=` accidentally returns 2 or more rows, SQL throws an error—use `IN` whenever multiple matches are possible.',
      },
      {
        heading: '3. Subqueries Inside HAVING',
        body: 'You can also place a scalar subquery inside `HAVING` to compare each **group’s** average or total against an overall table benchmark—for example, finding departments whose average salary beats the whole company average.',
        code: `SELECT
    department,
    ROUND(AVG(salary)) AS dept_avg
FROM employees
GROUP BY department
HAVING AVG(salary) > (
    SELECT AVG(salary)
    FROM employees
);`,
        note: 'When a query needs more than one subquery or starts nesting two levels deep, switch to a **CTE (`WITH`)** so it stays readable.',
      },
    ],
    visual: {
      type: 'sql-filter',
      title: 'Filtering Against a Dynamic Subquery',
      caption: 'The inner query finds `AVG(salary) = 82,167`, then `WHERE` keeps everyone above it.',
      data: {
        rule: 'salary > (SELECT AVG(salary) FROM employees)',
        columns: ['name', 'department', 'salary'],
        rows: [
          { cells: ['Maya', 'Engineering', 95000], keep: true },
          { cells: ['Liam', 'Sales', 68000], keep: false },
          { cells: ['Noah', 'Engineering', 110000], keep: true },
          { cells: ['Ava', 'Support', 58000], keep: false },
          { cells: ['Zoe', 'Engineering', 88000], keep: true },
          { cells: ['Omar', 'Sales', 74000], keep: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Using `=` with a subquery that returns multiple rows',
        why: '`WHERE id = (SELECT server_id FROM alerts)` fails when there are 2+ alerts because `=` can only compare against one value.',
        fix: 'Use `IN`: `WHERE id IN (SELECT server_id FROM alerts)`.',
      },
      {
        mistake: 'Using `NOT IN (SELECT col FROM ...)` when the subquery can return `NULL`',
        why: 'If even one `NULL` appears in the inner list, `NOT IN` evaluates to unknown for every row and silently returns **empty results**!',
        fix: 'Add `WHERE col IS NOT NULL` inside the subquery, or use `LEFT JOIN ... WHERE right.id IS NULL`.',
      },
      {
        mistake: 'Nesting subqueries 3 levels deep inside `FROM (...)`',
        why: 'Deeply nested subqueries force readers to decode the query inside-out and are painful to debug.',
        fix: 'Refactor multi-step logic into a named CTE (`WITH step_one AS (...)`).',
      },
    ],
    interviewTips: [
      'Know the classic alternative to `OFFSET` for "2nd highest salary": `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)`. It handles ties cleanly and works in every SQL dialect.',
      'If asked when to choose a subquery vs a `JOIN`, explain: a simple `WHERE col > (SELECT AVG(...))` is clean as a subquery, whereas pulling columns from both tables calls for a `JOIN`.',
      'Always mention the `NOT IN` + `NULL` trap—interviewers love hearing you guard against it with `IS NOT NULL` or `LEFT JOIN`.',
    ],
    styleGuide: {
      title: 'Clean, Indented Subqueries',
      messyCode: `SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees) ORDER BY salary DESC`,
      cleanCode: `SELECT
    name,
    salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
)
ORDER BY salary DESC;`,
      whyBetter:
        'Breaking the inner query onto indented lines lets you read the outer query and the inner calculation separately—and you can highlight and run the inner `SELECT` by itself to test what number it returns.',
      rules: [
        'Indent multi-line subqueries cleanly inside parentheses `(...)`.',
        'Use `=` / `>` only for single-value (scalar) subqueries; use `IN` for lists.',
        'Never leave `NULL` values inside a `NOT IN` subquery.',
        'Switch to a CTE (`WITH`) as soon as you need more than one nested step.',
      ],
    },
    practiceQuestionIds: ['sql-12', 'sql-22', 'sql-24'],
  },

  // ===================== 12. CTEs (WITH) =====================
  {
    id: 'kb-sql-ctes',
    track: 'sql',
    topicGroupId: 'cte-window',
    title: 'CTEs (WITH)',
    subtitle: 'Break complex queries into named, readable top-to-bottom steps using `WITH`.',
    readMinutes: 5,
    mentalModel:
      'A **CTE** (Common Table Expression) is like a labeled scratchpad sheet at the top of your desk. Instead of cramming a giant math problem into one messy line, you write Step 1 on a sheet named `big_orders`, then write your final query reading cleanly from `big_orders`.',
    sections: [
      {
        heading: '1. Writing Your First CTE with `WITH`',
        body: 'Start your query with **`WITH cte_name AS ( ... )`**, then write your normal `SELECT` right underneath it referencing `cte_name` as if it were a real table. The temporary table only exists while this single query runs—it does not modify the database.',
        code: `WITH big_orders AS (
    SELECT id, customer_id, total
    FROM orders
    WHERE total >= 200
)
SELECT id, total
FROM big_orders
ORDER BY total DESC;`,
        note: 'Notice there is **no semicolon** after the closing `)` of the CTE—the whole `WITH ... SELECT ...;` is one single SQL statement.',
      },
      {
        heading: '2. Chaining Multiple Steps Together',
        body: 'You can define several CTEs in a row by separating them with a **comma** (you only write the word `WITH` once at the very top). Each later CTE can read from an earlier CTE, turning complex reports into a clean pipeline.',
        code: `WITH prod_errors AS (
    SELECT server_id, error_code
    FROM error_logs
    WHERE env = 'prod'
),
error_counts AS (
    SELECT server_id, COUNT(*) AS err_total
    FROM prod_errors
    GROUP BY server_id
)
SELECT s.hostname, e.err_total
FROM error_counts AS e
INNER JOIN servers AS s
    ON e.server_id = s.id
ORDER BY e.err_total DESC;`,
        note: 'When debugging a chained CTE, you can temporarily swap the bottom query to `SELECT * FROM prod_errors LIMIT 10;` to inspect Step 1 directly.',
      },
      {
        heading: '3. Why CTEs Pair With Window Functions',
        body: 'SQL does not let you filter a window function like `ROW_NUMBER()` directly inside `WHERE`. Wrapping the `ROW_NUMBER()` step inside a CTE named `ranked` lets the outer query cleanly filter `WHERE rnk <= 2`—the gold-standard way to solve "Top-N per group."',
        code: `WITH ranked AS (
    SELECT
        department,
        name,
        salary,
        ROW_NUMBER() OVER (
            PARTITION BY department
            ORDER BY salary DESC
        ) AS rnk
    FROM employees
)
SELECT department, name, salary
FROM ranked
WHERE rnk <= 2
ORDER BY department ASC, salary DESC;`,
        note: 'Even when a nested subquery would work, interviewers strongly prefer a named CTE because it reads naturally from top to bottom.',
      },
    ],
    visual: {
      type: 'sql-filter',
      title: 'Step 1 (CTE) Feeds Step 2 (Final Query)',
      caption: 'The `big_orders` CTE keeps only orders `>= 200` before the main `SELECT` runs.',
      data: {
        rule: 'WITH big_orders AS (... WHERE total >= 200)',
        columns: ['id', 'customer_id', 'total'],
        rows: [
          { cells: [103, 1, 410], keep: true },
          { cells: [101, 1, 250], keep: true },
          { cells: [104, 3, 120], keep: false },
          { cells: [102, 2, 85], keep: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Writing `WITH` twice when chaining two CTEs',
        why: '`WITH a AS (...), WITH b AS (...)` is a syntax error. Only the first CTE uses the keyword `WITH`.',
        fix: 'Separate additional CTEs with just a comma: `WITH a AS (...), b AS (...) SELECT ...`.',
      },
      {
        mistake: 'Putting a semicolon `;` between the CTE and the final `SELECT`',
        why: 'A semicolon ends the statement early, so SQL throws an error saying `big_orders` does not exist.',
        fix: 'Put a single semicolon at the very end of the final `SELECT`.',
      },
      {
        mistake: 'Adding a trailing comma after the last CTE right before `SELECT`',
        why: '`WITH a AS (...), SELECT * FROM a;` fails because SQL expects another CTE name after the comma.',
        fix: 'Never put a comma after the final CTE’s closing parenthesis `)`.',
      },
    ],
    interviewTips: [
      'When an interview problem has 2+ steps (for example, "find top 2 earners per department" or "count errors per server then average them"), immediately reach for a CTE—it shows structured thinking.',
      'If asked "CTE vs Subquery?", answer clearly: they usually produce the same query plan, but CTEs read top-to-bottom, let you reuse the same named step multiple times, and are far easier to debug.',
      'Name your CTEs after what the rows represent (`active_servers`, `ranked_staff`, `big_orders`) rather than generic names like `cte1` or `temp`.',
    ],
    styleGuide: {
      title: 'CTEs Over Inside-Out Subqueries',
      messyCode: `SELECT department, name, salary FROM (SELECT department, name, salary, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk FROM employees) t WHERE rnk <= 2`,
      cleanCode: `WITH ranked_staff AS (
    SELECT
        department,
        name,
        salary,
        ROW_NUMBER() OVER (
            PARTITION BY department
            ORDER BY salary DESC
        ) AS dept_rank
    FROM employees
)
SELECT
    department,
    name,
    salary
FROM ranked_staff
WHERE dept_rank <= 2
ORDER BY department ASC, salary DESC;`,
      whyBetter:
        'A named CTE (`ranked_staff`) turns an inside-out one-liner into two clear paragraphs that any teammate can read and test step by step.',
      rules: [
        'Use `WITH name AS (...)` instead of deeply nested `FROM (SELECT ...)` subqueries.',
        'Give every CTE a descriptive `snake_case` name (`big_orders`, `ranked_staff`), never `t1`.',
        'Use only one `WITH` keyword at the top and separate multiple CTEs with commas.',
        'Keep one blank line or clear alignment between the CTE block and the final `SELECT`.',
      ],
    },
    practiceQuestionIds: ['sql-16', 'sql-20'],
  },

  // ===================== 13. WINDOW FUNCTIONS =====================
  {
    id: 'kb-sql-window-functions',
    track: 'sql',
    topicGroupId: 'cte-window',
    title: 'Window Functions',
    subtitle: 'Compute ranks and running totals across rows without squashing individual records.',
    readMinutes: 6,
    mentalModel:
      '`GROUP BY` crushes all rows in a team into **one** summary row—you lose the individual names. A **window function** (`OVER (...)`) is like handing each person on the team a sticky note showing their rank or running total while **everyone stays in their seat**.',
    sections: [
      {
        heading: '1. Ranking Rows with ROW_NUMBER() and PARTITION BY',
        body: 'The magic keyword of every window function is **`OVER (...)`**. Inside `OVER`, **`PARTITION BY`** splits rows into independent groups (like departments) where the numbering resets to `1`, and **`ORDER BY`** decides who gets `#1`, `#2`, `#3`.',
        code: `SELECT
    name,
    department,
    salary,
    ROW_NUMBER() OVER (
        PARTITION BY department
        ORDER BY salary DESC
    ) AS dept_rank
FROM employees
ORDER BY department ASC, dept_rank ASC;`,
        note: 'Think of `PARTITION BY` like `GROUP BY`, except it keeps every single original row in your result.',
      },
      {
        heading: '2. ROW_NUMBER vs RANK vs DENSE_RANK',
        body: 'All three rank rows, and they only differ when two rows **tie** (say two servers tie at `95%` CPU). **`ROW_NUMBER()`** always assigns unique numbers (`1, 2, 3`). **`RANK()`** gives ties the same rank and skips the next number (`1, 1, 3`). **`DENSE_RANK()`** gives ties the same rank with no gaps (`1, 1, 2`).',
        code: `SELECT
    hostname,
    cpu_pct,
    ROW_NUMBER() OVER (ORDER BY cpu_pct DESC) AS row_num,
    RANK()       OVER (ORDER BY cpu_pct DESC) AS rnk,
    DENSE_RANK() OVER (ORDER BY cpu_pct DESC) AS dense_rnk
FROM servers;`,
        note: 'When you want strictly 2 rows per group (even on a tie), use `ROW_NUMBER()`. When tied #2 items should both be included, use `DENSE_RANK()`.',
      },
      {
        heading: '3. Running Totals with SUM() OVER (ORDER BY ...)',
        body: 'Adding **`OVER (ORDER BY ...)`** after `SUM()` turns a normal total into a **running (cumulative) total** that adds each row onto all earlier rows. You can also add `PARTITION BY` inside `OVER` to restart the running total for each customer or server.',
        code: `SELECT
    id,
    total,
    SUM(total) OVER (ORDER BY id ASC) AS running_total
FROM orders
ORDER BY id ASC;`,
        note: 'If you write `SUM(total) OVER ()` with empty parentheses, SQL puts the grand total of the whole table on every row—super useful for calculating "% of total"!',
      },
      {
        heading: '4. Filtering Window Results with a CTE',
        body: 'Window functions run during the `SELECT` step—**after** `WHERE` has already finished. That is why `WHERE ROW_NUMBER() OVER (...) <= 2` fails. Always calculate the window column in a CTE first, then filter by its alias in the outer `WHERE`.',
        code: `WITH ranked AS (
    SELECT
        department,
        name,
        salary,
        ROW_NUMBER() OVER (
            PARTITION BY department
            ORDER BY salary DESC
        ) AS rnk
    FROM employees
)
SELECT department, name, salary
FROM ranked
WHERE rnk <= 2;`,
      },
    ],
    visual: {
      type: 'sql-group',
      title: 'How PARTITION BY Resets ROW_NUMBER()',
      caption: '`PARTITION BY department` starts ranking fresh at `#1` inside each department.',
      data: {
        buckets: [
          { label: 'Engineering', items: ['#1 Noah', '#2 Maya', '#3 Zoe'] },
          { label: 'Sales', items: ['#1 Omar', '#2 Liam'] },
          { label: 'Support', items: ['#1 Ava'] },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Trying to filter a window function inside `WHERE` (e.g., `WHERE ROW_NUMBER() OVER (...) = 1`)',
        why: '`WHERE` executes before window functions exist, so SQL throws a syntax error.',
        fix: 'Compute the window function inside a `WITH` CTE, then filter `WHERE rnk = 1` in the outer query.',
      },
      {
        mistake: 'Forgetting `ORDER BY` inside `SUM(total) OVER (...)` when you want a running total',
        why: '`SUM(total) OVER ()` without `ORDER BY` prints the same grand total on every row instead of accumulating step by step.',
        fix: 'Include `ORDER BY` inside `OVER`: `SUM(total) OVER (ORDER BY id ASC)`.',
      },
      {
        mistake: 'Leaving out the final `ORDER BY` at the bottom of the query',
        why: 'The `ORDER BY` inside `OVER (...)` only controls how the window calculates—it does not guarantee the final display order of the rows.',
        fix: 'Add an explicit `ORDER BY` at the bottom of your query to control output order.',
      },
    ],
    interviewTips: [
      'Be ready to explain `GROUP BY` vs Window Functions in one sentence: "`GROUP BY` collapses rows into one row per group; window functions keep every original row while adding a group-aware calculation."',
      'Expect to explain the tie difference between `ROW_NUMBER` (`1, 2, 3`), `RANK` (`1, 1, 3`), and `DENSE_RANK` (`1, 1, 2`).',
      'Top-N per group (CTE + `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)`) and running totals (`SUM(...) OVER (ORDER BY ...)`) are two of the highest-frequency senior support / analytics SQL questions.',
    ],
    styleGuide: {
      title: 'Readable Window Functions',
      messyCode: `SELECT name, department, salary, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) r FROM employees`,
      cleanCode: `SELECT
    name,
    department,
    salary,
    ROW_NUMBER() OVER (
        PARTITION BY department
        ORDER BY salary DESC
    ) AS dept_rank
FROM employees
ORDER BY department ASC, dept_rank ASC;`,
      whyBetter:
        'Breaking `PARTITION BY` and `ORDER BY` onto indented lines inside `OVER (...)` makes complex windows effortless to read, and a clear alias (`dept_rank`) + final `ORDER BY` keeps output predictable.',
      rules: [
        'Format long `OVER (...)` clauses across multiple indented lines (`PARTITION BY`, then `ORDER BY`).',
        'Always give window columns clear aliases (`AS dept_rank`, `AS running_total`).',
        'Wrap window functions in a CTE whenever you need to filter on the result.',
        'Still include a final `ORDER BY` at the end of the query for guaranteed output order.',
      ],
    },
    practiceQuestionIds: ['sql-17', 'sql-20', 'sql-23'],
  },

  // ===================== 14. UPDATE SAFELY =====================
  {
    id: 'kb-sql-update-safely',
    track: 'sql',
    topicGroupId: 'dml',
    title: 'UPDATE Safely',
    subtitle: 'Modify database records cleanly without ever overwriting the whole table by accident.',
    readMinutes: 4,
    mentalModel:
      'Running `UPDATE` without `WHERE` is like hitting "Replace All" across an entire company spreadsheet without checking what it highlights first. Safe engineers always run a read-only `SELECT` with the exact same `WHERE` clause first—like previewing the highlight before pressing Replace.',
    sections: [
      {
        heading: '1. The Anatomy of an UPDATE Statement',
        body: '`UPDATE` changes existing rows in place. You name the table, list the column changes after **`SET`**, and target the exact rows with **`WHERE`**. You can update multiple columns at once by separating them with commas.',
        code: `UPDATE employees
SET
    salary = salary + 5000,
    department = 'Support'
WHERE id = 4;`,
        note: 'You can reference the column’s current value on the right side of `SET`, like `salary = salary + 5000` or `retry_count = retry_count + 1`.',
      },
      {
        heading: '2. The Golden Safety Habit: Test with SELECT First',
        body: 'Before you touch real data, write your **`SELECT`** with the exact `WHERE` filter you plan to use and run it. Confirm the row count and exact IDs match what you expect—only then swap `SELECT ... FROM` for `UPDATE ... SET`.',
        code: `-- Step 1: Preview the exact rows you are about to change
SELECT id, hostname, status
FROM servers
WHERE env = 'staging' AND region = 'us-east';

-- Step 2: Run the UPDATE with the exact same WHERE clause
UPDATE servers
SET status = 'maintenance'
WHERE env = 'staging' AND region = 'us-east';

-- Step 3: Verify the result
SELECT id, hostname, status
FROM servers
WHERE env = 'staging' AND region = 'us-east';`,
        note: 'The exact same preview habit applies to `DELETE FROM table WHERE ...`—always test with `SELECT` first!',
      },
      {
        heading: '3. Wrapping Risky Changes in a Transaction',
        body: 'In production support, wrap multi-row edits in a **transaction** (`BEGIN TRANSACTION; ...`). A transaction acts like a temporary sandbox: you can run `UPDATE`, check the result with `SELECT`, and either lock it in with **`COMMIT;`** or undo everything instantly with **`ROLLBACK;`** if the row count looks wrong.',
        code: `BEGIN TRANSACTION;

UPDATE employees
SET salary = salary + 5000
WHERE department = 'Support';

-- Check before committing!
SELECT id, name, salary FROM employees WHERE department = 'Support';

COMMIT; -- or ROLLBACK; if something looks wrong`,
        note: 'Transactions are your safety net whenever you update production accounts, configs, or billing tables.',
      },
    ],
    visual: {
      type: 'sql-filter',
      title: 'Targeted UPDATE with WHERE',
      caption: 'Toggle the filter to see only the Support row change while Engineering and Sales stay untouched.',
      data: {
        rule: "SET salary = salary + 5000 WHERE department = 'Support'",
        columns: ['name', 'department', 'new_salary'],
        rows: [
          { cells: ['Maya', 'Engineering', 95000], keep: false },
          { cells: ['Liam', 'Sales', 68000], keep: false },
          { cells: ['Ava', 'Support', 63000], keep: true },
          { cells: ['Noah', 'Engineering', 110000], keep: false },
        ],
      },
    },
    gotchas: [
      {
        mistake: 'Running `UPDATE employees SET salary = 63000;` with no `WHERE` clause',
        why: 'SQL happily updates **every single row in the entire table**, wiping out everyone’s salary with no undo button unless you used a transaction.',
        fix: 'Write the `WHERE` clause first (and preview it with `SELECT`) before running `UPDATE`.',
      },
      {
        mistake: 'Separating `SET` assignments with `AND` instead of a comma `,`',
        why: '`SET status = \'UP\' AND retries = 0` does not update two columns—SQLite evaluates `\'UP\' AND retries = 0` as a boolean `0` and writes `0` into `status`!',
        fix: 'Always separate multiple `SET` assignments with commas: `SET status = \'UP\', retries = 0`.',
      },
      {
        mistake: 'Updating by a non-unique column like `WHERE name = \'Maya\'` instead of `id`',
        why: 'If two employees share the first name `Maya`, both get updated unintentionally.',
        fix: 'Target rows by their unique primary key (`WHERE id = 1`) whenever updating a single record.',
      },
    ],
    interviewTips: [
      'When an interviewer asks "How would you safely run an `UPDATE` or `DELETE` on a production database?", give the 4-step playbook: (1) preview affected rows with `SELECT` using the same `WHERE`, (2) wrap in a `BEGIN TRANSACTION`, (3) verify the changed row count with `SELECT`, and (4) `COMMIT` (or `ROLLBACK` if anything looks off).',
      'Mention targeting by primary key (`id`) whenever modifying a single row so duplicate names or hostnames never get hit.',
      'Be ready to catch the `SET col1 = a AND col2 = b` bug—always use commas in `SET` and `AND` in `WHERE`.',
    ],
    styleGuide: {
      title: 'Safe, Verifiable UPDATE Workflow',
      messyCode: `update employees set salary = salary + 5000 where department = 'Support'`,
      cleanCode: `-- 1. Preview target rows first
SELECT id, name, salary
FROM employees
WHERE department = 'Support';

-- 2. Apply targeted update
UPDATE employees
SET salary = salary + 5000
WHERE department = 'Support';

-- 3. Verify updated rows
SELECT id, name, salary
FROM employees
WHERE department = 'Support';`,
      whyBetter:
        'Previewing before updating and verifying right afterward eliminates accidental whole-table overwrites and gives you a clear audit trail for incident tickets.',
      rules: [
        'Always run a `SELECT` with the exact same `WHERE` clause before running `UPDATE` or `DELETE`.',
        'Never run `UPDATE` without a `WHERE` clause unless intentionally changing every row.',
        'Separate multiple columns in `SET` with commas `,` (never `AND`).',
        'Use `BEGIN TRANSACTION` + verify + `COMMIT` / `ROLLBACK` on production databases.',
      ],
    },
    practiceQuestionIds: ['sql-18'],
  },
];
