// refs #52 — the pinned Node must satisfy every direct dependency's range.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { validRange } from 'semver';
import { admitsNode, pinnedNodeVersion } from './helpers/node-engines';

const at = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
const pkg = JSON.parse(readFileSync(at('../package.json'), 'utf8'));
const pinned = pinnedNodeVersion(pkg.engines.node);
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
const enginesNode = (name: string): string | undefined => {
  try {
    return JSON.parse(readFileSync(at(`../node_modules/${name}/package.json`), 'utf8')).engines
      ?.node;
  } catch {
    throw new Error(`Cannot read ${name}; run pnpm install first`);
  }
};

describe('Node engine range predicate', () => {
  const cases: Array<[string, boolean, string]> = [
    ['>=18.0.0 <21.0.0', false, 'an upper bound excludes the pinned version'],
    ['^22.30.0', false, 'a caret floor above the pinned version is unsatisfiable'],
    ['>=26.0.0', false, 'a future major is unsatisfiable'],
    ['>=20', true, 'a partial version floor below the pinned version is satisfiable'],
    ['20.0.0 - 22.9.9', false, 'a hyphen range ending below the pinned version is unsatisfiable'],
    ['^22.12.0 || ^24.0.0 || >=26.0.0', true, 'an OR clause admits the pinned major'],
    ['^18.18.0 || ^20.9.0 || >=21.1.0', true, 'an OR clause admits the pinned version'],
    ['>= 14.6', true, 'spaces around a version are valid'],
    ['>=22.23.4', true, 'the exact pinned floor is satisfiable'],
  ];

  it.each(cases)('admits %s -> %s (%s)', (range, expected, reason) => {
    expect(admitsNode(range, pinned), reason).toBe(expected);
  });
});

describe('Node engine floor', () => {
  it('keeps .nvmrc on the engines.node major', () => {
    const nvmrc = readFileSync(at('../.nvmrc'), 'utf8').trim();
    expect(nvmrc, '.nvmrc must pin the engines.node major').toBe(pinned.split('.')[0]);
  });

  it('declares valid semver ranges on every direct dependency', () => {
    const invalid = Object.keys(deps).filter((name) => {
      const range = enginesNode(name);
      return Boolean(range) && !validRange(range!);
    });
    expect(invalid).toEqual([]);
  });

  it('satisfies every direct dependency on the pinned Node', () => {
    const unsatisfiable = Object.keys(deps).filter((name) => {
      const range = enginesNode(name);
      return Boolean(range) && !admitsNode(range!, pinned);
    });
    expect(unsatisfiable).toEqual([]);
  });
});
