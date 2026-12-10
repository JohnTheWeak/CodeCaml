import type { Question } from '../../types';

const EMPLOYEES_SETUP = `
CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT,
  department TEXT,
  salary INTEGER
);
INSERT INTO employees VALUES
  (1, 'Maya', 'Engineering', 95000),
  (2, 'Liam', 'Sales', 68000),
  (3, 'Noah', 'Engineering', 110000),
  (4, 'Ava', 'Support', 58000),
  (5, 'Zoe', 'Engineering', 88000),
  (6, 'Omar', 'Sales', 74000);
`;

const PRODUCTS_SETUP = `
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT,
  category TEXT,
  price INTEGER
);
INSERT INTO products VALUES
  (1, 'Mechanical Keyboard', 'Hardware', 140),
  (2, 'USB-C Hub', 'Accessories', 45),
  (3, '4K Monitor', 'Hardware', 420),
  (4, 'Desk Lamp', 'Office', 55),
  (5, 'Standing Desk', 'Office', 590),
  (6, 'Mouse Pad', 'Accessories', 20);
`;

const ORDERS_SETUP = `
CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT,
  city TEXT
);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER,
  total INTEGER
);
INSERT INTO customers VALUES
  (1, 'Maya', 'Austin'),
  (2, 'Liam', 'Seattle'),
  (3, 'Ava', 'Boston');
INSERT INTO orders VALUES
  (101, 1, 250),
  (102, 2, 85),
  (103, 1, 410),
  (104, 3, 120);
`;

const CONTACTS_SETUP = `
CREATE TABLE contacts (
  id INTEGER PRIMARY KEY,
  name TEXT,
  email TEXT
);
INSERT INTO contacts VALUES
  (1, 'Maya', 'maya@co.com'),
  (2, 'Liam', NULL),
  (3, 'Ava', 'ava@co.com');
`;

const LEFT_JOIN_SETUP = `
CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT,
  city TEXT
);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER,
  total INTEGER
);
INSERT INTO customers VALUES
  (1, 'Maya', 'Austin'),
  (2, 'Liam', 'Seattle'),
  (3, 'Ava', 'Boston'),
  (4, 'Noah', 'Denver');
INSERT INTO orders VALUES
  (101, 1, 250),
  (102, 2, 85),
  (103, 1, 410),
  (104, 3, 120);
`;

const UNION_SETUP = `
CREATE TABLE active_users (email TEXT);
CREATE TABLE archived_users (email TEXT);
INSERT INTO active_users VALUES ('maya@co.com'), ('liam@co.com');
INSERT INTO archived_users VALUES ('ava@co.com'), ('liam@co.com');
`;

const DUP_EMAILS_SETUP = `
CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  email TEXT
);
INSERT INTO accounts VALUES
  (1, 'maya@co.com'),
  (2, 'liam@co.com'),
  (3, 'maya@co.com'),
  (4, 'ava@co.com'),
  (5, 'liam@co.com'),
  (6, 'noah@co.com');
`;

export const SQL_QUESTIONS: Question[] = [
  // ================= BEGINNER (4) =================
  {
    id: 'sql-1',
    track: 'sql',
    order: 1,
    topic: 'SELECT & WHERE',
    title: 'Find High Earners',
    difficulty: 'Beginner',
    description:
      'Query the `employees` table to return `name` and `salary` for employees who earn more than `80000`.',
    shortExplanation:
      '`SELECT` picks which columns you want to see, `FROM` picks the table, and `WHERE` filters out rows that do not match your rule.',
    contextNote: 'Table `employees` (id, name, department, salary) — 6 rows loaded in live SQLite.',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'How WHERE Filters Rows',
      caption: 'Toggle the filter rule to see which rows survive `WHERE salary > 80000`.',
      data: {
        rule: 'salary > 80000',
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
    challengeStarter: `-- Select name and salary from the employees table
-- Keep only rows where salary is greater than 80000
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the table name and filter condition.',
      starterCode: `SELECT name, salary
FROM BLANK
WHERE salary BLANK 80000;
`,
    },
    hints: [
      'The table name is `employees`.',
      'Use `>` for "greater than".',
      'Write `SELECT name, salary FROM employees WHERE salary > 80000;`.',
    ],
    answer: `SELECT name, salary
FROM employees
WHERE salary > 80000;`,
    answerExplanation:
      'SQL checks each row in `employees`, keeps Maya (95000), Noah (110000), and Zoe (88000), and returns only the two requested columns.',
    relatedCheatsheetIds: ['sql-cs-select'],
    validation: {
      sqlExpectedColumns: ['name', 'salary'],
      sqlExpectedRows: [
        ['Maya', 95000],
        ['Noah', 110000],
        ['Zoe', 88000],
      ],
      sqlOrderMatters: false,
    },
  },
  {
    id: 'sql-7',
    track: 'sql',
    order: 2,
    topic: 'SELECT DISTINCT',
    title: 'List Unique Departments',
    difficulty: 'Beginner',
    description:
      'Return each unique `department` name from the `employees` table (no duplicates), sorted alphabetically.',
    shortExplanation:
      '`SELECT DISTINCT column` removes repeated values so you only see each unique value once.',
    contextNote: 'Table `employees` repeats Engineering 3 times and Sales 2 times.',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-group',
      title: 'Removing Duplicate Values',
      caption: 'Toggle to see 6 rows collapse to 3 unique department names.',
      data: {
        buckets: [
          { label: 'Engineering', items: ['Maya', 'Noah', 'Zoe'] },
          { label: 'Sales', items: ['Liam', 'Omar'] },
          { label: 'Support', items: ['Ava'] },
        ],
      },
    },
    challengeStarter: `-- Select unique department values from employees
-- Sort alphabetically (ORDER BY department ASC)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Add the keyword that removes duplicates from the selected column.',
      starterCode: `SELECT BLANK department
FROM employees
ORDER BY department ASC;
`,
    },
    hints: [
      'Put `DISTINCT` right after `SELECT`.',
      'Sort with `ORDER BY department ASC`.',
      'Full query: `SELECT DISTINCT department FROM employees ORDER BY department ASC;`.',
    ],
    answer: `SELECT DISTINCT department
FROM employees
ORDER BY department ASC;`,
    answerExplanation: '`DISTINCT` deduplicates the column so Engineering, Sales, and Support appear once each.',
    relatedCheatsheetIds: ['sql-cs-select'],
    validation: {
      sqlExpectedColumns: ['department'],
      sqlExpectedRows: [['Engineering'], ['Sales'], ['Support']],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-8',
    track: 'sql',
    order: 3,
    topic: 'WHERE & ASC Sort',
    title: 'Budget Products Under $60',
    difficulty: 'Beginner',
    description:
      'From `products`, return `name` and `price` for items costing less than `60`, sorted from cheapest to most expensive.',
    shortExplanation:
      'Combine `WHERE price < 60` with `ORDER BY price ASC` to filter and sort in one query.',
    contextNote: 'Table `products` has Mouse Pad ($20), USB-C Hub ($45), and Desk Lamp ($55) under $60.',
    sqlSetup: PRODUCTS_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'Filtering Affordable Items',
      caption: 'Toggle `WHERE price < 60` to see budget products highlighted.',
      data: {
        rule: 'price < 60',
        columns: ['name', 'price'],
        rows: [
          { cells: ['Mouse Pad', 20], keep: true },
          { cells: ['USB-C Hub', 45], keep: true },
          { cells: ['Desk Lamp', 55], keep: true },
          { cells: ['Mechanical Keyboard', 140], keep: false },
          { cells: ['4K Monitor', 420], keep: false },
        ],
      },
    },
    challengeStarter: `-- Select name and price from products
-- Keep items where price < 60
-- Order by price ascending
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the comparison operator so it keeps items under $60 instead of over $60.',
      starterCode: `SELECT name, price
FROM products
WHERE price > 60
ORDER BY price ASC;
`,
    },
    hints: [
      'Change `>` to `<` for "less than".',
      '`ORDER BY price ASC` puts the cheapest item first.',
      'Write `WHERE price < 60`.',
    ],
    answer: `SELECT name, price
FROM products
WHERE price < 60
ORDER BY price ASC;`,
    answerExplanation:
      'Filtering with `price < 60` and sorting `ASC` returns Mouse Pad (20), USB-C Hub (45), and Desk Lamp (55).',
    relatedCheatsheetIds: ['sql-cs-select', 'sql-cs-order'],
    validation: {
      sqlExpectedColumns: ['name', 'price'],
      sqlExpectedRows: [
        ['Mouse Pad', 20],
        ['USB-C Hub', 45],
        ['Desk Lamp', 55],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-2',
    track: 'sql',
    order: 4,
    topic: 'ORDER BY & LIMIT',
    title: 'Top 3 Most Expensive Products',
    difficulty: 'Beginner',
    description:
      'From the `products` table, return `name` and `price` for the 3 most expensive items, ordered from highest price to lowest.',
    shortExplanation:
      '`ORDER BY column DESC` sorts from highest to lowest. Adding `LIMIT 3` cuts the result down to just the top 3 rows.',
    contextNote: 'Table `products` (id, name, category, price) — 6 products loaded.',
    sqlSetup: PRODUCTS_SETUP,
    visual: {
      type: 'sql-sort',
      title: 'Sorting & Slicing Top Rows',
      caption: 'Toggle `ORDER BY price DESC` and `LIMIT 3` to watch rows rearrange.',
      data: {
        rows: [
          { name: 'Mechanical Keyboard', price: 140 },
          { name: 'USB-C Hub', price: 45 },
          { name: '4K Monitor', price: 420 },
          { name: 'Desk Lamp', price: 55 },
          { name: 'Standing Desk', price: 590 },
        ],
        limit: 3,
      },
    },
    challengeStarter: `-- Select name and price from products
-- Sort by price from highest to lowest
-- Return only the top 3 rows
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This query returns the cheapest products instead of the most expensive. Fix the sort direction.',
      starterCode: `SELECT name, price
FROM products
ORDER BY price ASC
LIMIT 3;
`,
    },
    hints: [
      '`ASC` sorts from lowest to highest.',
      'Use `DESC` (descending) to put the biggest prices first.',
      'Change `ASC` to `DESC`.',
    ],
    answer: `SELECT name, price
FROM products
ORDER BY price DESC
LIMIT 3;`,
    answerExplanation:
      '`ORDER BY price DESC` puts Standing Desk ($590), 4K Monitor ($420), and Mechanical Keyboard ($140) at the top, and `LIMIT 3` stops there.',
    relatedCheatsheetIds: ['sql-cs-order'],
    validation: {
      sqlExpectedColumns: ['name', 'price'],
      sqlExpectedRows: [
        ['Standing Desk', 590],
        ['4K Monitor', 420],
        ['Mechanical Keyboard', 140],
      ],
      sqlOrderMatters: true,
    },
  },

  // ================= EASY (4) =================
  {
    id: 'sql-9',
    track: 'sql',
    order: 5,
    topic: 'Pattern Search (LIKE)',
    title: 'Find All Desk Items',
    difficulty: 'Easy',
    description:
      'From `products`, return `name` and `price` for every product whose `name` contains the word `Desk` using `LIKE`.',
    shortExplanation:
      '`LIKE \'%Desk%\'` matches any text containing `"Desk"` anywhere inside it — `%` acts as a wildcard for any characters.',
    contextNote: 'Matches `Desk Lamp` and `Standing Desk`.',
    sqlSetup: PRODUCTS_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'Wildcard Matching with LIKE',
      caption: '`%Desk%` matches both "Desk Lamp" and "Standing Desk".',
      data: {
        rule: "name LIKE '%Desk%'",
        columns: ['name', 'price'],
        rows: [
          { cells: ['Mechanical Keyboard', 140], keep: false },
          { cells: ['Desk Lamp', 55], keep: true },
          { cells: ['Standing Desk', 590], keep: true },
          { cells: ['Mouse Pad', 20], keep: false },
        ],
      },
    },
    challengeStarter: `-- Select name and price from products
-- Keep rows where name contains 'Desk' using LIKE
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the `LIKE` pattern with `%` wildcards.',
      starterCode: `SELECT name, price
FROM products
WHERE name LIKE 'BLANK';
`,
    },
    hints: [
      'Use `%` on both sides so `"Desk"` can appear at the start OR end.',
      'Pattern: `\'%Desk%\'`.',
      'Write `WHERE name LIKE \'%Desk%\';`.',
    ],
    answer: `SELECT name, price
FROM products
WHERE name LIKE '%Desk%';`,
    answerExplanation:
      'Putting `%` before and after `Desk` matches both `Desk Lamp` and `Standing Desk`.',
    relatedCheatsheetIds: ['sql-cs-select'],
    validation: {
      sqlExpectedColumns: ['name', 'price'],
      sqlExpectedRows: [
        ['Desk Lamp', 55],
        ['Standing Desk', 590],
      ],
      sqlOrderMatters: false,
    },
  },
  {
    id: 'sql-3',
    track: 'sql',
    order: 6,
    topic: 'GROUP BY & COUNT',
    title: 'Count Staff per Department',
    difficulty: 'Easy',
    description:
      'From `employees`, return each `department` and the number of people in it (named `headcount`).',
    shortExplanation:
      '`GROUP BY` puts matching rows into buckets, and `COUNT(*)` counts how many rows landed in each bucket.',
    contextNote: 'Table `employees` has Engineering (3), Sales (2), Support (1).',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-group',
      title: 'How GROUP BY Buckets Rows',
      caption: 'Toggle grouping to see individual employees collapse into department totals.',
      data: {
        buckets: [
          { label: 'Engineering', items: ['Maya', 'Noah', 'Zoe'] },
          { label: 'Sales', items: ['Liam', 'Omar'] },
          { label: 'Support', items: ['Ava'] },
        ],
      },
    },
    challengeStarter: `-- Select department and count of employees aliased as headcount
-- Group the results by department
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the count alias and GROUP BY column.',
      starterCode: `SELECT department, COUNT(*) AS BLANK
FROM employees
GROUP BY BLANK;
`,
    },
    hints: [
      'Use `AS headcount` to name the counted column.',
      'Every non-aggregated column in `SELECT` must appear in `GROUP BY`.',
      'End with `GROUP BY department;`.',
    ],
    answer: `SELECT department, COUNT(*) AS headcount
FROM employees
GROUP BY department;`,
    answerExplanation:
      'SQL puts Engineering, Sales, and Support into 3 buckets, then counts the rows inside each bucket.',
    relatedCheatsheetIds: ['sql-cs-group'],
    validation: {
      sqlExpectedColumns: ['department', 'headcount'],
      sqlExpectedRows: [
        ['Engineering', 3],
        ['Sales', 2],
        ['Support', 1],
      ],
      sqlOrderMatters: false,
    },
  },
  {
    id: 'sql-10',
    track: 'sql',
    order: 7,
    topic: 'Aggregations (AVG)',
    title: 'Average Price per Category',
    difficulty: 'Easy',
    description:
      'From `products`, return each `category` and its rounded average price (`ROUND(AVG(price)) AS avg_price`).',
    shortExplanation:
      '`AVG(column)` computes the mean for each `GROUP BY` bucket, and `ROUND()` keeps the number tidy.',
    contextNote: 'Categories: Hardware (avg 280), Accessories (avg 33), Office (avg 323).',
    sqlSetup: PRODUCTS_SETUP,
    visual: {
      type: 'sql-group',
      title: 'Averaging Within Categories',
      caption: 'Each category groups its products before computing `AVG(price)`.',
      data: {
        buckets: [
          { label: 'Hardware', items: ['$140', '$420'] },
          { label: 'Office', items: ['$55', '$590'] },
          { label: 'Accessories', items: ['$45', '$20'] },
        ],
      },
    },
    challengeStarter: `-- Select category and ROUND(AVG(price)) AS avg_price from products
-- Group by category
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This query sums prices instead of averaging them. Switch `SUM` to `AVG`.',
      starterCode: `SELECT category, ROUND(SUM(price)) AS avg_price
FROM products
GROUP BY category;
`,
    },
    hints: [
      '`SUM()` adds everything up; `AVG()` computes the average.',
      'Keep `ROUND(AVG(price)) AS avg_price`.',
      'Group by `category`.',
    ],
    answer: `SELECT category, ROUND(AVG(price)) AS avg_price
FROM products
GROUP BY category;`,
    answerExplanation:
      'Grouping by `category` calculates the rounded average price for Accessories (33), Hardware (280), and Office (323).',
    relatedCheatsheetIds: ['sql-cs-group'],
    validation: {
      sqlExpectedColumns: ['category', 'avg_price'],
      sqlExpectedRows: [
        ['Accessories', 33],
        ['Hardware', 280],
        ['Office', 323],
      ],
      sqlOrderMatters: false,
    },
  },
  {
    id: 'sql-4',
    track: 'sql',
    order: 8,
    topic: 'HAVING',
    title: 'Keep Larger Teams Only',
    difficulty: 'Easy',
    description:
      'From `employees`, return `department` and `COUNT(*) AS headcount`, keeping only departments with **2 or more** people.',
    shortExplanation:
      '`WHERE` filters single rows *before* grouping. `HAVING` filters whole groups *after* `GROUP BY` and `COUNT(*)` finish.',
    contextNote: 'Only Engineering (3) and Sales (2) have 2 or more employees.',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-group',
      title: 'WHERE vs HAVING',
      caption: 'Switch to Grouped view — Support (1) gets dropped by `HAVING COUNT(*) >= 2`.',
      data: {
        minCount: 2,
        buckets: [
          { label: 'Engineering', items: ['Maya', 'Noah', 'Zoe'] },
          { label: 'Sales', items: ['Liam', 'Omar'] },
          { label: 'Support', items: ['Ava'] },
        ],
      },
    },
    challengeStarter: `-- Return department and COUNT(*) AS headcount from employees
-- Group by department
-- Keep only departments with at least 2 people
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'SQL rejects `COUNT(*)` inside `WHERE`. Replace it with the right post-group clause.',
      starterCode: `SELECT department, COUNT(*) AS headcount
FROM employees
GROUP BY department
WHERE COUNT(*) >= 2;
`,
    },
    hints: [
      'You cannot use `WHERE` to filter `COUNT(*)`.',
      'Use `HAVING` right after `GROUP BY`.',
      'Replace `WHERE COUNT(*) >= 2;` with `HAVING COUNT(*) >= 2;`.',
    ],
    answer: `SELECT department, COUNT(*) AS headcount
FROM employees
GROUP BY department
HAVING COUNT(*) >= 2;`,
    answerExplanation:
      '`HAVING` checks each finished group bucket and drops Support because its count (1) is less than 2.',
    relatedCheatsheetIds: ['sql-cs-group'],
    validation: {
      sqlExpectedColumns: ['department', 'headcount'],
      sqlExpectedRows: [
        ['Engineering', 3],
        ['Sales', 2],
      ],
      sqlOrderMatters: false,
    },
  },

  // ================= CORE (4) =================
  {
    id: 'sql-5',
    track: 'sql',
    order: 9,
    topic: 'INNER JOIN',
    title: 'Match Orders to Customers',
    difficulty: 'Core',
    description:
      'Join `orders` and `customers` so you return each customer `name` and order `total`, sorted by `orders.id` ascending.',
    shortExplanation:
      'An `INNER JOIN` connects two tables wherever a shared ID column matches (here `orders.customer_id = customers.id`).',
    contextNote: 'Tables: `customers(id, name, city)` and `orders(id, customer_id, total)`.',
    sqlSetup: ORDERS_SETUP,
    visual: {
      type: 'sql-join',
      title: 'How INNER JOIN Connects Two Tables',
      caption: 'Click any order row to trace its `customer_id` match.',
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
    challengeStarter: `-- Select customers.name and orders.total
-- Join orders with customers on orders.customer_id = customers.id
-- Order by orders.id ASC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the missing JOIN table and matching ON condition.',
      starterCode: `SELECT customers.name, orders.total
FROM orders
INNER JOIN BLANK ON orders.customer_id = BLANK.id
ORDER BY orders.id ASC;
`,
    },
    hints: [
      'You are joining `orders` with the `customers` table.',
      'Connect the foreign key `orders.customer_id` to `customers.id`.',
      'Line 3: `INNER JOIN customers ON orders.customer_id = customers.id`.',
    ],
    answer: `SELECT customers.name, orders.total
FROM orders
INNER JOIN customers ON orders.customer_id = customers.id
ORDER BY orders.id ASC;`,
    answerExplanation:
      'Every order looks up its matching customer ID, pairing order totals with the buyer’s name cleanly.',
    relatedCheatsheetIds: ['sql-cs-join'],
    validation: {
      sqlExpectedColumns: ['name', 'total'],
      sqlExpectedRows: [
        ['Maya', 250],
        ['Liam', 85],
        ['Maya', 410],
        ['Ava', 120],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-6',
    track: 'sql',
    order: 10,
    topic: 'CASE Labels',
    title: 'Tag Order Sizes',
    difficulty: 'Core',
    description:
      'From `orders`, select `id`, `total`, and a new column `size` that says `"Large"` when `total >= 200` and `"Standard"` otherwise. Order by `id` ASC.',
    shortExplanation:
      '`CASE WHEN ... THEN ... ELSE ... END` works like an `if/else` inside a SQL `SELECT`, letting you label rows on the fly.',
    contextNote: 'Table `orders` has totals: 250, 85, 410, 120.',
    sqlSetup: ORDERS_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'Labeling Rows with CASE',
      caption: 'Toggle to see which orders receive `"Large"` vs `"Standard"`.',
      data: {
        rule: 'total >= 200 → Large',
        columns: ['id', 'total', 'size'],
        rows: [
          { cells: [101, 250, 'Large'], keep: true },
          { cells: [102, 85, 'Standard'], keep: false },
          { cells: [103, 410, 'Large'], keep: true },
          { cells: [104, 120, 'Standard'], keep: false },
        ],
      },
    },
    challengeStarter: `-- Select id, total, and a CASE column named size
-- If total >= 200 then 'Large', else 'Standard'
-- Order by id ASC
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the threshold and add the missing `END` keyword on the CASE block.',
      starterCode: `SELECT id, total,
  CASE
    WHEN total >= 500 THEN 'Large'
    ELSE 'Standard'
  AS size
FROM orders
ORDER BY id ASC;
`,
    },
    hints: [
      'Every `CASE` block must close with `END` before `AS size`.',
      'Check the cutoff number: Large orders are `>= 200`, not `500`.',
      'Write `WHEN total >= 200 THEN \'Large\' ELSE \'Standard\' END AS size`.',
    ],
    answer: `SELECT id, total,
  CASE
    WHEN total >= 200 THEN 'Large'
    ELSE 'Standard'
  END AS size
FROM orders
ORDER BY id ASC;`,
    answerExplanation:
      'SQL evaluates the `CASE` condition for every row and labels orders 101 and 103 as `Large` while 102 and 104 become `Standard`.',
    relatedCheatsheetIds: ['sql-cs-case'],
    validation: {
      sqlExpectedColumns: ['id', 'total', 'size'],
      sqlExpectedRows: [
        [101, 250, 'Large'],
        [102, 85, 'Standard'],
        [103, 410, 'Large'],
        [104, 120, 'Standard'],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-11',
    track: 'sql',
    order: 11,
    topic: 'JOIN + SUM',
    title: 'Total Spend per Customer',
    difficulty: 'Core',
    description:
      'Join `orders` and `customers`, then return each customer `name` and their total spending (`SUM(orders.total) AS total_spent`), ordered highest spend first.',
    shortExplanation:
      'Combining `INNER JOIN` with `GROUP BY` and `SUM()` is one of the most common real-world reporting queries.',
    contextNote: 'Maya has two orders (250 + 410 = 660), Ava has 120, Liam has 85.',
    sqlSetup: ORDERS_SETUP,
    visual: {
      type: 'sql-join',
      title: 'Join Then Sum by Customer',
      caption: 'Orders link to customers first, then get summed per customer name.',
      data: {
        leftTitle: 'orders',
        rightTitle: 'customers',
        leftRows: [
          { id: 101, fk: 1, extra: '$250' },
          { id: 103, fk: 1, extra: '$410' },
          { id: 104, fk: 3, extra: '$120' },
          { id: 102, fk: 2, extra: '$85' },
        ],
        rightRows: [
          { id: 1, name: 'Maya', extra: '$660 total' },
          { id: 3, name: 'Ava', extra: '$120 total' },
          { id: 2, name: 'Liam', extra: '$85 total' },
        ],
      },
    },
    challengeStarter: `-- Select customers.name and SUM(orders.total) AS total_spent
-- Join orders and customers
-- Group by customers.name and order by total_spent DESC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the `SUM` aggregation and `GROUP BY` column.',
      starterCode: `SELECT customers.name, BLANK(orders.total) AS total_spent
FROM orders
INNER JOIN customers ON orders.customer_id = customers.id
GROUP BY BLANK
ORDER BY total_spent DESC;
`,
    },
    hints: [
      'Use `SUM(orders.total)` to add up all orders for each customer.',
      'Group by `customers.name`.',
      'Order by `total_spent DESC` so Maya ($660) appears first.',
    ],
    answer: `SELECT customers.name, SUM(orders.total) AS total_spent
FROM orders
INNER JOIN customers ON orders.customer_id = customers.id
GROUP BY customers.name
ORDER BY total_spent DESC;`,
    answerExplanation:
      'Joining attaches customer names to each order, and `GROUP BY customers.name` sums Maya’s two orders into `660`.',
    relatedCheatsheetIds: ['sql-cs-join', 'sql-cs-group'],
    validation: {
      sqlExpectedColumns: ['name', 'total_spent'],
      sqlExpectedRows: [
        ['Maya', 660],
        ['Ava', 120],
        ['Liam', 85],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-12',
    track: 'sql',
    order: 12,
    topic: 'Subqueries',
    title: 'Above-Average Earners',
    difficulty: 'Core',
    description:
      'From `employees`, return `name` and `salary` for everyone earning more than the company average salary using a subquery in `WHERE`.',
    shortExplanation:
      'A subquery inside parentheses `(SELECT AVG(salary) FROM employees)` computes a value dynamically so you never have to hardcode averages.',
    contextNote: 'Company average salary is ~82,167 — Maya, Noah, and Zoe earn above average.',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'Filtering Against a Dynamic Average',
      caption: 'Subquery calculates `AVG(salary) = 82,167`, then `WHERE` keeps everyone above it.',
      data: {
        rule: 'salary > (SELECT AVG(salary) FROM employees)',
        columns: ['name', 'salary'],
        rows: [
          { cells: ['Maya', 95000], keep: true },
          { cells: ['Liam', 68000], keep: false },
          { cells: ['Noah', 110000], keep: true },
          { cells: ['Ava', 58000], keep: false },
          { cells: ['Zoe', 88000], keep: true },
          { cells: ['Omar', 74000], keep: false },
        ],
      },
    },
    challengeStarter: `-- Select name and salary from employees
-- Keep rows where salary > (SELECT AVG(salary) FROM employees)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the subquery inside `WHERE` to compute the average salary.',
      starterCode: `SELECT name, salary
FROM employees
WHERE salary > (SELECT BLANK(salary) FROM employees);
`,
    },
    hints: [
      'Use `AVG(salary)` inside the inner `SELECT`.',
      'Wrap the subquery in parentheses `(...)`.',
      'Write `WHERE salary > (SELECT AVG(salary) FROM employees);`.',
    ],
    answer: `SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);`,
    answerExplanation:
      'SQL runs the inner query first (`82166.67`), then compares every employee’s salary against it.',
    relatedCheatsheetIds: ['sql-cs-select', 'sql-cs-group'],
    validation: {
      sqlExpectedColumns: ['name', 'salary'],
      sqlExpectedRows: [
        ['Maya', 95000],
        ['Noah', 110000],
        ['Zoe', 88000],
      ],
      sqlOrderMatters: false,
    },
  },
  {
    id: 'sql-13',
    track: 'sql',
    order: 13,
    topic: 'NULL & COALESCE',
    title: 'Replace Missing Emails',
    difficulty: 'Beginner',
    description:
      'From `contacts`, select `name` and `COALESCE(email, \'No Email\') AS contact_email`, ordered by `id ASC`.',
    shortExplanation:
      '`NULL` means missing data in SQL. `COALESCE(col, fallback)` swaps any `NULL` with a clean default label.',
    contextNote: 'Table `contacts`: Maya (maya@co.com), Liam (NULL), Ava (ava@co.com).',
    sqlSetup: CONTACTS_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'Handling Missing Values with COALESCE',
      caption: 'When `email` is `NULL`, `COALESCE` fills in `"No Email"`.',
      data: {
        rule: "COALESCE(email, 'No Email')",
        columns: ['name', 'contact_email'],
        rows: [
          { cells: ['Maya', 'maya@co.com'], keep: false },
          { cells: ['Liam', 'No Email'], keep: true },
          { cells: ['Ava', 'ava@co.com'], keep: false },
        ],
      },
    },
    challengeStarter: `-- Select name and COALESCE(email, 'No Email') AS contact_email from contacts
-- Order by id ASC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `COALESCE` to replace `NULL` emails with `\'No Email\'`.',
      starterCode: `SELECT name, BLANK(email, 'No Email') AS contact_email
FROM contacts
ORDER BY id ASC;
`,
    },
    hints: [
      '`COALESCE(email, \'No Email\')` returns `email` when present, or `\'No Email\'` when `NULL`.',
      'Alias the column with `AS contact_email`.',
      'Order by `id ASC`.',
    ],
    answer: `SELECT name, COALESCE(email, 'No Email') AS contact_email
FROM contacts
ORDER BY id ASC;`,
    answerExplanation:
      '`COALESCE` leaves Maya and Ava untouched and replaces Liam’s `NULL` with `No Email`.',
    relatedCheatsheetIds: ['sql-cs-select'],
    validation: {
      sqlExpectedColumns: ['name', 'contact_email'],
      sqlExpectedRows: [
        ['Maya', 'maya@co.com'],
        ['Liam', 'No Email'],
        ['Ava', 'ava@co.com'],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-14',
    track: 'sql',
    order: 14,
    topic: 'LEFT JOIN',
    title: 'Find Customers With Zero Orders',
    difficulty: 'Easy',
    description:
      'Use `LEFT JOIN` to connect `customers` to `orders`, then filter with `WHERE orders.id IS NULL` to return the `name` of customers who never placed an order.',
    shortExplanation:
      'An `INNER JOIN` drops unmatched rows. A `LEFT JOIN` keeps every row from the left table and puts `NULL` where no match exists — perfect for finding missing records.',
    contextNote: 'Customers: Maya, Liam, Ava (all have orders), and Noah (0 orders).',
    sqlSetup: LEFT_JOIN_SETUP,
    visual: {
      type: 'sql-join',
      title: 'LEFT JOIN Keeps Unmatched Rows',
      caption: 'Noah has no matching order row, so `orders.id` becomes `NULL`.',
      data: {
        leftTitle: 'customers',
        rightTitle: 'orders',
        leftRows: [
          { id: 1, fk: 1, extra: 'Maya' },
          { id: 4, fk: 99, extra: 'Noah (no order)' },
        ],
        rightRows: [
          { id: 1, name: 'Order #101', extra: '$250' },
        ],
      },
    },
    challengeStarter: `-- Select customers.name from customers
-- LEFT JOIN orders ON customers.id = orders.customer_id
-- Keep only rows where orders.id IS NULL
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `LEFT JOIN` and `IS NULL` to find customers with no orders.',
      starterCode: `SELECT customers.name
FROM customers
BLANK JOIN orders ON customers.id = orders.customer_id
WHERE orders.id IS BLANK;
`,
    },
    hints: [
      'Use `LEFT JOIN` so customers without orders are kept.',
      'Check missing values with `IS NULL` (never `= NULL`).',
      'Only `Noah` has no matching row in `orders`.',
    ],
    answer: `SELECT customers.name
FROM customers
LEFT JOIN orders ON customers.id = orders.customer_id
WHERE orders.id IS NULL;`,
    answerExplanation:
      '`LEFT JOIN` keeps Noah with `NULL` order columns, and `WHERE orders.id IS NULL` isolates him cleanly.',
    relatedCheatsheetIds: ['sql-cs-join'],
    validation: {
      sqlExpectedColumns: ['name'],
      sqlExpectedRows: [['Noah']],
      sqlOrderMatters: false,
    },
  },
  {
    id: 'sql-15',
    track: 'sql',
    order: 15,
    topic: 'Set Operations (UNION)',
    title: 'Combine Unique Emails From Two Tables',
    difficulty: 'Easy',
    description:
      'Combine `email` from `active_users` and `archived_users` using `UNION` (removing duplicates), ordered by `email ASC`.',
    shortExplanation:
      '`UNION` stacks results from two `SELECT` queries vertically and removes duplicate rows (`UNION ALL` keeps duplicates).',
    contextNote: '`active_users` has maya & liam; `archived_users` has ava & liam.',
    sqlSetup: UNION_SETUP,
    visual: {
      type: 'sql-group',
      title: 'Stacking Tables with UNION',
      caption: '`UNION` combines both email lists and drops the duplicate `liam@co.com`.',
      data: {
        buckets: [
          { label: 'active_users', items: ['maya@co.com', 'liam@co.com'] },
          { label: 'archived_users', items: ['ava@co.com', 'liam@co.com'] },
        ],
      },
    },
    challengeStarter: `-- Select email from active_users
-- UNION with email from archived_users
-- Order by email ASC
`,
    guided: {
      kind: 'fix-bug',
      instruction: '`UNION ALL` keeps duplicate `liam@co.com`. Change it to `UNION` to deduplicate.',
      starterCode: `SELECT email FROM active_users
UNION ALL
SELECT email FROM archived_users
ORDER BY email ASC;
`,
    },
    hints: [
      'Remove `ALL` so `UNION` deduplicates matching rows.',
      'Keep `ORDER BY email ASC;` at the very end.',
      'Returns 3 unique emails: ava, liam, maya.',
    ],
    answer: `SELECT email FROM active_users
UNION
SELECT email FROM archived_users
ORDER BY email ASC;`,
    answerExplanation:
      '`UNION` merges both tables into one deduplicated list of 3 emails sorted alphabetically.',
    relatedCheatsheetIds: ['sql-cs-join'],
    validation: {
      sqlExpectedColumns: ['email'],
      sqlExpectedRows: [['ava@co.com'], ['liam@co.com'], ['maya@co.com']],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-16',
    track: 'sql',
    order: 16,
    topic: 'CTEs (WITH)',
    title: 'Filter High-Value Orders With a CTE',
    difficulty: 'Core',
    description:
      'Create a CTE named `big_orders` (`WITH big_orders AS (...)`) selecting `id` and `total` from `orders` where `total >= 200`, then select `id, total` from `big_orders` ordered by `total DESC`.',
    shortExplanation:
      'A Common Table Expression (`WITH name AS (...)`) gives a temporary name to a query step so complex SQL reads cleanly from top to bottom.',
    contextNote: 'Orders >= 200 are #103 (410) and #101 (250).',
    sqlSetup: ORDERS_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'Step 1 (CTE) → Step 2 (Final Query)',
      caption: 'The CTE isolates orders `>= 200` before the main `SELECT` sorts them.',
      data: {
        rule: 'WITH big_orders AS (... WHERE total >= 200)',
        columns: ['id', 'total'],
        rows: [
          { cells: [103, 410], keep: true },
          { cells: [101, 250], keep: true },
          { cells: [104, 120], keep: false },
          { cells: [102, 85], keep: false },
        ],
      },
    },
    challengeStarter: `-- Write a CTE named big_orders for orders where total >= 200
-- Select id, total from big_orders ordered by total DESC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the `WITH ... AS (...)` CTE definition and main query.',
      starterCode: `BLANK big_orders AS (
  SELECT id, total
  FROM orders
  WHERE total >= 200
)
SELECT id, total
FROM BLANK
ORDER BY total DESC;
`,
    },
    hints: [
      'Start every CTE with the keyword `WITH`.',
      'In the final `SELECT`, query `FROM big_orders`.',
      'Sort by `total DESC` so order 103 (410) comes before 101 (250).',
    ],
    answer: `WITH big_orders AS (
  SELECT id, total
  FROM orders
  WHERE total >= 200
)
SELECT id, total
FROM big_orders
ORDER BY total DESC;`,
    answerExplanation:
      'CTEs let you break multi-step SQL queries into named building blocks that are much easier to read and maintain.',
    relatedCheatsheetIds: ['sql-cs-cte'],
    validation: {
      sqlExpectedColumns: ['id', 'total'],
      sqlExpectedRows: [
        [103, 410],
        [101, 250],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-17',
    track: 'sql',
    order: 17,
    topic: 'Window Functions',
    title: 'Rank Salaries Inside Each Department',
    difficulty: 'Core',
    description:
      'From `employees`, return `name`, `department`, `salary`, and `ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank`, ordered by `department ASC, dept_rank ASC`.',
    shortExplanation:
      'Window functions (`OVER (PARTITION BY ... ORDER BY ...)`) compute rankings or running totals *without* collapsing your rows like `GROUP BY` does.',
    contextNote: 'Ranks reset to `1` inside Engineering, Sales, and Support.',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-group',
      title: 'Ranking Inside Partitions',
      caption: '`PARTITION BY department` restarts `ROW_NUMBER()` at 1 for each team.',
      data: {
        buckets: [
          { label: 'Engineering', items: ['#1 Noah', '#2 Maya', '#3 Zoe'] },
          { label: 'Sales', items: ['#1 Omar', '#2 Liam'] },
          { label: 'Support', items: ['#1 Ava'] },
        ],
      },
    },
    challengeStarter: `-- Select name, department, salary, and ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank
-- Order by department ASC, dept_rank ASC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in `PARTITION BY` and `ORDER BY` inside the `OVER (...)` window.',
      starterCode: `SELECT name, department, salary,
  ROW_NUMBER() OVER (BLANK BY department ORDER BY salary BLANK) AS dept_rank
FROM employees
ORDER BY department ASC, dept_rank ASC;
`,
    },
    hints: [
      'Use `PARTITION BY department` to restart numbering per department.',
      'Use `ORDER BY salary DESC` so the highest earner gets rank `1`.',
      'Alias the window column `AS dept_rank`.',
    ],
    answer: `SELECT name, department, salary,
  ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank
FROM employees
ORDER BY department ASC, dept_rank ASC;`,
    answerExplanation:
      '`ROW_NUMBER() OVER (...)` assigns rank 1, 2, 3 inside each department while keeping every employee’s full row intact.',
    relatedCheatsheetIds: ['sql-cs-window'],
    validation: {
      sqlExpectedColumns: ['name', 'department', 'salary', 'dept_rank'],
      sqlExpectedRows: [
        ['Noah', 'Engineering', 110000, 1],
        ['Maya', 'Engineering', 95000, 2],
        ['Zoe', 'Engineering', 88000, 3],
        ['Omar', 'Sales', 74000, 1],
        ['Liam', 'Sales', 68000, 2],
        ['Ava', 'Support', 58000, 1],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-18',
    track: 'sql',
    order: 18,
    topic: 'Modifying Data (UPDATE)',
    title: 'Give Support Team a $5,000 Raise',
    difficulty: 'Core',
    description:
      'Run an `UPDATE` statement on `employees` to increase `salary` by `5000` where `department = \'Support\'`, then `SELECT name, salary FROM employees WHERE department = \'Support\';`.',
    shortExplanation:
      '`UPDATE table SET col = new_val WHERE condition;` modifies existing rows. Always include a `WHERE` clause so you never overwrite the whole table by accident.',
    contextNote: 'Ava in Support starts at `58000` → becomes `63000`.',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'Safe Targeted UPDATE with WHERE',
      caption: 'Only the Support row is updated; Engineering and Sales stay untouched.',
      data: {
        rule: "SET salary = salary + 5000 WHERE department = 'Support'",
        columns: ['name', 'department', 'salary'],
        rows: [
          { cells: ['Maya', 'Engineering', 95000], keep: false },
          { cells: ['Ava', 'Support', 63000], keep: true },
          { cells: ['Liam', 'Sales', 68000], keep: false },
        ],
      },
    },
    challengeStarter: `-- Update employees: add 5000 to salary where department = 'Support'
-- Then SELECT name, salary FROM employees WHERE department = 'Support';
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in `SET` and `WHERE` on the `UPDATE` statement.',
      starterCode: `UPDATE employees
BLANK salary = salary + 5000
BLANK department = 'Support';

SELECT name, salary
FROM employees
WHERE department = 'Support';
`,
    },
    hints: [
      'Use `SET salary = salary + 5000` to raise the current salary.',
      'Add `WHERE department = \'Support\';` so only Support is updated.',
      'Follow with `SELECT name, salary FROM employees WHERE department = \'Support\';`.',
    ],
    answer: `UPDATE employees
SET salary = salary + 5000
WHERE department = 'Support';

SELECT name, salary
FROM employees
WHERE department = 'Support';`,
    answerExplanation:
      'SQL updates Ava’s salary from `58000` to `63000`, and the follow-up `SELECT` confirms the updated value.',
    relatedCheatsheetIds: ['sql-cs-dml'],
    validation: {
      sqlExpectedColumns: ['name', 'salary'],
      sqlExpectedRows: [['Ava', 63000]],
      sqlOrderMatters: false,
    },
  },

  // ================= INTERVIEW (6) =================
  {
    id: 'sql-19',
    track: 'sql',
    order: 19,
    topic: 'GROUP BY & HAVING (Duplicates)',
    title: 'Find Duplicate Account Emails',
    difficulty: 'Interview',
    description:
      'From `accounts`, return every `email` that appears **more than once**, ordered alphabetically (`email ASC`).',
    shortExplanation:
      'Finding duplicate rows (`GROUP BY col HAVING COUNT(*) > 1`) is one of the top 5 most-asked SQL interview questions across support, analytics, and backend screens.',
    contextNote: 'Table `accounts`: `maya@co.com` (2x) and `liam@co.com` (2x) are duplicated.',
    sqlSetup: DUP_EMAILS_SETUP,
    visual: {
      type: 'sql-group',
      title: 'Spotting Duplicate Emails',
      caption: '`HAVING COUNT(*) > 1` drops unique accounts and keeps only duplicates.',
      data: {
        minCount: 2,
        buckets: [
          { label: 'liam@co.com', items: ['#2', '#5'] },
          { label: 'maya@co.com', items: ['#1', '#3'] },
          { label: 'ava@co.com', items: ['#4'] },
        ],
      },
    },
    challengeStarter: `-- Return each duplicate email from accounts (appears more than once)
-- Order by email ASC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Group by `email` and filter with `HAVING COUNT(*) > 1`.',
      starterCode: `SELECT email
FROM accounts
GROUP BY BLANK
HAVING COUNT(*) > BLANK
ORDER BY email ASC;
`,
    },
    hints: [
      'Group rows by `email`.',
      'Use `HAVING COUNT(*) > 1` after `GROUP BY`.',
      'Sort with `ORDER BY email ASC;`.',
    ],
    answer: `SELECT email
FROM accounts
GROUP BY email
HAVING COUNT(*) > 1
ORDER BY email ASC;`,
    answerExplanation:
      'Grouping puts identical emails together and `HAVING COUNT(*) > 1` returns only `liam@co.com` and `maya@co.com`.',
    relatedCheatsheetIds: ['sql-cs-group'],
    validation: {
      sqlExpectedColumns: ['email'],
      sqlExpectedRows: [['liam@co.com'], ['maya@co.com']],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-20',
    track: 'sql',
    order: 20,
    topic: 'CTE + Window Function',
    title: 'Top 2 Earners per Department',
    difficulty: 'Interview',
    description:
      'Using a CTE and `ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC)`, return `department`, `name`, and `salary` for only the **top 2** earners in each department. Order by `department ASC, salary DESC`.',
    shortExplanation:
      'SQL cannot filter window functions directly in `WHERE`, so the standard interview pattern wraps `ROW_NUMBER()` inside a `WITH ranked AS (...)` CTE and filters `WHERE rnk <= 2` outside.',
    contextNote: 'Drops Zoe (#3 in Engineering) while keeping top 2 in Engineering, Sales, and Support.',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-group',
      title: 'Top-N per Group Pattern',
      caption: 'Rank per department inside a CTE, then keep `rnk <= 2`.',
      data: {
        buckets: [
          { label: 'Engineering (top 2)', items: ['#1 Noah', '#2 Maya'] },
          { label: 'Sales (top 2)', items: ['#1 Omar', '#2 Liam'] },
          { label: 'Support (top 2)', items: ['#1 Ava'] },
        ],
      },
    },
    challengeStarter: `-- Write a CTE that assigns ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
-- Select department, name, salary where rnk <= 2
-- Order by department ASC, salary DESC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the CTE ranking and outer `WHERE rnk <= 2` filter.',
      starterCode: `WITH ranked AS (
  SELECT department, name, salary,
    ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT department, name, salary
FROM BLANK
WHERE rnk <= BLANK
ORDER BY department ASC, salary DESC;
`,
    },
    hints: [
      'Select from your CTE name (`FROM ranked`).',
      'Keep only ranks 1 and 2 with `WHERE rnk <= 2`.',
      'Order by `department ASC, salary DESC`.',
    ],
    answer: `WITH ranked AS (
  SELECT department, name, salary,
    ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT department, name, salary
FROM ranked
WHERE rnk <= 2
ORDER BY department ASC, salary DESC;`,
    answerExplanation:
      'Combining a CTE with `ROW_NUMBER() OVER (PARTITION BY ...)` cleanly solves Top-N per Group in every modern SQL dialect.',
    relatedCheatsheetIds: ['sql-cs-cte', 'sql-cs-window'],
    validation: {
      sqlExpectedColumns: ['department', 'name', 'salary'],
      sqlExpectedRows: [
        ['Engineering', 'Noah', 110000],
        ['Engineering', 'Maya', 95000],
        ['Sales', 'Omar', 74000],
        ['Sales', 'Liam', 68000],
        ['Support', 'Ava', 58000],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-21',
    track: 'sql',
    order: 21,
    topic: 'LEFT JOIN + COALESCE',
    title: 'Total Spend Including $0 Customers',
    difficulty: 'Interview',
    description:
      'Return every customer’s `name` and `COALESCE(SUM(orders.total), 0) AS total_spent` — including Noah who has `0` orders! Order by `total_spent DESC, customers.name ASC`.',
    shortExplanation:
      'An `INNER JOIN` would silently hide Noah, and a `LEFT JOIN` alone would show `NULL` for his sum. Pairing `LEFT JOIN` + `COALESCE(SUM(...), 0)` is the gold-standard reporting pattern.',
    contextNote: 'Maya (660), Ava (120), Liam (85), Noah (0).',
    sqlSetup: LEFT_JOIN_SETUP,
    visual: {
      type: 'sql-join',
      title: 'Keeping Zero-Activity Rows as 0',
      caption: '`LEFT JOIN` keeps Noah and `COALESCE(..., 0)` turns his `NULL` sum into `0`.',
      data: {
        leftTitle: 'customers',
        rightTitle: 'total_spent',
        leftRows: [
          { id: 1, fk: 1, extra: 'Maya' },
          { id: 4, fk: 4, extra: 'Noah' },
        ],
        rightRows: [
          { id: 1, name: '$660', extra: '2 orders' },
          { id: 4, name: '$0', extra: 'COALESCE(NULL, 0)' },
        ],
      },
    },
    challengeStarter: `-- Select customers.name and COALESCE(SUM(orders.total), 0) AS total_spent
-- LEFT JOIN orders so customers with 0 orders still appear
-- Group by customers.name and order by total_spent DESC, customers.name ASC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `LEFT JOIN` and `COALESCE(SUM(orders.total), 0)`.',
      starterCode: `SELECT customers.name, BLANK(SUM(orders.total), 0) AS total_spent
FROM customers
BLANK JOIN orders ON customers.id = orders.customer_id
GROUP BY customers.name
ORDER BY total_spent DESC, customers.name ASC;
`,
    },
    hints: [
      'Start `FROM customers LEFT JOIN orders ON customers.id = orders.customer_id`.',
      'Wrap `SUM(orders.total)` inside `COALESCE(..., 0)`.',
      'Group by `customers.name` and sort `ORDER BY total_spent DESC, customers.name ASC;`.',
    ],
    answer: `SELECT customers.name, COALESCE(SUM(orders.total), 0) AS total_spent
FROM customers
LEFT JOIN orders ON customers.id = orders.customer_id
GROUP BY customers.name
ORDER BY total_spent DESC, customers.name ASC;`,
    answerExplanation:
      '`LEFT JOIN` preserves Noah, and `COALESCE(SUM(orders.total), 0)` cleanly replaces `NULL` with `0`.',
    relatedCheatsheetIds: ['sql-cs-join', 'sql-cs-group'],
    validation: {
      sqlExpectedColumns: ['name', 'total_spent'],
      sqlExpectedRows: [
        ['Maya', 660],
        ['Ava', 120],
        ['Liam', 85],
        ['Noah', 0],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-22',
    track: 'sql',
    order: 22,
    topic: 'Subqueries + HAVING',
    title: 'Departments Above Company Average',
    difficulty: 'Interview',
    description:
      'From `employees`, return each `department` whose average salary (`AVG(salary)`) is strictly higher than the overall company average salary.',
    shortExplanation:
      'Putting a scalar subquery `(SELECT AVG(salary) FROM employees)` inside `HAVING` compares every group’s average against the whole table dynamically.',
    contextNote: 'Company avg is ~82,167; only Engineering (avg ~97,667) beats it.',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-group',
      title: 'Comparing Group Avg vs Overall Avg',
      caption: 'Only Engineering (`$97.7k`) exceeds the company-wide average (`$82.2k`).',
      data: {
        buckets: [
          { label: 'Engineering', items: ['avg $97,667 ✓'] },
          { label: 'Sales', items: ['avg $71,000'] },
          { label: 'Support', items: ['avg $58,000'] },
        ],
      },
    },
    challengeStarter: `-- Select department from employees
-- Group by department
-- Keep only groups where AVG(salary) > (SELECT AVG(salary) FROM employees)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Compare `AVG(salary)` against the overall average subquery in `HAVING`.',
      starterCode: `SELECT department
FROM employees
GROUP BY department
BLANK AVG(salary) > (SELECT BLANK(salary) FROM employees);
`,
    },
    hints: [
      'Filter aggregated values using `HAVING`, not `WHERE`.',
      'Inner subquery: `(SELECT AVG(salary) FROM employees)`.',
      'Only `Engineering` passes.',
    ],
    answer: `SELECT department
FROM employees
GROUP BY department
HAVING AVG(salary) > (SELECT AVG(salary) FROM employees);`,
    answerExplanation:
      'SQL computes the overall company average first, then keeps only departments whose group average is higher.',
    relatedCheatsheetIds: ['sql-cs-group'],
    validation: {
      sqlExpectedColumns: ['department'],
      sqlExpectedRows: [['Engineering']],
      sqlOrderMatters: false,
    },
  },
  {
    id: 'sql-23',
    track: 'sql',
    order: 23,
    topic: 'Window Functions (Running Total)',
    title: 'Running Total of Orders',
    difficulty: 'Interview',
    description:
      'From `orders`, select `id`, `total`, and a cumulative `SUM(total) OVER (ORDER BY id ASC) AS running_total`, ordered by `id ASC`.',
    shortExplanation:
      'Adding `ORDER BY` inside `SUM(total) OVER (ORDER BY id ASC)` turns a normal sum into a running cumulative total row by row.',
    contextNote: 'Totals: 250 → 335 → 745 → 865.',
    sqlSetup: ORDERS_SETUP,
    visual: {
      type: 'sql-filter',
      title: 'Cumulative Running Total',
      caption: 'Each row adds its `total` onto all earlier rows.',
      data: {
        rule: 'SUM(total) OVER (ORDER BY id ASC)',
        columns: ['id', 'total', 'running_total'],
        rows: [
          { cells: [101, 250, 250], keep: true },
          { cells: [102, 85, 335], keep: true },
          { cells: [103, 410, 745], keep: true },
          { cells: [104, 120, 865], keep: true },
        ],
      },
    },
    challengeStarter: `-- Select id, total, and SUM(total) OVER (ORDER BY id ASC) AS running_total from orders
-- Order by id ASC
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the `SUM(total) OVER (ORDER BY id ASC)` window function.',
      starterCode: `SELECT id, total,
  BLANK(total) OVER (ORDER BY id ASC) AS running_total
FROM orders
ORDER BY id ASC;
`,
    },
    hints: [
      'Use `SUM(total) OVER (ORDER BY id ASC)`.',
      'Alias the column `AS running_total`.',
      'Cumulative totals are 250, 335, 745, 865.',
    ],
    answer: `SELECT id, total,
  SUM(total) OVER (ORDER BY id ASC) AS running_total
FROM orders
ORDER BY id ASC;`,
    answerExplanation:
      'Window `SUM(...) OVER (ORDER BY id ASC)` keeps every order row while accumulating the total at each step.',
    relatedCheatsheetIds: ['sql-cs-window'],
    validation: {
      sqlExpectedColumns: ['id', 'total', 'running_total'],
      sqlExpectedRows: [
        [101, 250, 250],
        [102, 85, 335],
        [103, 410, 745],
        [104, 120, 865],
      ],
      sqlOrderMatters: true,
    },
  },
  {
    id: 'sql-24',
    track: 'sql',
    order: 24,
    topic: 'Subqueries & OFFSET',
    title: 'Second Highest Salary',
    difficulty: 'Interview',
    description:
      'An iconic SQL interview question: from `employees`, return a single column `salary` containing the **second highest distinct salary** (`95000`).',
    shortExplanation:
      'Using `SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1` skips the #1 salary (`110000`) and grabs #2 (`95000`) cleanly (or use `WHERE salary < (SELECT MAX(salary) ...)`).',
    contextNote: 'Salaries: 110000 (#1), 95000 (#2), 88000 (#3)...',
    sqlSetup: EMPLOYEES_SETUP,
    visual: {
      type: 'sql-sort',
      title: 'Skipping #1 with LIMIT 1 OFFSET 1',
      caption: 'Sort descending, skip the top 1 (`OFFSET 1`), and take 1 (`LIMIT 1`).',
      data: {
        rows: [
          { name: 'Noah (#1 skipped)', price: 110000 },
          { name: 'Maya (#2 picked!)', price: 95000 },
          { name: 'Zoe (#3)', price: 88000 },
        ],
        limit: 2,
      },
    },
    challengeStarter: `-- Return the 2nd highest distinct salary from employees
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `DISTINCT`, `ORDER BY salary DESC`, `LIMIT 1`, and `OFFSET 1`.',
      starterCode: `SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET BLANK;
`,
    },
    hints: [
      '`OFFSET 1` skips the very first (highest) row.',
      'Combining `DISTINCT` prevents ties at #1 from returning the same salary twice.',
      'Returns `95000`.',
    ],
    answer: `SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;`,
    answerExplanation:
      '`ORDER BY salary DESC` puts `110000` first and `95000` second; `OFFSET 1` skips #1 and `LIMIT 1` returns `95000`.',
    relatedCheatsheetIds: ['sql-cs-order'],
    validation: {
      sqlExpectedColumns: ['salary'],
      sqlExpectedRows: [[95000]],
      sqlOrderMatters: false,
    },
  },
];
