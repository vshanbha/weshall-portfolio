// refs #52 — the pinned Node must satisfy every direct dependency's range.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const at = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
const rank = (parts: string[]) => parts.reduce((total, part) => total * 1000 + Number(part), 0);
const versions = (range: string) =>
  [...range.matchAll(/(\d+)\.(\d+)\.(\d+)/g)].map((m) => rank([m[1], m[2], m[3]]));

function lowest(range: string): number {
  const found = versions(range);
  if (!found.length) throw new Error(`Cannot read an x.y.z version from "${range}"`);
  return Math.min(...found);
}

describe('Node engine floor', () => {
  it('satisfies every direct dependency on the pinned Node major', () => {
    const pkg = JSON.parse(readFileSync(at('../package.json'), 'utf8'));
    const major = Number(readFileSync(at('../.nvmrc'), 'utf8').trim());
    const projectFloor = lowest(pkg.engines.node);
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    const admits = (range: string) =>
      range.split('||').some((alternative) => {
        const clause = alternative.trim();
        if (!versions(clause).length) return true;
        const min = lowest(clause);
        return /^(>=|>)/.test(clause) ? min <= projectFloor : Math.floor(min / 1_000_000) === major;
      });
    const unsatisfiable = Object.keys(deps).filter((name) => {
      let dep: { engines?: { node?: string } };
      try {
        dep = JSON.parse(readFileSync(at(`../node_modules/${name}/package.json`), 'utf8'));
      } catch {
        throw new Error(`Cannot read ${name}; run pnpm install first`);
      }
      return Boolean(dep.engines?.node) && !admits(dep.engines!.node!);
    });
    expect(unsatisfiable).toEqual([]);
  });
});
