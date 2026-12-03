import { satisfies, validRange } from 'semver';

/**
 * refs #52 — one subject for every dependency range: the exact Node version
 * pinned by `engines.node`. The first x.y.z is the floor for this project's
 * plain `>=` range; `.nvmrc` pins only the major and is checked separately in
 * engines.test.ts. Reading the version from package.json keeps the predicate
 * honest if the floor is raised later.
 */
export function pinnedNodeVersion(enginesNode: string): string {
  const found = enginesNode.match(/(\d+)\.(\d+)\.(\d+)/);
  if (!found) throw new Error(`Cannot read an x.y.z version from "${enginesNode}"`);
  return `${found[1]}.${found[2]}.${found[3]}`;
}

/** refs #52 — real semver ranges (caret, tilde, hyphen, AND, OR, partial). */
export function admitsNode(range: string, version: string): boolean {
  const normalized = validRange(range);
  if (!normalized) throw new Error(`Invalid Node range "${range}"`);
  return satisfies(version, normalized);
}
