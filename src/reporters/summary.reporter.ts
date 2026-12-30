import { appendFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import type { FullConfig, FullResult, Reporter, Suite, TestCase } from '@playwright/test/reporter';

type Outcome = 'passed' | 'failed' | 'flaky' | 'skipped' | 'knownBug';
const outcomes: Outcome[] = ['passed', 'failed', 'flaky', 'skipped', 'knownBug'];

interface Options {
  outputFile?: string;
  /** Emptied when a run starts, so results from earlier runs do not mix with this one. */
  cleanDir?: string;
}

const seconds = (ms: number) => `${(ms / 1000).toFixed(1)} s`;
// Test titles and errors can contain characters that would break a Markdown table.
const cell = (text: string) => text.replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();

function outcomeOf(test: TestCase): Outcome {
  switch (test.outcome()) {
    case 'skipped':
      return 'skipped';
    case 'flaky':
      return 'flaky';
    case 'unexpected':
      return 'failed';
    case 'expected':
      // test.fail() tests "pass" by failing. Count them apart so known bugs stay visible.
      return test.results.at(-1)?.status === 'failed' ? 'knownBug' : 'passed';
  }
}

/** Writes a Markdown execution summary, and adds it to the job page on GitHub Actions. */
export default class SummaryReporter implements Reporter {
  private suite!: Suite;
  private rootDir = process.cwd();

  constructor(private readonly options: Options = {}) {}

  onBegin(config: FullConfig, suite: Suite) {
    this.suite = suite;
    this.rootDir = config.configFile ? path.dirname(config.configFile) : config.rootDir;
    if (this.options.cleanDir) {
      rmSync(path.resolve(this.rootDir, this.options.cleanDir), { recursive: true, force: true });
    }
  }

  onEnd(result: FullResult) {
    const markdown = this.render(result);
    const file = path.resolve(this.rootDir, this.options.outputFile ?? 'reports/summary.md');
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, markdown);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
  }

  printsToStdio() {
    return false;
  }

  private render(result: FullResult): string {
    const tests = this.suite.allTests().map((test) => ({
      test,
      outcome: outcomeOf(test),
      browser: test.parent.project()?.name ?? 'unknown',
      where: `${path.relative(this.rootDir, test.location.file).replace(/\\/g, '/')}:${test.location.line}`,
    }));
    const row = (name: string, group: typeof tests) =>
      `| ${name} | ${group.length} | ${outcomes.map((o) => group.filter((t) => t.outcome === o).length).join(' | ')} |`;
    const browsers = [...new Set(tests.map((t) => t.browser))];
    const lines = [
      '# Test execution summary',
      '',
      `**Result: ${result.status}** | Started ${result.startTime.toISOString()} | Duration ${seconds(result.duration)}`,
      '',
      '| Browser | Total | Passed | Failed | Flaky | Skipped | Known bugs |',
      '|---|---|---|---|---|---|---|',
      ...browsers.map((b) => row(b, tests.filter((t) => t.browser === b))),
      row('**All**', tests),
      '',
      'Flaky: failed, then passed on retry. Known bugs: tests expected to fail until the bug is fixed.',
      '',
    ];

    const section = (title: string, outcome: Outcome) => {
      const found = tests.filter((t) => t.outcome === outcome);
      if (!found.length) return;
      lines.push(`## ${title}`, '', '| Test | Browser | Location | First error |', '|---|---|---|---|');
      for (const { test, browser, where } of found) {
        const error = test.results.find((r) => r.error)?.error?.message ?? '';
        const firstLine = stripVTControlCharacters(error).split('\n')[0] ?? '';
        lines.push(`| ${cell(test.title)} | ${browser} | ${where} | ${cell(firstLine)} |`);
      }
      lines.push('');
    };
    section('Failed', 'failed');
    section('Flaky', 'flaky');
    section('Known bugs', 'knownBug');

    const duration = (test: TestCase) => test.results.reduce((sum, r) => sum + r.duration, 0);
    const slowest = [...tests].sort((a, b) => duration(b.test) - duration(a.test)).slice(0, 5);
    lines.push('## Slowest tests', '', '| Test | Browser | Time |', '|---|---|---|');
    for (const { test, browser } of slowest) {
      lines.push(`| ${cell(test.title)} | ${browser} | ${seconds(duration(test))} |`);
    }
    return `${lines.join('\n')}\n`;
  }
}
