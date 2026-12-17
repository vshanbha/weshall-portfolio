/**
 * Escape a JSON payload for an inline `<script type="application/json">` (or
 * `<script is:inline>`).
 *
 * `<` is replaced with the JSON escape `</` → so no value can close the tag or
 * open an HTML comment; parsers decode the escape back to `<`, so the payload
 * stays byte-identical after `JSON.parse`.
 *
 * Policy (Gate B, 2026-12-17): every inline JSON `set:html` site in this repo
 * goes through this helper. The `define:vars` script sites (blog redirect,
 * home hero, analytics IDs) are deliberately exempt: their values are
 * build-time constants derived from filenames and environment identifiers,
 * which cannot carry markup — recorded here so the audit trail has the
 * decision, not just the absence of a change.
 */
export function escapeInlineJson(json: string): string {
  return json.replace(/</g, '\\u003c');
}
