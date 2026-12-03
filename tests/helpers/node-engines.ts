import { satisfies } from 'semver';

/**
 * refs #52 — one subject for every dependency range: the exact Node version
 * pinned by `engines.node`. Reading it from package.json keeps the predicate
 * honest if the floor is raised later. `.nvmrc` pins only the major, so the
 * floor is the more precise of the two and is used as the single subject.
 */
export function pinnedNodeVersion(enginesNode: string): string {
  const found = enginesNode.match(/(\d+)\.(\d+)\.(\d+)/);
  if (!found) throw new Error(`Cannot read an x.y.z version from "${enginesNode}"`);
  return `${found[1]}.${found[2]}.${found[3]}`;
}

/** refs #52 — real semver ranges (caret, tilde, hyphen, AND, OR, partial). */
export function admitsNode(range: string, version: string): boolean {
  return satisfies(version, range);
}
