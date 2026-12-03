// refs #52 — the project Node floor must not fall below any direct dependency.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const at = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
const rank = (parts: string[]) => parts.reduce((total, part) => total * 1000 + Number(part), 0);
const versions = (range: string) =>
  [...range.matchAll(/(\d+)\.(\d+)\.(\d+)/g)].map((m) => rank([m[1], m[2], m[3]]));
const highest = (range: string) => Math.max(...versions(range));

describe('Node engine floor', () => {
  it('is never below the highest floor on the pinned Node major', () => {
    const pkg = JSON.parse(readFileSync(at('../package.json'), 'utf8'));
    const major = Number(readFileSync(at('../.nvmrc'), 'utf8').trim());
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    const floors = Object.keys(deps).map((name) => {
      const file = at(`../node_modules/${name}/package.json`);
      let dep: { engines?: { node?: string } };
      try {
        dep = JSON.parse(readFileSync(file, 'utf8'));
      } catch {
        throw new Error(`Cannot read ${file}; run pnpm install first`);
      }
      if (!dep.engines?.node) return 0;
      // Keep only versions on the pinned major; alternatives like >=26.0.0
      // apply to a different Node line, not this project's floor.
      const onMajor = versions(dep.engines.node).filter((v) => Math.floor(v / 1_000_000) === major);
      return onMajor.length ? Math.max(...onMajor) : 0;
    });
    expect(highest(pkg.engines.node)).toBeGreaterThanOrEqual(Math.max(...floors));
  });
});
