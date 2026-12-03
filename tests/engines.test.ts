import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

function floor(value: string): number[] {
  const match = /^>=\s*(\d+)\.(\d+)\.(\d+)/.exec(value);
  if (!match) throw new Error(`Cannot read a >=x.y.z engine floor from "${value}"`);
  return match.slice(1).map(Number);
}

const rank = (parts: number[]) => parts[0] * 1_000_000 + parts[1] * 1_000 + parts[2];

describe('Node engine floor', () => {
  it('is never below the framework requirement', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
    const astro = JSON.parse(readFileSync('node_modules/astro/package.json', 'utf8'));
    expect(rank(floor(pkg.engines.node))).toBeGreaterThanOrEqual(rank(floor(astro.engines.node)));
  });
});
