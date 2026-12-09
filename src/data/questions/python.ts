import type { Question } from '../../types';

export const PYTHON_QUESTIONS: Question[] = [
  // ================= BEGINNER (4) =================
  {
    id: 'py-1',
    track: 'python',
    order: 1,
    topic: 'Variables & Text',
    title: 'Build a User Badge',
    difficulty: 'Beginner',
    description:
      'Store a user name (`"Maya"`) in a variable called `name`, store their role (`"Analyst"`) in `role`, and print: `Maya - Analyst`.',
    shortExplanation:
      'A variable is a labeled box that holds a value. An f-string (`f"{name}"`) lets you drop variables cleanly into text.',
    visual: {
      type: 'variable-boxes',
      title: 'How Variables Plug Into Text',
      caption: 'Click any value below to watch the labeled boxes update the final output.',
      data: {
        boxes: [
          { name: 'name', value: '"Maya"', type: 'str' },
          { name: 'role', value: '"Analyst"', type: 'str' },
        ],
        template: 'f"{name} - {role}"',
        result: 'Maya - Analyst',
      },
    },
    challengeStarter: `# Create a variable named name set to "Maya"
# Create a variable named role set to "Analyst"
# Print the text: Maya - Analyst
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the blanks (`___`) to create both variables and print the badge.',
      starterCode: `name = ___
role = "Analyst"
print(f"{___} - {role}")
`,
    },
    hints: [
      'Text values in Python need quotes around them, like `"Maya"`.',
      'Use `name = "Maya"` and `role = "Analyst"` on separate lines.',
      'Print using an f-string: `print(f"{name} - {role}")`.',
    ],
    answer: `name = "Maya"
role = "Analyst"
print(f"{name} - {role}")`,
    answerExplanation:
      'Python stores `"Maya"` inside `name` and `"Analyst"` inside `role`. Putting `f` before the quote tells Python to swap `{name}` and `{role}` with their stored values.',
    relatedCheatsheetIds: ['py-cs-vars', 'py-cs-fstring'],
    validation: {
      pythonAssertions: [
        { label: 'Variable `name` equals "Maya"', code: 'name == "Maya"' },
        { label: 'Variable `role` equals "Analyst"', code: 'role == "Analyst"' },
      ],
      expectedStdoutExact: 'Maya - Analyst',
    },
  },
  {
    id: 'py-8',
    track: 'python',
    order: 2,
    topic: 'Numbers & Math',
    title: 'Calculate Order Total',
    difficulty: 'Beginner',
    description:
      'Set `price = 25` and `qty = 4`. Multiply them into a variable called `total`, add `10` for shipping, and print `total`.',
    shortExplanation:
      'Python does math directly with `+`, `-`, `*`, and `/`. You can save math results right into a new variable.',
    visual: {
      type: 'variable-boxes',
      title: 'Math Expressions in Variables',
      caption: 'Values stored in `price` and `qty` combine into `total`.',
      data: {
        boxes: [
          { name: 'price', value: '25', type: 'int' },
          { name: 'qty', value: '4', type: 'int' },
        ],
        template: 'total = price * qty + 10',
        result: '110',
      },
    },
    challengeStarter: `# Set price to 25 and qty to 4
# Calculate total = price * qty + 10
# Print total
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the multiplication and shipping cost to compute `total`.',
      starterCode: `price = 25
qty = 4
total = price ___ qty + ___
print(total)
`,
    },
    hints: [
      'Use `*` to multiply two numbers in Python.',
      'Add `10` for shipping after `price * qty`.',
      'Write `total = price * qty + 10` then `print(total)`.',
    ],
    answer: `price = 25
qty = 4
total = price * qty + 10
print(total)`,
    answerExplanation:
      'Python multiplies `25 * 4` first (`100`), adds `10`, stores `110` in `total`, and prints `110`.',
    relatedCheatsheetIds: ['py-cs-vars'],
    validation: {
      pythonAssertions: [
        { label: '`total` equals 110', code: 'total == 110' },
      ],
      expectedStdoutExact: '110',
    },
  },
  {
    id: 'py-7',
    track: 'python',
    order: 3,
    topic: 'String Methods',
    title: 'Clean Up Messy Email',
    difficulty: 'Beginner',
    description:
      'Given `raw = "  Alex@Mail.com  "`, remove the extra spaces and convert it to all lowercase. Store it in `clean` and print `clean`.',
    shortExplanation:
      'Strings come with handy built-in tools: `.strip()` trims spaces from both ends, and `.lower()` turns all letters lowercase.',
    visual: {
      type: 'variable-boxes',
      title: 'Chaining String Methods',
      caption: '`.strip()` removes outer spaces, then `.lower()` fixes capital letters.',
      data: {
        boxes: [
          { name: 'raw', value: '"  Alex@Mail.com  "', type: 'str' },
          { name: 'clean', value: '"alex@mail.com"', type: 'str' },
        ],
        template: 'raw.strip().lower()',
        result: 'alex@mail.com',
      },
    },
    challengeStarter: `# Start with raw = "  Alex@Mail.com  "
# Trim outer spaces and convert to lowercase into a variable named clean
# Print clean
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This code forgets to save the cleaned result and uses `.upper()` instead of `.lower()`. Fix it.',
      starterCode: `raw = "  Alex@Mail.com  "
clean = raw.strip().upper()
print(clean)
`,
    },
    hints: [
      '`.strip()` removes spaces at the start and end.',
      'Replace `.upper()` with `.lower()` to make every letter lowercase.',
      'Write `clean = raw.strip().lower()`.',
    ],
    answer: `raw = "  Alex@Mail.com  "
clean = raw.strip().lower()
print(clean)`,
    answerExplanation:
      'Chaining `.strip().lower()` cleans the text in one readable line, producing `"alex@mail.com"`.',
    relatedCheatsheetIds: ['py-cs-vars', 'py-cs-fstring'],
    validation: {
      pythonAssertions: [
        { label: '`clean` equals "alex@mail.com"', code: 'clean == "alex@mail.com"' },
      ],
      expectedStdoutExact: 'alex@mail.com',
    },
  },
  {
    id: 'py-2',
    track: 'python',
    order: 4,
    topic: 'Conditionals (if / else)',
    title: 'Ticket Price Checker',
    difficulty: 'Beginner',
    description:
      'Given `age = 15`, set `price` to `10` if `age` is under `18`, otherwise set `price` to `20`. Print `price`.',
    shortExplanation:
      'An `if` statement runs code only when a condition is True. Python uses 4 spaces of indentation to know which lines belong inside each branch.',
    visual: {
      type: 'flow-branch',
      title: 'Decision Branch Explorer',
      caption: 'Drag the age slider to see which branch Python takes.',
      data: {
        variable: 'age',
        min: 5,
        max: 35,
        initial: 15,
        threshold: 18,
        conditionLabel: 'age < 18',
        trueBranch: 'price = 10',
        falseBranch: 'price = 20',
      },
    },
    challengeStarter: `# Set age to 15
# If age is less than 18, set price to 10
# Otherwise, set price to 20
# Print price
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the two bugs in this conditional (check the comparison operator and colon).',
      starterCode: `age = 15
if age > 18
    price = 10
else:
    price = 20
print(price)
`,
    },
    hints: [
      'Check whether `>` means "less than" or "greater than".',
      'Every `if` and `else` line must end with a colon `:`.',
      'Write `if age < 18:` so ages under 18 get price `10`.',
    ],
    answer: `age = 15
if age < 18:
    price = 10
else:
    price = 20
print(price)`,
    answerExplanation:
      'Because `15 < 18` is True, Python runs the indented `if` block, skips `else`, and prints `10`.',
    relatedCheatsheetIds: ['py-cs-if'],
    validation: {
      pythonAssertions: [
        { label: 'Variable `age` is 15', code: 'age == 15' },
        { label: 'Variable `price` is 10', code: 'price == 10' },
      ],
      expectedStdoutExact: '10',
    },
  },
  {
    id: 'py-13',
    track: 'python',
    order: 5,
    topic: 'Split & Join',
    title: 'Split CSV Line Into a List',
    difficulty: 'Beginner',
    description:
      'Split `line = "apple,banana,mango"` by commas into a list named `fruits`, then print `len(fruits)`.',
    shortExplanation:
      '`.split(",")` cuts a text string at every comma and turns it into a Python list you can loop over or count.',
    visual: {
      type: 'list-indices',
      title: 'Splitting Text Into List Items',
      caption: '`"apple,banana,mango".split(",")` creates 3 indexed items.',
      data: {
        items: ['apple', 'banana', 'mango'],
        defaultStart: 0,
        defaultEnd: 3,
      },
    },
    challengeStarter: `# Create line = "apple,banana,mango"
# Split line by "," into a list called fruits
# Print the length of fruits using len()
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the delimiter inside `.split()` and pass `fruits` to `len()`.',
      starterCode: `line = "apple,banana,mango"
fruits = line.split("___")
print(len(___))
`,
    },
    hints: [
      'Pass `","` inside `.split(",")` to break the string at commas.',
      'Use `len(fruits)` to count how many items are in the list.',
      'Write `fruits = line.split(",")` then `print(len(fruits))`.',
    ],
    answer: `line = "apple,banana,mango"
fruits = line.split(",")
print(len(fruits))`,
    answerExplanation:
      '`.split(",")` turns the string into `["apple", "banana", "mango"]`, so `len(fruits)` prints `3`.',
    relatedCheatsheetIds: ['py-cs-list'],
    validation: {
      pythonAssertions: [
        { label: '`fruits` is ["apple", "banana", "mango"]', code: 'fruits == ["apple", "banana", "mango"]' },
      ],
      expectedStdoutExact: '3',
    },
  },
  {
    id: 'py-14',
    track: 'python',
    order: 6,
    topic: 'Membership (in)',
    title: 'Check If a User Is Allowed',
    difficulty: 'Beginner',
    description:
      'Given `admins = ["maya", "noah"]` and `user = "maya"`, check if `user` is in `admins`. Store the result (`True` or `False`) in `allowed` and print `allowed`.',
    shortExplanation:
      'The `in` keyword checks whether an item exists inside a list or string, returning `True` or `False` cleanly.',
    visual: {
      type: 'variable-boxes',
      title: 'Checking Membership with `in`',
      caption: '`user in admins` scans the list and returns a boolean.',
      data: {
        boxes: [
          { name: 'user', value: '"maya"', type: 'str' },
          { name: 'admins', value: '["maya", "noah"]', type: 'list' },
        ],
        template: 'allowed = user in admins',
        result: 'True',
      },
    },
    challengeStarter: `# Create admins = ["maya", "noah"] and user = "maya"
# Set allowed to True if user is in admins (using the in keyword)
# Print allowed
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use the `in` operator to check whether `user` is inside `admins`.',
      starterCode: `admins = ["maya", "noah"]
user = "maya"
allowed = user ___ admins
print(allowed)
`,
    },
    hints: [
      'Python reads like English: `user in admins`.',
      'Assign `allowed = user in admins`.',
      'Print `allowed` — it outputs `True`.',
    ],
    answer: `admins = ["maya", "noah"]
user = "maya"
allowed = user in admins
print(allowed)`,
    answerExplanation:
      '`user in admins` returns `True` because `"maya"` is in the list.',
    relatedCheatsheetIds: ['py-cs-if', 'py-cs-list'],
    validation: {
      pythonAssertions: [{ label: '`allowed` is True', code: 'allowed is True' }],
      expectedStdoutExact: 'True',
    },
  },

  // ================= EASY (6) =================
  {
    id: 'py-3',
    track: 'python',
    order: 7,
    topic: 'Loops',
    title: 'Count Passing Scores',
    difficulty: 'Easy',
    description:
      'Loop through `scores = [55, 82, 71, 48, 90]`. Count how many scores are `70` or higher, store the count in `passed`, and print `passed`.',
    shortExplanation:
      'A `for` loop walks through a list one item at a time. Combining a counter variable (`passed = 0`) with an `if` lets you tally matches.',
    visual: {
      type: 'loop-stepper',
      title: 'Step Through a Loop',
      caption: 'Press Play or Step to watch the loop check each score one by one.',
      data: {
        items: [55, 82, 71, 48, 90],
        threshold: 70,
        varName: 'score',
        counterName: 'passed',
      },
    },
    challengeStarter: `# Create scores = [55, 82, 71, 48, 90]
# Create a counter variable named passed starting at 0
# Loop through scores and add 1 to passed whenever a score is >= 70
# Print passed
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the loop condition and counter update.',
      starterCode: `scores = [55, 82, 71, 48, 90]
passed = 0
for score in ___:
    if score ___ 70:
        passed += 1
print(passed)
`,
    },
    hints: [
      'Start the loop with `for score in scores:`.',
      '"70 or higher" uses the `>=` operator.',
      'Inside the `if`, increase the counter with `passed += 1`.',
    ],
    answer: `scores = [55, 82, 71, 48, 90]
passed = 0
for score in scores:
    if score >= 70:
        passed += 1
print(passed)`,
    answerExplanation:
      'The loop visits 55 (skip), 82 (+1), 71 (+1), 48 (skip), and 90 (+1), leaving `passed` equal to `3`.',
    relatedCheatsheetIds: ['py-cs-loop', 'py-cs-if'],
    validation: {
      pythonAssertions: [{ label: '`passed` equals 3', code: 'passed == 3' }],
      expectedStdoutExact: '3',
    },
  },
  {
    id: 'py-4',
    track: 'python',
    order: 8,
    topic: 'Lists & Slicing',
    title: 'Grab the First 3 Tasks',
    difficulty: 'Easy',
    description:
      'Given `tasks = ["setup", "code", "test", "deploy", "monitor"]`, slice the first 3 items into `today_tasks` and print `today_tasks`.',
    shortExplanation:
      'Python list indexes start at `0`. A slice like `items[0:3]` grabs indexes 0, 1, and 2 — it stops right before the end index.',
    visual: {
      type: 'list-indices',
      title: 'List Index & Slice Window',
      caption: 'Adjust the start and stop index to see which items fall inside the slice.',
      data: {
        items: ['setup', 'code', 'test', 'deploy', 'monitor'],
        defaultStart: 0,
        defaultEnd: 3,
      },
    },
    challengeStarter: `# Create tasks = ["setup", "code", "test", "deploy", "monitor"]
# Slice the first 3 items into a variable called today_tasks
# Print today_tasks
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the slice range so it grabs the first 3 items (not 2).',
      starterCode: `tasks = ["setup", "code", "test", "deploy", "monitor"]
today_tasks = tasks[0:2]
print(today_tasks)
`,
    },
    hints: [
      'Remember that the stop number in `tasks[start:stop]` is NOT included.',
      'To include index 0, 1, and 2, the stop number should be `3`.',
      'Use `today_tasks = tasks[0:3]` (or `tasks[:3]`).',
    ],
    answer: `tasks = ["setup", "code", "test", "deploy", "monitor"]
today_tasks = tasks[:3]
print(today_tasks)`,
    answerExplanation:
      '`tasks[:3]` starts at index 0 and stops before index 3, returning `["setup", "code", "test"]`.',
    relatedCheatsheetIds: ['py-cs-list'],
    validation: {
      pythonAssertions: [
        {
          label: '`today_tasks` has the first 3 items',
          code: 'today_tasks == ["setup", "code", "test"]',
        },
      ],
      expectedStdoutIncludes: ["'setup'", "'code'", "'test'"],
    },
  },
  {
    id: 'py-9',
    track: 'python',
    order: 9,
    topic: 'List Methods',
    title: 'Add and Sort Tags',
    difficulty: 'Easy',
    description:
      'Start with `tags = ["sql", "linux"]`. Add `"python"` to the list using `.append()`, sort `tags` alphabetically using `.sort()`, and print `tags`.',
    shortExplanation:
      'Lists are changeable (mutable). `.append(item)` adds one item to the end, and `.sort()` arranges items in place from A to Z.',
    visual: {
      type: 'list-indices',
      title: 'Sorted List Indexes',
      caption: 'After appending and sorting, `"linux"` sits at index 0 and `"sql"` at index 2.',
      data: {
        items: ['linux', 'python', 'sql'],
        defaultStart: 0,
        defaultEnd: 3,
      },
    },
    challengeStarter: `# Create tags = ["sql", "linux"]
# Append "python" to tags
# Sort tags alphabetically
# Print tags
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the two list methods to add `"python"` and sort the list.',
      starterCode: `tags = ["sql", "linux"]
tags.___("python")
tags.___()
print(tags)
`,
    },
    hints: [
      'Use `.append("python")` to add an item to the end of a list.',
      'Use `.sort()` with empty parentheses to sort alphabetically.',
      'Do not write `tags = tags.sort()` — `.sort()` updates the list in place.',
    ],
    answer: `tags = ["sql", "linux"]
tags.append("python")
tags.sort()
print(tags)`,
    answerExplanation:
      '`.append()` adds `"python"`, and `.sort()` rearranges the list in place into `["linux", "python", "sql"]`.',
    relatedCheatsheetIds: ['py-cs-list'],
    validation: {
      pythonAssertions: [
        { label: '`tags` equals ["linux", "python", "sql"]', code: 'tags == ["linux", "python", "sql"]' },
      ],
      expectedStdoutIncludes: ["'linux'", "'python'", "'sql'"],
    },
  },
  {
    id: 'py-10',
    track: 'python',
    order: 10,
    topic: 'Built-in Functions',
    title: 'Find Average Score',
    difficulty: 'Easy',
    description:
      'Given `nums = [80, 90, 100, 70]`, calculate the average using `sum()` and `len()`, store it in `avg`, and print `avg`.',
    shortExplanation:
      'Python includes built-in helpers like `sum(list)` to add all numbers and `len(list)` to count how many items are inside.',
    visual: {
      type: 'function-machine',
      title: 'Using Built-in Helpers',
      caption: 'Dividing the sum (`340`) by the count (`4`) gives the average (`85.0`).',
      data: {
        fnName: 'sum / len',
        defaultPrice: 340,
        defaultPercent: 75,
      },
    },
    challengeStarter: `# Create nums = [80, 90, 100, 70]
# Compute avg using sum(nums) / len(nums)
# Print avg
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This code divides by a hardcoded wrong number. Use `len(nums)` instead.',
      starterCode: `nums = [80, 90, 100, 70]
avg = sum(nums) / 5
print(avg)
`,
    },
    hints: [
      '`sum(nums)` adds up `80 + 90 + 100 + 70 = 340`.',
      'Use `len(nums)` so your code still works even if the list grows.',
      'Write `avg = sum(nums) / len(nums)`.',
    ],
    answer: `nums = [80, 90, 100, 70]
avg = sum(nums) / len(nums)
print(avg)`,
    answerExplanation:
      '`sum(nums)` returns `340` and `len(nums)` returns `4`, giving `85.0`.',
    relatedCheatsheetIds: ['py-cs-list'],
    validation: {
      pythonAssertions: [{ label: '`avg` equals 85.0', code: 'avg == 85.0' }],
      expectedStdoutIncludes: ['85'],
    },
  },
  {
    id: 'py-15',
    track: 'python',
    order: 11,
    topic: 'Sets (Unique Items)',
    title: 'Remove Duplicate Emails',
    difficulty: 'Easy',
    description:
      'Given `emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com"]`, convert it into a `set` named `unique_emails`, then print how many unique emails exist.',
    shortExplanation:
      'A `set` automatically drops duplicate values. Wrapping any list in `set(my_list)` gives you only the unique items.',
    visual: {
      type: 'list-indices',
      title: 'Dropping Duplicates with set()',
      caption: '4 emails with one repeat shrink down to 3 unique addresses.',
      data: {
        items: ['a@x.com', 'b@x.com', 'c@x.com'],
        defaultStart: 0,
        defaultEnd: 3,
      },
    },
    challengeStarter: `# Create emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com"]
# Convert emails into a set named unique_emails
# Print the count of unique_emails
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `set()` to remove duplicate emails and `len()` to print the count.',
      starterCode: `emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com"]
unique_emails = ___(emails)
print(len(unique_emails))
`,
    },
    hints: [
      'Call `set(emails)` to deduplicate the list.',
      'Use `len(unique_emails)` to count how many unique items remain.',
      'Write `unique_emails = set(emails)` then `print(len(unique_emails))`.',
    ],
    answer: `emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com"]
unique_emails = set(emails)
print(len(unique_emails))`,
    answerExplanation:
      '`set(emails)` removes the duplicate `"a@x.com"`, leaving 3 unique addresses.',
    relatedCheatsheetIds: ['py-cs-list'],
    validation: {
      pythonAssertions: [
        { label: '`unique_emails` is a set with 3 items', code: 'isinstance(unique_emails, set) and len(unique_emails) == 3' },
      ],
      expectedStdoutExact: '3',
    },
  },
  {
    id: 'py-16',
    track: 'python',
    order: 12,
    topic: 'enumerate()',
    title: 'Number a Checklist',
    difficulty: 'Easy',
    description:
      'Loop over `steps = ["plan", "build", "ship"]` using `enumerate(steps, start=1)` and print each line as `1. plan`, `2. build`, `3. ship`.',
    shortExplanation:
      '`enumerate(items, start=1)` gives you both the counter number AND the item at the same time — much cleaner than tracking `i = 1` by hand.',
    visual: {
      type: 'loop-stepper',
      title: 'Looping with Counter + Value',
      caption: 'Press Step to watch each item get paired with a step number.',
      data: {
        items: [1, 2, 3],
        threshold: 1,
        varName: 'num',
        counterName: 'printed',
      },
    },
    challengeStarter: `# Create steps = ["plan", "build", "ship"]
# Loop with enumerate(steps, start=1)
# Print each line as: 1. plan, 2. build, 3. ship
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This starts numbering at `0` instead of `1`. Add `start=1` to `enumerate()`.',
      starterCode: `steps = ["plan", "build", "ship"]
for num, step in enumerate(steps):
    print(f"{num}. {step}")
`,
    },
    hints: [
      'By default, `enumerate()` starts counting at `0`.',
      'Pass `start=1`: `enumerate(steps, start=1)`.',
      'Keep `print(f"{num}. {step}")` inside the loop.',
    ],
    answer: `steps = ["plan", "build", "ship"]
for num, step in enumerate(steps, start=1):
    print(f"{num}. {step}")`,
    answerExplanation:
      '`enumerate(steps, start=1)` yields `(1, "plan")`, `(2, "build")`, `(3, "ship")` cleanly.',
    relatedCheatsheetIds: ['py-cs-loop', 'py-cs-fstring'],
    validation: {
      expectedStdoutExact: '1. plan\n2. build\n3. ship',
    },
  },
  {
    id: 'py-19',
    track: 'python',
    order: 13,
    topic: 'while Loops',
    title: 'Countdown with a while Loop',
    difficulty: 'Easy',
    description:
      'Start with `n = 3`. Use a `while n > 0:` loop to print `n` and decrease `n` by `1` each turn so it prints `3`, `2`, `1`.',
    shortExplanation:
      'A `while` loop keeps running as long as its condition stays True. Always update the counter inside the loop so it eventually stops.',
    visual: {
      type: 'loop-stepper',
      title: 'Step Through a while Countdown',
      caption: 'Watch `n` drop from 3 → 2 → 1 and stop when `n > 0` becomes False.',
      data: {
        items: [3, 2, 1],
        threshold: 1,
        varName: 'n',
        counterName: 'printed',
      },
    },
    challengeStarter: `# Start with n = 3
# While n > 0, print n and subtract 1 from n
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the loop condition and decrease `n` by `1` each iteration.',
      starterCode: `n = 3
while n ___ 0:
    print(n)
    n -= ___
`,
    },
    hints: [
      'Keep looping while `n` is greater than `0`: `while n > 0:`.',
      'Subtract 1 each round with `n -= 1`.',
      'Make sure both `print(n)` and `n -= 1` are indented inside the loop.',
    ],
    answer: `n = 3
while n > 0:
    print(n)
    n -= 1`,
    answerExplanation:
      'The loop prints `3`, `2`, and `1`, then `n` hits `0`, making `n > 0` False so the loop ends cleanly.',
    relatedCheatsheetIds: ['py-cs-loop'],
    validation: {
      pythonAssertions: [{ label: '`n` finishes at 0', code: 'n == 0' }],
      expectedStdoutExact: '3\n2\n1',
    },
  },
  {
    id: 'py-20',
    track: 'python',
    order: 14,
    topic: 'Tuples & Unpacking',
    title: 'Unpack Server Host & Port',
    difficulty: 'Easy',
    description:
      'Given the tuple `endpoint = ("web-01", 443)`, unpack it into two variables `host` and `port` in one line, then print `web-01:443`.',
    shortExplanation:
      'A tuple `(a, b)` is a fixed, unchangeable pair or group. Unpacking (`host, port = endpoint`) assigns each item to its own variable cleanly.',
    visual: {
      type: 'variable-boxes',
      title: 'Tuple Unpacking Into Variables',
      caption: 'Each slot of `("web-01", 443)` flows directly into `host` and `port`.',
      data: {
        boxes: [
          { name: 'host', value: '"web-01"', type: 'str' },
          { name: 'port', value: '443', type: 'int' },
        ],
        template: 'host, port = ("web-01", 443)',
        result: 'web-01:443',
      },
    },
    challengeStarter: `# Create endpoint = ("web-01", 443)
# Unpack endpoint into host and port
# Print: web-01:443
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Unpack both values from `endpoint` into `host` and `port`.',
      starterCode: `endpoint = ("web-01", 443)
___, ___ = endpoint
print(f"{host}:{port}")
`,
    },
    hints: [
      'Put two variable names separated by a comma on the left of `=`.',
      'Write `host, port = endpoint`.',
      'Print using `print(f"{host}:{port}")`.',
    ],
    answer: `endpoint = ("web-01", 443)
host, port = endpoint
print(f"{host}:{port}")`,
    answerExplanation:
      'Tuple unpacking assigns `"web-01"` to `host` and `443` to `port` in one readable line.',
    relatedCheatsheetIds: ['py-cs-vars', 'py-cs-fstring'],
    validation: {
      pythonAssertions: [
        { label: '`host` equals "web-01"', code: 'host == "web-01"' },
        { label: '`port` equals 443', code: 'port == 443' },
      ],
      expectedStdoutExact: 'web-01:443',
    },
  },

  // ================= CORE (10) =================
  {
    id: 'py-5',
    track: 'python',
    order: 15,
    topic: 'Dictionaries',
    title: 'Look Up Item Stock',
    difficulty: 'Core',
    description:
      'Create a dictionary `stock = {"apple": 12, "banana": 5, "mango": 0}`. Update `"banana"` to `8`, then print the stock of `"banana"`.',
    shortExplanation:
      'A dictionary pairs a label (key) with a value. You read or update a value using square brackets like `stock["banana"]`.',
    visual: {
      type: 'dict-lookup',
      title: 'Key-to-Value Lookup',
      caption: 'Click a key on the left to trace how Python jumps directly to its value.',
      data: {
        name: 'stock',
        entries: [
          { key: 'apple', value: '12' },
          { key: 'banana', value: '8' },
          { key: 'mango', value: '0' },
        ],
      },
    },
    challengeStarter: `# Create a dictionary stock with apple: 12, banana: 5, mango: 0
# Update the value for "banana" to 8
# Print the updated value of "banana"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the missing key to update and print the banana count.',
      starterCode: `stock = {"apple": 12, "banana": 5, "mango": 0}
stock[___] = 8
print(stock[___])
`,
    },
    hints: [
      'Dictionary keys that are words must be in quotes, like `"banana"`.',
      'Update a value by assigning to it: `stock["banana"] = 8`.',
      'Read it back with `print(stock["banana"])`.',
    ],
    answer: `stock = {"apple": 12, "banana": 5, "mango": 0}
stock["banana"] = 8
print(stock["banana"])`,
    answerExplanation:
      'Assigning `stock["banana"] = 8` replaces `5` in place, so printing `stock["banana"]` outputs `8`.',
    relatedCheatsheetIds: ['py-cs-dict'],
    validation: {
      pythonAssertions: [
        { label: '`stock["banana"]` updated to 8', code: 'stock["banana"] == 8' },
        { label: '`stock["apple"]` still 12', code: 'stock["apple"] == 12' },
      ],
      expectedStdoutExact: '8',
    },
  },
  {
    id: 'py-6',
    track: 'python',
    order: 16,
    topic: 'Functions',
    title: 'Reusable Discount Calculator',
    difficulty: 'Core',
    description:
      'Write a function `apply_discount(price, percent)` that returns the final price after taking off `percent`%. Call it with `(100, 20)` and print the result.',
    shortExplanation:
      'Functions bundle reusable steps under one name. Use `return` to hand the calculated result back to whoever called the function.',
    visual: {
      type: 'function-machine',
      title: 'How a Function Processes Inputs',
      caption: 'Try different inputs to watch the function compute and return the result.',
      data: {
        fnName: 'apply_discount',
        formula: 'price - (price * percent / 100)',
        defaultPrice: 100,
        defaultPercent: 20,
      },
    },
    challengeStarter: `# Define a function apply_discount(price, percent)
# Return the price minus the discount amount
# Call apply_discount(100, 20) and print the result
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This function prints instead of returning the value, causing `None` to print. Fix it.',
      starterCode: `def apply_discount(price, percent):
    final_price = price - (price * percent / 100)
    print(final_price)

result = apply_discount(100, 20)
print(result)
`,
    },
    hints: [
      'A function without `return` always hands back `None`.',
      'Replace `print(final_price)` inside the function with `return final_price`.',
      'Verify that `apply_discount(100, 20)` returns `80.0` (or `80`).',
    ],
    answer: `def apply_discount(price, percent):
    final_price = price - (price * percent / 100)
    return final_price

result = apply_discount(100, 20)
print(result)`,
    answerExplanation:
      'Using `return` sends `80.0` back into `result`, making the function reusable anywhere in a program.',
    relatedCheatsheetIds: ['py-cs-func'],
    validation: {
      pythonAssertions: [
        { label: '`apply_discount(100, 20)` returns 80', code: 'apply_discount(100, 20) == 80' },
        { label: '`apply_discount(50, 10)` returns 45', code: 'apply_discount(50, 10) == 45' },
      ],
      expectedStdoutIncludes: ['80'],
    },
  },
  {
    id: 'py-11',
    track: 'python',
    order: 17,
    topic: 'List Comprehensions',
    title: 'Keep Even Numbers Only',
    difficulty: 'Core',
    description:
      'Given `nums = [1, 2, 3, 4, 5, 6]`, build a new list `evens` containing only the even numbers (`n % 2 == 0`), and print `evens`.',
    shortExplanation:
      'A list comprehension `[n for n in nums if n % 2 == 0]` builds a filtered list in one clean line. `%` gives the remainder after division.',
    visual: {
      type: 'loop-stepper',
      title: 'Filtering Items Into a New List',
      caption: 'Press Play to watch each number get checked one by one.',
      data: {
        items: [2, 3, 4, 5, 6],
        threshold: 4,
        varName: 'n',
        counterName: 'kept',
      },
    },
    challengeStarter: `# Create nums = [1, 2, 3, 4, 5, 6]
# Create a list called evens with only even numbers (n % 2 == 0)
# Print evens
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the comprehension condition to keep only even numbers.',
      starterCode: `nums = [1, 2, 3, 4, 5, 6]
evens = [n for n in nums if n % 2 == ___]
print(evens)
`,
    },
    hints: [
      'An even number leaves a remainder of `0` when divided by `2`.',
      'Check `n % 2 == 0`.',
      'Write `evens = [n for n in nums if n % 2 == 0]`.',
    ],
    answer: `nums = [1, 2, 3, 4, 5, 6]
evens = [n for n in nums if n % 2 == 0]
print(evens)`,
    answerExplanation:
      'The list comprehension checks every number in `nums` and keeps `[2, 4, 6]`.',
    relatedCheatsheetIds: ['py-cs-loop', 'py-cs-list'],
    validation: {
      pythonAssertions: [{ label: '`evens` equals [2, 4, 6]', code: 'evens == [2, 4, 6]' }],
      expectedStdoutExact: '[2, 4, 6]',
    },
  },
  {
    id: 'py-12',
    track: 'python',
    order: 18,
    topic: 'Loops + Dictionaries',
    title: 'Count Word Frequency',
    difficulty: 'Core',
    description:
      'Count how many times each word appears in `words = ["red", "blue", "red", "green", "red"]`. Store the counts in a dictionary `counts` and print `counts["red"]`.',
    shortExplanation:
      '`counts.get(word, 0)` safely returns `0` the first time you see a word, so `counts[word] = counts.get(word, 0) + 1` tallies anything cleanly.',
    visual: {
      type: 'dict-lookup',
      title: 'Word Tally Dictionary',
      caption: 'Click any word to inspect its final count.',
      data: {
        name: 'counts',
        entries: [
          { key: 'red', value: '3' },
          { key: 'blue', value: '1' },
          { key: 'green', value: '1' },
        ],
      },
    },
    challengeStarter: `# Create words = ["red", "blue", "red", "green", "red"]
# Build a dictionary called counts mapping each word to how many times it appears
# Print counts["red"]
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the tally line so it adds `1` to the existing count instead of resetting to `1`.',
      starterCode: `words = ["red", "blue", "red", "green", "red"]
counts = {}
for w in words:
    counts[w] = 1
print(counts["red"])
`,
    },
    hints: [
      'Use `counts.get(w, 0)` to look up the current count (defaulting to `0`).',
      'Add `1` each time: `counts[w] = counts.get(w, 0) + 1`.',
      'Then `counts["red"]` will equal `3`.',
    ],
    answer: `words = ["red", "blue", "red", "green", "red"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts["red"])`,
    answerExplanation:
      '`.get(w, 0)` avoids a `KeyError` on the first occurrence and increments the count every time the word repeats.',
    relatedCheatsheetIds: ['py-cs-dict', 'py-cs-loop'],
    validation: {
      pythonAssertions: [
        { label: '`counts["red"]` equals 3', code: 'counts["red"] == 3' },
        { label: '`counts["blue"]` equals 1', code: 'counts["blue"] == 1' },
      ],
      expectedStdoutExact: '3',
    },
  },
  {
    id: 'py-17',
    track: 'python',
    order: 19,
    topic: 'Error Handling',
    title: 'Safe Division with try / except',
    difficulty: 'Core',
    description:
      'Write a function `safe_divide(a, b)` that returns `a / b`, or returns `0` if `b` is `0` (catching `ZeroDivisionError`). Print `safe_divide(10, 0)`.',
    shortExplanation:
      'Wrapping risky code in `try:` / `except ZeroDivisionError:` stops your script from crashing and lets you return a safe fallback.',
    visual: {
      type: 'flow-branch',
      title: 'Handling Division by Zero Safely',
      caption: 'When `b` hits `0`, the `except` branch catches the error cleanly.',
      data: {
        variable: 'b',
        min: 0,
        max: 5,
        initial: 0,
        threshold: 1,
        conditionLabel: 'b == 0',
        trueBranch: 'except → return 0',
        falseBranch: 'try → return a / b',
      },
    },
    challengeStarter: `# Define safe_divide(a, b) using try / except ZeroDivisionError
# Return a / b normally, or return 0 if dividing by zero
# Print safe_divide(10, 0)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in `try`, `except`, and the fallback return value `0`.',
      starterCode: `def safe_divide(a, b):
    ___:
        return a / b
    ___ ZeroDivisionError:
        return ___

print(safe_divide(10, 0))
`,
    },
    hints: [
      'Start the protected block with `try:`.',
      'Catch division by zero with `except ZeroDivisionError:`.',
      'Return `0` inside the `except` block.',
    ],
    answer: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return 0

print(safe_divide(10, 0))`,
    answerExplanation:
      'Calling `safe_divide(10, 0)` triggers `ZeroDivisionError`, which jumps to `except` and returns `0` cleanly.',
    relatedCheatsheetIds: ['py-cs-func'],
    validation: {
      pythonAssertions: [
        { label: '`safe_divide(10, 0)` returns 0', code: 'safe_divide(10, 0) == 0' },
        { label: '`safe_divide(10, 2)` returns 5', code: 'safe_divide(10, 2) == 5' },
      ],
      expectedStdoutExact: '0',
    },
  },
  {
    id: 'py-18',
    track: 'python',
    order: 20,
    topic: 'Standard Library (json)',
    title: 'Parse a JSON Response',
    difficulty: 'Core',
    description:
      'Import `json`, parse `raw = \'{"user": "Maya", "active": true}\'` into a dictionary named `data` with `json.loads()`, and print `data["user"]`.',
    shortExplanation:
      'Almost every web API sends JSON text. Python’s built-in `json.loads()` turns a JSON string directly into a normal Python dictionary.',
    visual: {
      type: 'dict-lookup',
      title: 'JSON String → Python Dictionary',
      caption: 'Click a key to see the parsed dictionary values from `json.loads()`.',
      data: {
        name: 'data',
        entries: [
          { key: 'user', value: '"Maya"' },
          { key: 'active', value: 'True' },
        ],
      },
    },
    challengeStarter: `# Import the built-in json module
# Parse raw = '{"user": "Maya", "active": true}' into data using json.loads()
# Print data["user"]
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Import `json` and call `json.loads(raw)` to turn the string into a dictionary.',
      starterCode: `import ___
raw = '{"user": "Maya", "active": true}'
data = json.___(raw)
print(data["user"])
`,
    },
    hints: [
      'Import the built-in `json` library at the top (`import json`).',
      'Use `json.loads(raw)` ("load string") to parse JSON text.',
      'Print `data["user"]`, which outputs `Maya`.',
    ],
    answer: `import json
raw = '{"user": "Maya", "active": true}'
data = json.loads(raw)
print(data["user"])`,
    answerExplanation:
      '`json.loads()` converts JSON `true` to Python `True` and returns a dictionary so `data["user"]` gives `"Maya"`.',
    relatedCheatsheetIds: ['py-cs-dict'],
    validation: {
      pythonAssertions: [
        { label: '`data["user"]` equals "Maya"', code: 'data["user"] == "Maya"' },
        { label: '`data["active"]` is True', code: 'data["active"] is True' },
      ],
      expectedStdoutExact: 'Maya',
    },
  },
  {
    id: 'py-21',
    track: 'python',
    order: 21,
    topic: 'File Handling',
    title: 'Write & Read a Status File',
    difficulty: 'Core',
    description:
      'Use `with open("status.txt", "w") as f:` to write `"System OK"`. Then open `"status.txt"` in `"r"` mode, read the text into `content`, and print `content`.',
    shortExplanation:
      'Using `with open(...)` automatically closes the file when you finish — `"w"` writes text and `"r"` reads it back.',
    visual: {
      type: 'variable-boxes',
      title: 'Write Then Read with `with open()`',
      caption: 'Mode `"w"` saves `"System OK"` into `status.txt`; mode `"r"` loads it into `content`.',
      data: {
        boxes: [
          { name: 'status.txt', value: '"System OK"', type: 'file' },
          { name: 'content', value: '"System OK"', type: 'str' },
        ],
        template: 'with open("status.txt", "r") as f: content = f.read()',
        result: 'System OK',
      },
    },
    challengeStarter: `# Open "status.txt" in write ("w") mode and write "System OK"
# Open "status.txt" in read ("r") mode and store f.read() in content
# Print content
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the file modes (`"w"` and `"r"`) and `.read()` call.',
      starterCode: `with open("status.txt", "___") as f:
    f.write("System OK")

with open("status.txt", "___") as f:
    content = f.___()

print(content)
`,
    },
    hints: [
      'Use `"w"` when writing to a file and `"r"` when reading from it.',
      'Call `f.read()` to load the whole file as a string.',
      'Print `content`, which outputs `System OK`.',
    ],
    answer: `with open("status.txt", "w") as f:
    f.write("System OK")

with open("status.txt", "r") as f:
    content = f.read()

print(content)`,
    answerExplanation:
      'The first `with` block writes `"System OK"` and closes the file; the second reads it back into `content`.',
    relatedCheatsheetIds: ['py-cs-file'],
    validation: {
      pythonAssertions: [{ label: '`content` equals "System OK"', code: 'content == "System OK"' }],
      expectedStdoutExact: 'System OK',
    },
  },
  {
    id: 'py-22',
    track: 'python',
    order: 22,
    topic: 'OOP: Classes & __init__',
    title: 'Create a Server Class',
    difficulty: 'Core',
    description:
      'Define a `class Server:` with `__init__(self, name, ip)` that sets `self.name` and `self.ip`. Create `s = Server("web-01", "10.0.0.5")` and print `web-01 (10.0.0.5)`.',
    shortExplanation:
      'A `class` is a blueprint for creating objects. `__init__` runs automatically when you create an object, and `self` refers to that specific object.',
    visual: {
      type: 'dict-lookup',
      title: 'Inside a Server Object (`self`)',
      caption: 'Click an attribute to see what `__init__` stores on `s = Server("web-01", "10.0.0.5")`.',
      data: {
        name: 's (Server)',
        entries: [
          { key: 'self.name', value: '"web-01"' },
          { key: 'self.ip', value: '"10.0.0.5"' },
        ],
      },
    },
    challengeStarter: `# Define class Server with __init__(self, name, ip)
# Save name and ip on self
# Create s = Server("web-01", "10.0.0.5")
# Print: web-01 (10.0.0.5)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete `__init__` to store `name` and `ip` on `self`.',
      starterCode: `class Server:
    def __init__(self, name, ip):
        self.name = ___
        self.___ = ip

s = Server("web-01", "10.0.0.5")
print(f"{s.name} ({s.ip})")
`,
    },
    hints: [
      'Every method inside a class takes `self` as its first parameter.',
      'Store inputs as attributes: `self.name = name` and `self.ip = ip`.',
      'Create the object with `s = Server("web-01", "10.0.0.5")`.',
    ],
    answer: `class Server:
    def __init__(self, name, ip):
        self.name = name
        self.ip = ip

s = Server("web-01", "10.0.0.5")
print(f"{s.name} ({s.ip})")`,
    answerExplanation:
      'Calling `Server("web-01", "10.0.0.5")` runs `__init__`, attaching `name` and `ip` directly onto the object `s`.',
    relatedCheatsheetIds: ['py-cs-oop'],
    validation: {
      pythonAssertions: [
        { label: '`s` is an instance of `Server`', code: 'isinstance(s, Server)' },
        { label: '`s.name` equals "web-01"', code: 's.name == "web-01"' },
        { label: '`s.ip` equals "10.0.0.5"', code: 's.ip == "10.0.0.5"' },
      ],
      expectedStdoutExact: 'web-01 (10.0.0.5)',
    },
  },
  {
    id: 'py-23',
    track: 'python',
    order: 23,
    topic: 'OOP: Methods & __str__',
    title: 'Add a start() Method & __str__',
    difficulty: 'Core',
    description:
      'Build `class Server:` with `self.name = name` and `self.running = False`. Add a `start(self)` method that sets `self.running = True`, and `__str__(self)` returning `f"{self.name}: ON"` if running else `OFF`. Create `s = Server("db-01")`, call `s.start()`, and `print(s)`.',
    shortExplanation:
      'Methods are functions attached to a class that can read or update `self`. Defining `__str__` controls what prints when you pass an object to `print(s)`.',
    visual: {
      type: 'flow-branch',
      title: 'How Object State Changes Output',
      caption: 'Calling `s.start()` flips `self.running` from False (`OFF`) to True (`ON`).',
      data: {
        variable: 'running (0=False, 1=True)',
        min: 0,
        max: 1,
        initial: 1,
        threshold: 1,
        conditionLabel: 'running == False',
        trueBranch: '"db-01: OFF"',
        falseBranch: '"db-01: ON"',
      },
    },
    challengeStarter: `# Define class Server with __init__(self, name) setting self.name and self.running = False
# Add start(self) to set self.running = True
# Add __str__(self) returning "db-01: ON" when running else "db-01: OFF"
# Create s = Server("db-01"), call s.start(), and print(s)
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'Fix the missing `self` parameter on `start()` and return the formatted string from `__str__`.',
      starterCode: `class Server:
    def __init__(self, name):
        self.name = name
        self.running = False

    def start():
        self.running = True

    def __str__(self):
        state = "ON" if self.running else "OFF"
        print(f"{self.name}: {state}")

s = Server("db-01")
s.start()
print(s)
`,
    },
    hints: [
      'Methods inside a class must accept `self`: `def start(self):`.',
      '`__str__` must `return` a string (not `print` it).',
      'Write `return f"{self.name}: {state}"` inside `__str__`.',
    ],
    answer: `class Server:
    def __init__(self, name):
        self.name = name
        self.running = False

    def start(self):
        self.running = True

    def __str__(self):
        state = "ON" if self.running else "OFF"
        return f"{self.name}: {state}"

s = Server("db-01")
s.start()
print(s)`,
    answerExplanation:
      '`s.start()` updates `self.running` to `True`, and `print(s)` calls `__str__()` to display `db-01: ON`.',
    relatedCheatsheetIds: ['py-cs-oop'],
    validation: {
      pythonAssertions: [
        { label: '`s.running` is True after `s.start()`', code: 's.running is True' },
        { label: 'Fresh `Server("x")` prints "x: OFF"', code: 'str(Server("x")) == "x: OFF"' },
      ],
      expectedStdoutExact: 'db-01: ON',
    },
  },
  {
    id: 'py-24',
    track: 'python',
    order: 24,
    topic: 'OOP: Inheritance',
    title: 'Extend Server Into WebServer',
    difficulty: 'Core',
    description:
      'Create a parent `class Server:` storing `self.name`, then create a child `class WebServer(Server):` whose `__init__(self, name, port)` calls `super().__init__(name)` and sets `self.port = port`. Create `w = WebServer("api-01", 443)` and print `api-01:443`.',
    shortExplanation:
      'Inheritance (`class Child(Parent):`) lets a specialized class reuse everything from its parent class. `super().__init__(...)` runs the parent setup.',
    visual: {
      type: 'dict-lookup',
      title: 'Parent + Child Attributes on WebServer',
      caption: '`WebServer` inherits `name` from `Server` and adds its own `port`.',
      data: {
        name: 'w (WebServer → Server)',
        entries: [
          { key: 'w.name (inherited)', value: '"api-01"' },
          { key: 'w.port (added)', value: '443' },
        ],
      },
    },
    challengeStarter: `# Define parent class Server with __init__(self, name)
# Define child class WebServer(Server) with __init__(self, name, port)
# Call super().__init__(name) and set self.port = port
# Create w = WebServer("api-01", 443) and print: api-01:443
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Inherit from `Server` and call `super().__init__(name)`.',
      starterCode: `class Server:
    def __init__(self, name):
        self.name = name

class WebServer(___):
    def __init__(self, name, port):
        ___().__init__(name)
        self.port = port

w = WebServer("api-01", 443)
print(f"{w.name}:{w.port}")
`,
    },
    hints: [
      'Put the parent class name in parentheses: `class WebServer(Server):`.',
      'Call the parent constructor with `super().__init__(name)`.',
      'Then `w.name` is `"api-01"` and `w.port` is `443`.',
    ],
    answer: `class Server:
    def __init__(self, name):
        self.name = name

class WebServer(Server):
    def __init__(self, name, port):
        super().__init__(name)
        self.port = port

w = WebServer("api-01", 443)
print(f"{w.name}:{w.port}")`,
    answerExplanation:
      '`WebServer(Server)` inherits from `Server`, and `super().__init__(name)` reuses the parent initializer while adding `self.port`.',
    relatedCheatsheetIds: ['py-cs-oop'],
    validation: {
      pythonAssertions: [
        { label: '`w` is a `WebServer` AND a `Server`', code: 'isinstance(w, WebServer) and isinstance(w, Server)' },
        { label: '`w.port` equals 443', code: 'w.port == 443' },
      ],
      expectedStdoutExact: 'api-01:443',
    },
  },

  // ================= INTERVIEW (6) =================
  {
    id: 'py-25',
    track: 'python',
    order: 25,
    topic: 'Files & Log Parsing',
    title: 'Find Top Failed-Login IP',
    difficulty: 'Interview',
    description:
      'Parse the multi-line SSH log `logs` below. Count how many `"Failed"` lines come from each IP (the last word on each line), store the most frequent attacker IP in `top_ip`, and print `top_ip`.',
    shortExplanation:
      'Log forensics is a classic SRE/support Python interview question: split into lines, filter relevant rows, grab the IP with `.split()[-1]`, tally into a dictionary, and pick the max key.',
    visual: {
      type: 'dict-lookup',
      title: 'Failed Login Tally by IP',
      caption: 'Each failed line increments its IP count; `10.0.0.5` leads with 3 failures.',
      data: {
        name: 'ip_counts',
        entries: [
          { key: '10.0.0.5', value: '3 (top!)' },
          { key: '10.0.0.9', value: '1' },
        ],
      },
    },
    challengeStarter: `logs = """Accepted maya from 10.0.0.2
Failed root from 10.0.0.5
Failed admin from 10.0.0.5
Failed guest from 10.0.0.9
Failed root from 10.0.0.5"""

# Count failed attempts per IP (last token on each "Failed" line)
# Store the IP with the highest count in top_ip and print it
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the filter, IP extraction, and `max()` key lookup.',
      starterCode: `logs = """Accepted maya from 10.0.0.2
Failed root from 10.0.0.5
Failed admin from 10.0.0.5
Failed guest from 10.0.0.9
Failed root from 10.0.0.5"""

counts = {}
for line in logs.splitlines():
    if "___" in line:
        ip = line.split()[___]
        counts[ip] = counts.get(ip, 0) + 1

top_ip = max(counts, key=counts.get)
print(top_ip)
`,
    },
    hints: [
      'Loop over `logs.splitlines()` and check `if "Failed" in line:`.',
      'Grab the IP at the end of the line with `line.split()[-1]`.',
      'Find the highest-count key with `max(counts, key=counts.get)`.',
    ],
    answer: `logs = """Accepted maya from 10.0.0.2
Failed root from 10.0.0.5
Failed admin from 10.0.0.5
Failed guest from 10.0.0.9
Failed root from 10.0.0.5"""

counts = {}
for line in logs.splitlines():
    if "Failed" in line:
        ip = line.split()[-1]
        counts[ip] = counts.get(ip, 0) + 1

top_ip = max(counts, key=counts.get)
print(top_ip)`,
    answerExplanation:
      'Filtering `"Failed"` lines, counting each IP in a dict, and calling `max(counts, key=counts.get)` returns `10.0.0.5`.',
    relatedCheatsheetIds: ['py-cs-dict', 'py-cs-loop'],
    validation: {
      pythonAssertions: [{ label: '`top_ip` equals "10.0.0.5"', code: 'top_ip == "10.0.0.5"' }],
      expectedStdoutExact: '10.0.0.5',
    },
  },
  {
    id: 'py-26',
    track: 'python',
    order: 26,
    topic: 'Standard Library (JSON)',
    title: 'Audit Nested JSON Server Health',
    difficulty: 'Interview',
    description:
      'Parse `payload` with `json.loads()`. Find all servers where `cpu > 85` OR `status != "ok"` (handle missing `"cpu"` keys safely with `.get("cpu", 0)`!). Store the sorted list of unhealthy server names in `alerts` and print `alerts`.',
    shortExplanation:
      'Real API payloads often have missing keys. Using `.get("cpu", 0)` prevents `KeyError` crashes during production audits.',
    visual: {
      type: 'dict-lookup',
      title: 'Auditing Messy JSON Safely',
      caption: '`api-02` is missing `"cpu"` (`0`), while `db-01` (92%) and `web-02` (`down`) trigger alerts.',
      data: {
        name: 'alerts',
        entries: [
          { key: 'db-01', value: 'cpu 92 → ALERT' },
          { key: 'web-02', value: 'status down → ALERT' },
          { key: 'api-02', value: 'missing cpu → safe OK' },
        ],
      },
    },
    challengeStarter: `import json

payload = """[
  {"host": "web-01", "status": "ok", "cpu": 40},
  {"host": "db-01", "status": "ok", "cpu": 92},
  {"host": "api-02", "status": "ok"},
  {"host": "web-02", "status": "down", "cpu": 12}
]"""

# Parse payload with json.loads()
# Collect sorted hostnames where cpu > 85 or status != "ok" (safely handle missing cpu)
# Store in alerts and print alerts
`,
    guided: {
      kind: 'fix-bug',
      instruction: '`s["cpu"]` crashes on `api-02` because `"cpu"` is missing! Switch to `.get("cpu", 0)` and sort `alerts`.',
      starterCode: `import json

payload = """[
  {"host": "web-01", "status": "ok", "cpu": 40},
  {"host": "db-01", "status": "ok", "cpu": 92},
  {"host": "api-02", "status": "ok"},
  {"host": "web-02", "status": "down", "cpu": 12}
]"""

servers = json.loads(payload)
alerts = [s["host"] for s in servers if s["cpu"] > 85 or s["status"] != "ok"]
print(alerts)
`,
    },
    hints: [
      'Replace `s["cpu"]` with `s.get("cpu", 0)` so missing keys default to `0`.',
      'Wrap the list in `sorted(...)` so names appear alphabetically: `["db-01", "web-02"]`.',
      'Check both conditions: `s.get("cpu", 0) > 85 or s.get("status") != "ok"`.',
    ],
    answer: `import json

payload = """[
  {"host": "web-01", "status": "ok", "cpu": 40},
  {"host": "db-01", "status": "ok", "cpu": 92},
  {"host": "api-02", "status": "ok"},
  {"host": "web-02", "status": "down", "cpu": 12}
]"""

servers = json.loads(payload)
alerts = sorted([s["host"] for s in servers if s.get("cpu", 0) > 85 or s.get("status") != "ok"])
print(alerts)`,
    answerExplanation:
      'Using `.get("cpu", 0)` avoids crashing on `api-02`, and `sorted(...)` yields `["db-01", "web-02"]`.',
    relatedCheatsheetIds: ['py-cs-dict', 'py-cs-list'],
    validation: {
      pythonAssertions: [
        { label: '`alerts` equals ["db-01", "web-02"]', code: 'alerts == ["db-01", "web-02"]' },
      ],
      expectedStdoutExact: "['db-01', 'web-02']",
    },
  },
  {
    id: 'py-27',
    track: 'python',
    order: 27,
    topic: 'Standard Library (Regex)',
    title: 'Extract Unique Error Codes with re',
    difficulty: 'Interview',
    description:
      'Import `re`. From `note`, extract all error codes matching `ERR-` followed by digits (`r"ERR-\d+"`), remove duplicates, sort them alphabetically into `codes`, and print `codes`.',
    shortExplanation:
      '`re.findall(r"ERR-\\d+", text)` pulls every matching code out of messy free-form incident text, and `sorted(set(...))` deduplicates and orders them cleanly.',
    visual: {
      type: 'list-indices',
      title: 'Extracted & Deduplicated Codes',
      caption: 'Regex finds 4 occurrences and `sorted(set(...))` leaves 3 unique codes.',
      data: {
        items: ['ERR-104', 'ERR-209', 'ERR-503'],
        defaultStart: 0,
        defaultEnd: 3,
      },
    },
    challengeStarter: `import re

note = "Gateway saw ERR-503 then ERR-104; retry hit ERR-503 and ERR-209."

# Extract all ERR-### codes using re.findall(r"ERR-\\d+", note)
# Store unique sorted codes in a list named codes and print codes
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the regex pattern and wrap with `sorted(set(...))`.',
      starterCode: `import re

note = "Gateway saw ERR-503 then ERR-104; retry hit ERR-503 and ERR-209."
raw = re.findall(r"___", note)
codes = sorted(___(raw))
print(codes)
`,
    },
    hints: [
      'Use raw string pattern `r"ERR-\\d+"` (`\\d+` means one or more digits).',
      'Pass the matches into `set()` to drop duplicate `ERR-503`.',
      'Wrap in `sorted(...)` to get `["ERR-104", "ERR-209", "ERR-503"]`.',
    ],
    answer: `import re

note = "Gateway saw ERR-503 then ERR-104; retry hit ERR-503 and ERR-209."
codes = sorted(set(re.findall(r"ERR-\\d+", note)))
print(codes)`,
    answerExplanation:
      '`re.findall` extracts all 4 tokens, `set()` removes the repeated `ERR-503`, and `sorted()` returns a clean sorted list.',
    relatedCheatsheetIds: ['py-cs-list'],
    validation: {
      pythonAssertions: [
        { label: '`codes` equals ["ERR-104", "ERR-209", "ERR-503"]', code: 'codes == ["ERR-104", "ERR-209", "ERR-503"]' },
      ],
      expectedStdoutExact: "['ERR-104', 'ERR-209', 'ERR-503']",
    },
  },
  {
    id: 'py-28',
    track: 'python',
    order: 28,
    topic: 'Files & CSV Parsing',
    title: 'Summarize CSV Disk Usage by Env',
    difficulty: 'Interview',
    description:
      'Use `csv.DictReader(io.StringIO(csv_text))` to sum `used_gb` per `env` (`prod` vs `dev`) into a dictionary named `totals`, then print `totals["prod"]`.',
    shortExplanation:
      '`csv.DictReader` turns each CSV row into a dictionary keyed by header name. Remember CSV values arrive as strings, so convert numbers with `int(...)` before adding.',
    visual: {
      type: 'dict-lookup',
      title: 'Aggregating CSV Rows by Environment',
      caption: '`prod` totals `120 + 85 = 205` GB; `dev` totals `40` GB.',
      data: {
        name: 'totals',
        entries: [
          { key: 'prod', value: '205' },
          { key: 'dev', value: '40' },
        ],
      },
    },
    challengeStarter: `import csv, io

csv_text = """host,env,used_gb
web-01,prod,120
db-01,prod,85
test-01,dev,40"""

# Parse csv_text with csv.DictReader(io.StringIO(csv_text))
# Sum used_gb per env into a dict named totals
# Print totals["prod"]
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Convert `row["used_gb"]` with `int()` and accumulate per `env`.',
      starterCode: `import csv, io

csv_text = """host,env,used_gb
web-01,prod,120
db-01,prod,85
test-01,dev,40"""

totals = {}
for row in csv.DictReader(io.StringIO(csv_text)):
    env = row["___"]
    totals[env] = totals.get(env, 0) + ___(row["used_gb"])

print(totals["prod"])
`,
    },
    hints: [
      'Read the environment key with `row["env"]`.',
      'Convert `row["used_gb"]` to an integer using `int(...)`.',
      'Add into `totals[env] = totals.get(env, 0) + int(row["used_gb"])`.',
    ],
    answer: `import csv, io

csv_text = """host,env,used_gb
web-01,prod,120
db-01,prod,85
test-01,dev,40"""

totals = {}
for row in csv.DictReader(io.StringIO(csv_text)):
    env = row["env"]
    totals[env] = totals.get(env, 0) + int(row["used_gb"])

print(totals["prod"])`,
    answerExplanation:
      '`csv.DictReader` parses headers cleanly, and `int()` ensures `120 + 85` sums to `205` instead of string concatenation `"12085"`.',
    relatedCheatsheetIds: ['py-cs-dict'],
    validation: {
      pythonAssertions: [
        { label: '`totals["prod"]` equals 205', code: 'totals["prod"] == 205' },
        { label: '`totals["dev"]` equals 40', code: 'totals["dev"] == 40' },
      ],
      expectedStdoutExact: '205',
    },
  },
  {
    id: 'py-29',
    track: 'python',
    order: 29,
    topic: 'Functions & Edge Cases',
    title: 'Defensive High-CPU Filter Function',
    difficulty: 'Interview',
    description:
      'Write a function `get_high_cpu(records, limit=80)` that returns a list of `"host"` names whose numeric `"cpu"` is `>= limit`. Safely skip records with missing `"cpu"` or `None` values, and handle an empty list `[]`.',
    shortExplanation:
      'Interviewers always test your functions against edge cases (`[]`, `None`, missing keys). Check `isinstance(cpu, (int, float))` or `cpu is not None` before comparing.',
    visual: {
      type: 'function-machine',
      title: 'Defensive Function With Edge Cases',
      caption: 'Must pass normal data, missing keys, `None` values, and empty lists.',
      data: {
        fnName: 'get_high_cpu',
        defaultPrice: 85,
        defaultPercent: 80,
      },
    },
    challengeStarter: `# Define get_high_cpu(records, limit=80)
# Return list of host names where cpu is a number >= limit
# Safely ignore missing "cpu" keys, None values, and empty lists
# Test it and print the result on a sample list
`,
    guided: {
      kind: 'fix-bug',
      instruction: 'This crashes when `"cpu"` is `None` or missing. Guard `cpu` before comparing `>= limit`.',
      starterCode: `def get_high_cpu(records, limit=80):
    hits = []
    for r in records:
        cpu = r.get("cpu")
        if cpu >= limit:
            hits.append(r["host"])
    return hits

print(get_high_cpu([{"host": "a", "cpu": 90}, {"host": "b", "cpu": None}]))
`,
    },
    hints: [
      'Checking `None >= 80` raises `TypeError` in Python.',
      'Guard it with `if cpu is not None and cpu >= limit:` (or `isinstance(cpu, (int, float))`).',
      'An empty list `[]` naturally returns `[]`.',
    ],
    answer: `def get_high_cpu(records, limit=80):
    hits = []
    for r in records:
        cpu = r.get("cpu")
        if isinstance(cpu, (int, float)) and cpu >= limit:
            hits.append(r["host"])
    return hits

print(get_high_cpu([{"host": "a", "cpu": 90}, {"host": "b", "cpu": None}]))`,
    answerExplanation:
      'Checking `isinstance(cpu, (int, float))` guards against `None`, missing keys, and bad string values cleanly.',
    relatedCheatsheetIds: ['py-cs-func', 'py-cs-dict'],
    validation: {
      pythonAssertions: [
        {
          label: 'Filters normal + None + missing keys',
          code: 'get_high_cpu([{"host":"a","cpu":90},{"host":"b","cpu":None},{"host":"c"},{"host":"d","cpu":70}]) == ["a"]',
        },
        { label: 'Handles empty list `[]`', code: 'get_high_cpu([]) == []' },
        { label: 'Respects custom `limit` arg', code: 'get_high_cpu([{"host":"x","cpu":60}], 50) == ["x"]' },
      ],
    },
  },
  {
    id: 'py-30',
    track: 'python',
    order: 30,
    topic: 'Lists & Algorithms',
    title: 'Merge & Deduplicate Preserving Order',
    difficulty: 'Interview',
    description:
      'Given `primary = ["web-01", "db-01", "web-02"]` and `backup = ["db-01", "cache-01", "web-01"]`, merge them into a list `merged` with duplicates removed while **keeping the exact first-seen order**, and print `merged`.',
    shortExplanation:
      '`set()` drops duplicates but scrambles order. Tracking a `seen` set while appending to a result list (or `list(dict.fromkeys(...))`) removes duplicates in `O(n)` time while preserving order.',
    visual: {
      type: 'list-indices',
      title: 'Order-Preserving Deduplication',
      caption: 'Keeps `web-01`, `db-01`, `web-02`, `cache-01` in exact first-seen order.',
      data: {
        items: ['web-01', 'db-01', 'web-02', 'cache-01'],
        defaultStart: 0,
        defaultEnd: 4,
      },
    },
    challengeStarter: `primary = ["web-01", "db-01", "web-02"]
backup = ["db-01", "cache-01", "web-01"]

# Merge primary + backup removing duplicates while preserving exact first-seen order
# Store in merged and print merged
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use a `seen` set (or `dict.fromkeys`) to skip already-added hosts while keeping order.',
      starterCode: `primary = ["web-01", "db-01", "web-02"]
backup = ["db-01", "cache-01", "web-01"]

merged = []
seen = set()
for host in primary + backup:
    if host not in ___:
        seen.add(host)
        merged.___(host)

print(merged)
`,
    },
    hints: [
      'Check `if host not in seen:` before adding to `merged`.',
      'Add to both `seen.add(host)` and `merged.append(host)`.',
      'Shortcut in Python 3.7+: `merged = list(dict.fromkeys(primary + backup))`.',
    ],
    answer: `primary = ["web-01", "db-01", "web-02"]
backup = ["db-01", "cache-01", "web-01"]

merged = list(dict.fromkeys(primary + backup))
print(merged)`,
    answerExplanation:
      'Both a `seen` set loop and `list(dict.fromkeys(...))` deduplicate in linear time while preserving the exact original order.',
    relatedCheatsheetIds: ['py-cs-list', 'py-cs-dict'],
    validation: {
      pythonAssertions: [
        {
          label: '`merged` keeps exact order ["web-01", "db-01", "web-02", "cache-01"]',
          code: 'merged == ["web-01", "db-01", "web-02", "cache-01"]',
        },
      ],
      expectedStdoutExact: "['web-01', 'db-01', 'web-02', 'cache-01']",
    },
  },
  {
    id: 'py-31',
    track: 'python',
    order: 31,
    topic: 'Error Handling',
    title: 'Safe Port Parsing (ValueError)',
    difficulty: 'Easy',
    description:
      'Write a function `parse_port(text)` that converts `text` to an `int` inside `try:`, and returns `8080` if `ValueError` happens. Print `parse_port("abc")`.',
    shortExplanation:
      'Converting user or config text with `int()` raises `ValueError` when the text is not a valid number. Catching `ValueError` lets your script fall back to a safe default port.',
    visual: {
      type: 'flow-branch',
      title: 'Catching ValueError Safely',
      caption: 'Valid numbers return `int(text)`; bad text jumps to `except ValueError`.',
      data: {
        variable: 'text',
        min: 0,
        max: 1,
        initial: 0,
        threshold: 1,
        trueBranch: 'try → return int(text)',
        falseBranch: 'except ValueError → return 8080',
      },
    },
    challengeStarter: `# Define parse_port(text) using try / except ValueError
# Return int(text) on success, or 8080 on ValueError
# Print parse_port("abc")
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in `int(text)` and catch `ValueError` to return `8080`.',
      starterCode: `def parse_port(text):
    try:
        return ___(text)
    except ___:
        return 8080

print(parse_port("abc"))
`,
    },
    hints: [
      'Convert text to a whole number using `int(text)`.',
      'Catch bad number strings with `except ValueError:`.',
      'Return `8080` in the `except` block and call `print(parse_port("abc"))`.',
    ],
    answer: `def parse_port(text):
    try:
        return int(text)
    except ValueError:
        return 8080

print(parse_port("abc"))`,
    answerExplanation:
      '`int("abc")` raises `ValueError`, which jumps straight to `except ValueError:` and returns the safe default `8080`.',
    relatedCheatsheetIds: ['py-cs-fn'],
    validation: {
      pythonAssertions: [
        { label: 'parse_port("443") returns 443', code: 'parse_port("443") == 443' },
        { label: 'parse_port("abc") returns 8080', code: 'parse_port("abc") == 8080' },
      ],
      expectedStdoutExact: '8080',
    },
  },
  {
    id: 'py-32',
    track: 'python',
    order: 32,
    topic: 'Error Handling',
    title: 'Missing File & finally Cleanup',
    difficulty: 'Core',
    description:
      'Use `try:` to open `"missing.conf"`, catch `FileNotFoundError` to print `"Config missing"`, and add a `finally:` block that always prints `"Done checking"`.',
    shortExplanation:
      'Code inside `finally:` ALWAYS runs — whether the file opened fine or raised `FileNotFoundError`. Use it for cleanup messages, closing connections, or releasing locks.',
    visual: {
      type: 'flow-branch',
      title: 'try / except / finally Flow',
      caption: 'Even when `FileNotFoundError` triggers `except`, `finally` still runs right after.',
      data: {
        variable: 'file_exists',
        min: 0,
        max: 1,
        initial: 0,
        threshold: 1,
        trueBranch: 'try succeeds → finally runs',
        falseBranch: 'except FileNotFoundError → finally runs',
      },
    },
    challengeStarter: `# Try opening "missing.conf"
# Catch FileNotFoundError and print "Config missing"
# In finally, always print "Done checking"
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in `FileNotFoundError` and the `finally:` block.',
      starterCode: `try:
    with open("missing.conf") as f:
        print(f.read())
except ___:
    print("Config missing")
___:
    print("Done checking")
`,
    },
    hints: [
      'Missing files raise `FileNotFoundError`.',
      'Always-run cleanup blocks start with `finally:`.',
      'Print `"Config missing"` in `except` and `"Done checking"` in `finally`.',
    ],
    answer: `try:
    with open("missing.conf") as f:
        print(f.read())
except FileNotFoundError:
    print("Config missing")
finally:
    print("Done checking")`,
    answerExplanation:
      'Because `"missing.conf"` does not exist, Python catches `FileNotFoundError`, prints `"Config missing"`, and then executes `finally:` to print `"Done checking"`.',
    relatedCheatsheetIds: ['py-cs-fn'],
    validation: {
      expectedStdoutExact: 'Config missing\nDone checking',
    },
  },
  {
    id: 'py-33',
    track: 'python',
    order: 33,
    topic: 'Error Handling',
    title: 'Validate Input With raise ValueError',
    difficulty: 'Interview',
    description:
      'Write a function `check_port(port)` that raises `ValueError("Invalid port")` if `port < 1` or `port > 65535`, otherwise returns `port`. Call `check_port(70000)` inside `try / except ValueError as err:` and print `err`.',
    shortExplanation:
      'Instead of letting bad data corrupt downstream config, raise a clear `ValueError("...")` early so callers can catch and log the exact reason.',
    visual: {
      type: 'flow-branch',
      title: 'Fail Fast With raise ValueError',
      caption: 'Slide `port` above 65535 (or below 1) to see when `raise ValueError` fires.',
      data: {
        variable: 'port',
        min: 0,
        max: 70000,
        initial: 70000,
        threshold: 65536,
        trueBranch: 'raise ValueError("Invalid port")',
        falseBranch: 'return port (valid)',
      },
    },
    challengeStarter: `# Define check_port(port): raise ValueError("Invalid port") if port < 1 or port > 65535, else return port
# Call check_port(70000) inside try / except ValueError as err: and print(err)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Use `raise ValueError("Invalid port")` and catch it with `as err`.',
      starterCode: `def check_port(port):
    if port < 1 or port > 65535:
        ___ ValueError("Invalid port")
    return port

try:
    check_port(70000)
except ValueError as ___:
    print(err)
`,
    },
    hints: [
      'Throw an error explicitly using `raise ValueError("Invalid port")`.',
      'Capture the error object with `except ValueError as err:`.',
      'Print `err` inside the `except` block so `"Invalid port"` is printed.',
    ],
    answer: `def check_port(port):
    if port < 1 or port > 65535:
        raise ValueError("Invalid port")
    return port

try:
    check_port(70000)
except ValueError as err:
    print(err)`,
    answerExplanation:
      'Raising `ValueError` with a clear message enforces valid port bounds immediately, and `except ValueError as err:` lets the caller print or log the reason cleanly.',
    relatedCheatsheetIds: ['py-cs-fn'],
    validation: {
      pythonAssertions: [
        { label: 'check_port(443) returns 443', code: 'check_port(443) == 443' },
        {
          label: 'check_port(0) & check_port(70000) raise ValueError',
          code: '__raises__(ValueError, check_port, 0) and __raises__(ValueError, check_port, 70000)',
        },
      ],
      expectedStdoutExact: 'Invalid port',
    },
  },
  {
    id: 'py-34',
    track: 'python',
    order: 34,
    topic: 'Mini-Tools',
    title: 'Build a Restaurant Bill & Tip Splitter',
    difficulty: 'Beginner',
    description:
      'Build a quick dining bill splitter: store `bill = 120`, `tip_percent = 15`, and `people = 4`. Compute each person\'s share in `per_person` using `round((bill * (1 + tip_percent / 100)) / people, 2)` and print `Each pays: $34.5`.',
    shortExplanation:
      'Everyday calculator tools combine simple variables, arithmetic with parentheses for order of operations, `round()` for money, and an f-string for clean output.',
    visual: {
      type: 'variable-boxes',
      title: 'Live Bill Splitter Variables',
      caption: 'Edit the inputs to see how the bill, tip, and split compute each person\'s share.',
      data: {
        boxes: [
          { name: 'bill', value: '120', type: 'int' },
          { name: 'tip_percent', value: '15', type: 'int' },
          { name: 'people', value: '4', type: 'int' },
        ],
        template: 'round((bill * (1 + tip_percent / 100)) / people, 2)',
        result: 'Each pays: $34.5',
      },
    },
    challengeStarter: `# Store bill = 120, tip_percent = 15, people = 4
# Calculate per_person rounded to 2 decimal places
# Print: Each pays: $34.5
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the formula for `per_person` and print it with an f-string.',
      starterCode: `bill = 120
tip_percent = 15
people = 4

total = bill * (1 + ___ / 100)
per_person = round(total / ___, 2)
print(f"Each pays: \${___}")
`,
    },
    hints: [
      'Add the tip first: `total = bill * (1 + tip_percent / 100)`.',
      'Divide by `people` and wrap in `round(..., 2)`.',
      'Print with `print(f"Each pays: ${per_person}")`.',
    ],
    answer: `bill = 120
tip_percent = 15
people = 4

total = bill * (1 + tip_percent / 100)
per_person = round(total / people, 2)
print(f"Each pays: \${per_person}")`,
    answerExplanation:
      'A $120 bill plus a 15% tip equals $138.00; split 4 ways it comes to $34.5 per person.',
    relatedCheatsheetIds: ['py-cs-vars'],
    validation: {
      pythonAssertions: [
        { label: '`per_person` equals 34.5', code: 'per_person == 34.5' },
      ],
      expectedStdoutExact: 'Each pays: $34.5',
    },
  },
  {
    id: 'py-35',
    track: 'python',
    order: 35,
    topic: 'Mini-Tools',
    title: 'Build a Password Strength Checker',
    difficulty: 'Easy',
    description:
      'Write a tool function `check_password(pw)` that returns `"Strong"` if `pw` has at least **8 characters** AND contains at least **one digit** (`0`–`9`), otherwise returns `"Weak"`. Print `check_password("camel2026")`.',
    shortExplanation:
      'Small validation tools combine `len()` with character checks like `c.isdigit()`. `any(c.isdigit() for c in pw)` checks whether at least one character in the string is a number.',
    visual: {
      type: 'flow-branch',
      title: 'Password Rule Gate',
      caption: 'Must be at least 8 characters long AND contain a digit to pass as Strong.',
      data: {
        variable: 'length',
        min: 4,
        max: 14,
        initial: 9,
        threshold: 8,
        trueBranch: 'has digit? → "Strong"',
        falseBranch: '"Weak" (too short)',
      },
    },
    challengeStarter: `# Define check_password(pw): return "Strong" if len(pw) >= 8 and it has a digit, else "Weak"
# Print check_password("camel2026")
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Check `len(pw) >= 8` and whether any character satisfies `.isdigit()`.',
      starterCode: `def check_password(pw):
    has_digit = any(ch.___() for ch in pw)
    if len(pw) >= ___ and has_digit:
        return "Strong"
    return "___"

print(check_password("camel2026"))
`,
    },
    hints: [
      'Check if a character is a number with `ch.isdigit()`.',
      'Require both `len(pw) >= 8` and `has_digit`.',
      'Return `"Strong"` when both pass, otherwise `"Weak"`.',
    ],
    answer: `def check_password(pw):
    has_digit = any(ch.isdigit() for ch in pw)
    if len(pw) >= 8 and has_digit:
        return "Strong"
    return "Weak"

print(check_password("camel2026"))`,
    answerExplanation:
      '`"camel2026"` has 9 characters and includes digits, so `check_password` returns `"Strong"`, while `"short1"` or `"password"` return `"Weak"`.',
    relatedCheatsheetIds: ['py-cs-if', 'py-cs-func'],
    validation: {
      pythonAssertions: [
        { label: 'check_password("camel2026") == "Strong"', code: 'check_password("camel2026") == "Strong"' },
        { label: 'check_password("short1") == "Weak"', code: 'check_password("short1") == "Weak"' },
        { label: 'check_password("onlyletters") == "Weak"', code: 'check_password("onlyletters") == "Weak"' },
      ],
      expectedStdoutExact: 'Strong',
    },
  },
  {
    id: 'py-36',
    track: 'python',
    order: 36,
    topic: 'Mini-Tools',
    title: 'Build a Temperature Converter (C ↔ F)',
    difficulty: 'Easy',
    description:
      'Write a converter function `convert_temp(value, unit)`: if `unit == "C"`, convert Celsius to Fahrenheit (`round(value * 9 / 5 + 32, 1)`); if `unit == "F"`, convert Fahrenheit to Celsius (`round((value - 32) * 5 / 9, 1)`). Print `convert_temp(25, "C")`.',
    shortExplanation:
      'Converter tools take a value plus a unit flag, pick the matching formula with `if / elif`, and return a cleanly rounded number.',
    visual: {
      type: 'function-machine',
      title: 'Unit Converter Function',
      caption: 'Takes an input number + unit and returns the converted temperature.',
      data: {
        fnName: 'convert_temp',
        defaultPrice: 25,
        defaultPercent: 32,
      },
    },
    challengeStarter: `# Define convert_temp(value, unit):
#   "C" -> round(value * 9 / 5 + 32, 1)
#   "F" -> round((value - 32) * 5 / 9, 1)
# Print convert_temp(25, "C")
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Fill in the `"C"` and `"F"` conversion formulas.',
      starterCode: `def convert_temp(value, unit):
    if unit == "C":
        return round(value * 9 / 5 + ___, 1)
    elif unit == "___":
        return round((value - 32) * 5 / 9, 1)

print(convert_temp(25, "C"))
`,
    },
    hints: [
      'Celsius to Fahrenheit: `round(value * 9 / 5 + 32, 1)`.',
      'Fahrenheit to Celsius: `round((value - 32) * 5 / 9, 1)`.',
      'Call `print(convert_temp(25, "C"))` → `77.0`.',
    ],
    answer: `def convert_temp(value, unit):
    if unit == "C":
        return round(value * 9 / 5 + 32, 1)
    elif unit == "F":
        return round((value - 32) * 5 / 9, 1)

print(convert_temp(25, "C"))`,
    answerExplanation:
      '25°C converts cleanly to `77.0`°F, and 77°F converts right back to `25.0`°C.',
    relatedCheatsheetIds: ['py-cs-vars', 'py-cs-func'],
    validation: {
      pythonAssertions: [
        { label: 'convert_temp(25, "C") == 77.0', code: 'convert_temp(25, "C") == 77.0' },
        { label: 'convert_temp(77, "F") == 25.0', code: 'convert_temp(77, "F") == 25.0' },
        { label: 'convert_temp(0, "C") == 32.0', code: 'convert_temp(0, "C") == 32.0' },
      ],
      expectedStdoutExact: '77.0',
    },
  },
  {
    id: 'py-37',
    track: 'python',
    order: 37,
    topic: 'Mini-Tools',
    title: 'Build a Shopping Cart Calculator',
    difficulty: 'Core',
    description:
      'Given `cart = [{"item": "Coffee", "price": 5, "qty": 2}, {"item": "Book", "price": 20, "qty": 1}, {"item": "Pen", "price": 3, "qty": 3}]`, write `cart_total(cart, discount=0)` that totals `price * qty` across all items, applies `discount` percent off, and returns the result rounded to 2 decimal places. Print `cart_total(cart, 10)`.',
    shortExplanation:
      'Lists of dictionaries are how real shopping carts, invoices, and JSON APIs represent items. Looping over each dict lets you total `item["price"] * item["qty"]` cleanly.',
    visual: {
      type: 'dict-lookup',
      title: 'Inspecting Cart Item Dictionaries',
      caption: 'Click each item to see how `price * qty` adds up before the discount.',
      data: {
        name: 'cart',
        entries: [
          { key: '"Coffee"', value: '$5 × 2 = $10' },
          { key: '"Book"', value: '$20 × 1 = $20' },
          { key: '"Pen"', value: '$3 × 3 = $9' },
        ],
      },
    },
    challengeStarter: `cart = [
    {"item": "Coffee", "price": 5, "qty": 2},
    {"item": "Book", "price": 20, "qty": 1},
    {"item": "Pen", "price": 3, "qty": 3},
]

# Define cart_total(cart, discount=0) -> rounded to 2 decimals
# Print cart_total(cart, 10)
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Sum `entry["price"] * entry["qty"]` and apply the percentage discount.',
      starterCode: `cart = [
    {"item": "Coffee", "price": 5, "qty": 2},
    {"item": "Book", "price": 20, "qty": 1},
    {"item": "Pen", "price": 3, "qty": 3},
]

def cart_total(cart, discount=0):
    subtotal = sum(entry["___"] * entry["___"] for entry in cart)
    final = subtotal * (1 - ___ / 100)
    return round(final, 2)

print(cart_total(cart, 10))
`,
    },
    hints: [
      'Multiply each item\'s `entry["price"] * entry["qty"]` and add them up.',
      'Apply a percentage discount with `subtotal * (1 - discount / 100)`.',
      'Subtotal is `39`; 10% off gives `35.1`.',
    ],
    answer: `cart = [
    {"item": "Coffee", "price": 5, "qty": 2},
    {"item": "Book", "price": 20, "qty": 1},
    {"item": "Pen", "price": 3, "qty": 3},
]

def cart_total(cart, discount=0):
    subtotal = sum(entry["price"] * entry["qty"] for entry in cart)
    final = subtotal * (1 - discount / 100)
    return round(final, 2)

print(cart_total(cart, 10))`,
    answerExplanation:
      'Subtotal is `10 + 20 + 9 = 39`, and subtracting 10% returns `35.1`. Calling `cart_total(cart)` with no discount defaults to `39.0`.',
    relatedCheatsheetIds: ['py-cs-dict', 'py-cs-func'],
    validation: {
      pythonAssertions: [
        { label: 'cart_total(cart, 10) == 35.1', code: 'cart_total(cart, 10) == 35.1' },
        { label: 'cart_total(cart) == 39', code: 'cart_total(cart) == 39' },
        { label: 'Handles empty cart [] == 0', code: 'cart_total([]) == 0' },
      ],
      expectedStdoutExact: '35.1',
    },
  },
  {
    id: 'py-38',
    track: 'python',
    order: 38,
    topic: 'Mini-Tools',
    title: 'Build a Word Frequency Analyzer',
    difficulty: 'Core',
    description:
      'Write a text-analysis tool `word_stats(text)` that lowercases `text`, splits it into words, and returns a dictionary counting how many times each word appears. Print `word_stats("Code clean write clean code")`.',
    shortExplanation:
      'Normalizing case with `.lower()`, splitting with `.split()`, and tallying with `counts[w] = counts.get(w, 0) + 1` is the foundation of search engines, writing tools, and chat analytics.',
    visual: {
      type: 'dict-lookup',
      title: 'Word Count Dictionary',
      caption: 'Lowercasing first ensures `"Code"` and `"code"` count as the same word.',
      data: {
        name: 'counts',
        entries: [
          { key: '"code"', value: '2' },
          { key: '"clean"', value: '2' },
          { key: '"write"', value: '1' },
        ],
      },
    },
    challengeStarter: `# Define word_stats(text): lowercase, split into words, return dict of word counts
# Print word_stats("Code clean write clean code")
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Lowercase, split into words, and tally with `.get(word, 0) + 1`.',
      starterCode: `def word_stats(text):
    counts = {}
    for word in text.___().___():
        counts[word] = counts.___(word, 0) + 1
    return counts

print(word_stats("Code clean write clean code"))
`,
    },
    hints: [
      'Normalize and split in one step: `text.lower().split()`.',
      'Increment each word count using `counts[word] = counts.get(word, 0) + 1`.',
      'Return `counts` and print `word_stats("Code clean write clean code")`.',
    ],
    answer: `def word_stats(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts

print(word_stats("Code clean write clean code"))`,
    answerExplanation:
      'Lowercasing merges `"Code"` and `"code"`, producing `{"code": 2, "clean": 2, "write": 1}` cleanly in a single pass.',
    relatedCheatsheetIds: ['py-cs-strings', 'py-cs-dict'],
    validation: {
      pythonAssertions: [
        {
          label: 'Counts "Code clean write clean code" accurately',
          code: 'word_stats("Code clean write clean code") == {"code": 2, "clean": 2, "write": 1}',
        },
        {
          label: 'Handles empty text "" == {}',
          code: 'word_stats("") == {}',
        },
      ],
    },
  },
  {
    id: 'py-39',
    track: 'python',
    order: 39,
    topic: 'Mini-Tools',
    title: 'Build a Personal Budget Tracker Class',
    difficulty: 'Interview',
    description:
      'Create a `BudgetTracker` class with `__init__(self, limit)` storing `self.limit = limit` and `self.expenses = []`, `add(self, name, amount)` appending `(name, amount)`, `total(self)` returning the sum of all expense amounts, and `remaining(self)` returning `self.limit - self.total()`. Create `tracker = BudgetTracker(100)`, add `("Lunch", 18)` and `("Movie", 15)`, and print `tracker.remaining()`.',
    shortExplanation:
      'Classes bundle data (`limit`, `expenses`) and the actions that work on that data (`add`, `total`, `remaining`) into one clean, reusable tool object.',
    visual: {
      type: 'dict-lookup',
      title: 'Inside a BudgetTracker Object',
      caption: 'Methods read `self.limit` and `self.expenses` to compute totals dynamically.',
      data: {
        name: 'tracker',
        entries: [
          { key: 'self.limit', value: '100' },
          { key: 'self.expenses', value: '[("Lunch", 18), ("Movie", 15)]' },
          { key: 'remaining()', value: '67' },
        ],
      },
    },
    challengeStarter: `# Define class BudgetTracker:
#   __init__(self, limit) -> self.limit = limit, self.expenses = []
#   add(self, name, amount) -> append (name, amount)
#   total(self) -> sum of all amounts
#   remaining(self) -> self.limit - self.total()
# Create tracker = BudgetTracker(100), add "Lunch" (18) and "Movie" (15), print tracker.remaining()
`,
    guided: {
      kind: 'fill-blank',
      instruction: 'Complete the `__init__`, `add`, `total`, and `remaining` methods.',
      starterCode: `class BudgetTracker:
    def __init__(self, limit):
        self.limit = limit
        self.expenses = []

    def add(self, name, amount):
        self.expenses.___((name, amount))

    def total(self):
        return sum(amount for _, amount in self.___)

    def remaining(self):
        return self.limit - self.___()

tracker = BudgetTracker(100)
tracker.add("Lunch", 18)
tracker.add("Movie", 15)
print(tracker.remaining())
`,
    },
    hints: [
      'Append a tuple in `add`: `self.expenses.append((name, amount))`.',
      'Sum all amounts in `total`: `sum(amount for _, amount in self.expenses)`.',
      'Compute `remaining` by calling `self.total()`: `return self.limit - self.total()`.',
    ],
    answer: `class BudgetTracker:
    def __init__(self, limit):
        self.limit = limit
        self.expenses = []

    def add(self, name, amount):
        self.expenses.append((name, amount))

    def total(self):
        return sum(amount for _, amount in self.expenses)

    def remaining(self):
        return self.limit - self.total()

tracker = BudgetTracker(100)
tracker.add("Lunch", 18)
tracker.add("Movie", 15)
print(tracker.remaining())`,
    answerExplanation:
      'Spending 18 on Lunch and 15 on Movie totals 33, leaving `67` remaining out of the `100` budget.',
    relatedCheatsheetIds: ['py-cs-oop'],
    validation: {
      pythonAssertions: [
        { label: '`tracker` is a BudgetTracker', code: 'isinstance(tracker, BudgetTracker)' },
        { label: '`tracker.total()` equals 33', code: 'tracker.total() == 33' },
        { label: '`tracker.remaining()` equals 67', code: 'tracker.remaining() == 67' },
      ],
      expectedStdoutExact: '67',
    },
  },
];
