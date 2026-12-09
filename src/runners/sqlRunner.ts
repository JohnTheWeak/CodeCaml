import initSqlJs, { type SqlJsStatic } from 'sql.js';
import type { Question, RunResult, TestCheckResult } from '../types';

let sqlPromise: Promise<SqlJsStatic> | null = null;

function getSqlJs(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    sqlPromise = initSqlJs({
      locateFile: () => `${import.meta.env.BASE_URL}sql-wasm.wasm`,
    });
  }
  return sqlPromise;
}

function normalizeCell(val: unknown): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') {
    return Number.isInteger(val) ? String(val) : String(Number(val.toFixed(2)));
  }
  return String(val).trim();
}

function normalizeRow(row: unknown[]): string {
  return row.map(normalizeCell).join('|');
}

export async function runSqlQuestion(
  code: string,
  question: Question
): Promise<RunResult> {
  const clean = code
    .split('\n')
    .filter((l) => !l.trim().startsWith('--'))
    .join('\n')
    .trim();

  if (!clean) {
    return {
      passed: false,
      stdout: '',
      stderr: 'Write a SQL query below the comments, then click Run.',
      checks: [{ label: 'SQL query written', passed: false, detail: 'No SQL statement found.' }],
      runtimeLabel: 'SQLite 3 (WASM)',
    };
  }

  try {
    const SQL = await getSqlJs();
    const db = new SQL.Database();

    try {
      if (question.sqlSetup) {
        db.run(question.sqlSetup);
      }

      const results = db.exec(clean);
      if (results.length === 0) {
        return {
          passed: false,
          stdout: 'Query executed with 0 returned result sets.',
          checks: [{ label: 'Returns rows', passed: false, detail: 'Expected a SELECT result table.' }],
          runtimeLabel: 'SQLite 3 (WASM)',
        };
      }

      const last = results[results.length - 1];
      const columns = last.columns;
      const rows = last.values as (string | number | null)[][];
      const checks: TestCheckResult[] = [];

      if (question.validation.sqlExpectedColumns) {
        const expectedCols = question.validation.sqlExpectedColumns.map((c) => c.toLowerCase());
        const actualCols = columns.map((c) => c.toLowerCase());
        const colsMatch =
          expectedCols.length === actualCols.length &&
          expectedCols.every((c, idx) => c === actualCols[idx]);
        checks.push({
          label: `Columns match (${question.validation.sqlExpectedColumns.join(', ')})`,
          passed: colsMatch,
          detail: colsMatch ? undefined : `Got columns: ${columns.join(', ')}`,
        });
      }

      if (question.validation.sqlExpectedRows) {
        const expectedRows = question.validation.sqlExpectedRows;
        const countMatch = rows.length === expectedRows.length;
        checks.push({
          label: `Returns ${expectedRows.length} row(s)`,
          passed: countMatch,
          detail: countMatch ? undefined : `Got ${rows.length} row(s)`,
        });

        const expectedNorm = expectedRows.map((r) => normalizeRow(r));
        const actualNorm = rows.map((r) => normalizeRow(r));

        let dataMatch = false;
        if (question.validation.sqlOrderMatters) {
          dataMatch =
            expectedNorm.length === actualNorm.length &&
            expectedNorm.every((r, i) => r === actualNorm[i]);
        } else {
          const sortedExp = [...expectedNorm].sort();
          const sortedAct = [...actualNorm].sort();
          dataMatch =
            sortedExp.length === sortedAct.length &&
            sortedExp.every((r, i) => r === sortedAct[i]);
        }

        checks.push({
          label: question.validation.sqlOrderMatters
            ? 'Row values and sort order match'
            : 'Row values match expected output',
          passed: dataMatch,
          detail: dataMatch ? undefined : 'One or more rows differ from expected results.',
        });
      }

      const passed = checks.length > 0 && checks.every((c) => c.passed);

      return {
        passed,
        stdout: `Returned ${rows.length} row${rows.length === 1 ? '' : 's'}.`,
        table: { columns, rows },
        checks,
        runtimeLabel: 'SQLite 3 (WASM)',
      };
    } finally {
      db.close();
    }
  } catch (err) {
    return {
      passed: false,
      stdout: '',
      stderr: err instanceof Error ? err.message : 'SQL syntax error.',
      checks: [{ label: 'Valid SQL syntax', passed: false, detail: 'Fix the SQL error above.' }],
      runtimeLabel: 'SQLite 3 (WASM)',
    };
  }
}
