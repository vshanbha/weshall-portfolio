// Title-case (headline case) pass for markdown headings.
// Rule (approved by Vishal 2026-12-17, Baeldung-aligned):
//   1. First and last word always capitalised.
//   2. Nouns, pronouns, verbs, adjectives, adverbs capitalised.
//   3. Articles (a/an/the), prepositions and coordinating conjunctions
//      lowercase — unless first or last word.
//   4. Words that start a segment (after a colon, dash, opening parenthesis
//      or a full stop) are capitalised.
//   5. Fully uppercase tokens (A, EU, MIT, THE), hyphenated compounds, code
//      identifiers, versions (v0, 1.2), anything with digits/underscores/
//      slashes/dots inside, and text in `code spans` are left untouched.
// Usage: node titlecase.mjs <root> [--apply]
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const MINOR = new Set([
  // articles
  'a',
  'an',
  'the',
  // prepositions
  'of',
  'in',
  'on',
  'to',
  'for',
  'with',
  'at',
  'by',
  'from',
  'as',
  'into',
  'onto',
  'over',
  'under',
  'between',
  'during',
  'without',
  'within',
  'per',
  'via',
  'than',
  'about',
  'against',
  'along',
  'around',
  'before',
  'behind',
  'below',
  'beside',
  'beyond',
  'near',
  'past',
  'through',
  'throughout',
  'toward',
  'towards',
  'until',
  'upon',
  'off',
  'out',
  'up',
  'down',
  'across',
  'amid',
  'among',
  'despite',
  'except',
  'inside',
  'outside',
  'round',
  'save',
  'vs',
  // coordinating conjunctions
  'and',
  'but',
  'or',
  'nor',
  'yet',
  'so',
  'for',
]);

// folders excluded from the pass (archived, superseded material)
const EXCLUDE = new Set(['rejected']);

function capitalise(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// segment-start punctuation carried by a token's leading or trailing edge
const SEG_START_LEAD = /[(:—–]/;
const SEG_END_TRAIL = /[:.—?]$/;

function transformHeading(content) {
  const parts = content.split('`');
  const outside = parts.filter((_, i) => i % 2 === 0);
  const processed = outside.map((seg, segIndex) => {
    // preserve the segment's own edge whitespace (code spans keep their spaces)
    const edge = seg.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const leadSpace = edge[1];
    const body = edge[2];
    const trailSpace = edge[3];
    const tokens = body.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return seg;
    const out = [];
    // only the very first segment starts a heading; later segments follow a
    // code span, so they begin mid-phrase (capitalisation falls out of the
    // minor-word rule instead)
    let segmentStart = segIndex === 0;
    for (const token of tokens) {
      const m = token.match(
        /^([^A-Za-zÀ-ɏ0-9]*)([A-Za-zÀ-ɏ0-9][A-Za-zÀ-ɏ0-9'’]*)([^A-Za-zÀ-ɏ0-9]*)$/
      );
      if (!m) {
        // no clean word core (numbers, list markers, standalone punctuation):
        // untouched. Only PURE punctuation opens the next segment — a token
        // that contains letters already consumed the word position, so a
        // hyphenated compound does not capitalise the word after it.
        out.push(token);
        segmentStart = /[:.—?()]/.test(token) && !/[A-Za-zÀ-ɏ]/.test(token);
        continue;
      }
      const [, lead, core, trail] = m;
      const startsSegment = segmentStart || SEG_START_LEAD.test(lead);
      out.push({ lead, core, trail, startsSegment, raw: token });
      segmentStart =
        SEG_END_TRAIL.test(trail) && !/^(e\.g|i\.e|etc|vs)$/i.test(core.replace(/\.$/, ''));
    }
    // second pass: last word = last token that starts with a letter (string
    // entries count too — a hyphenated final word still ends the heading)
    let lastIdx = -1;
    for (let i = out.length - 1; i >= 0; i--) {
      const raw = typeof out[i] === 'string' ? out[i] : out[i].raw;
      if (/[A-Za-zÀ-ɏ]/.test(raw.replace(/^[^A-Za-zÀ-ɏ]+/, ''))) {
        lastIdx = i;
        break;
      }
    }
    return (
      leadSpace +
      out
        .map((entry, i) => {
          if (typeof entry === 'string') return entry;
          const { lead, core, trail, startsSegment } = entry;
          // guards: digits, code, versions, paths — untouched
          if (/[\d_/.\\]/.test(core)) return entry.raw;
          const lower = core.toLowerCase();
          const isFirst = startsSegment;
          const isLast = i === lastIdx;
          let outCore;
          if (MINOR.has(lower) && !isFirst && !isLast && core !== core.toUpperCase()) {
            outCore = lower;
          } else if (core === core.toLowerCase()) {
            outCore = capitalise(core);
          } else {
            outCore = core; // mixed case, all-caps, already capitalised
          }
          return lead + outCore + trail;
        })
        .join(' ') +
      trailSpace
    );
  });
  let result = '';
  let segIdx = 0;
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) {
      result += processed[segIdx++];
    } else {
      result += '`' + parts[i] + '`';
    }
  }
  return result;
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (EXCLUDE.has(entry)) continue;
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.mdx?$/.test(p)) out.push(p);
  }
  return out;
}

const root = process.argv[2];
const apply = process.argv.includes('--apply');
const files = walk(root);
const changes = [];

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  let inFence = false;
  let changed = false;
  const out = lines.map((line, idx) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;
    const m = line.match(/^(\s*#{1,6}\s+)(.*)$/);
    if (!m) return line;
    const newContent = transformHeading(m[2]);
    if (newContent !== m[2]) {
      changes.push(
        `${relative(root, file)}:${idx + 1} | ${m[1].trim()} ${m[2]}  ->  ${newContent}`
      );
      changed = true;
      return m[1] + newContent;
    }
    return line;
  });
  if (changed && apply) writeFileSync(file, out.join('\n'));
}

console.log(changes.join('\n'));
console.error(
  `files scanned: ${files.length}, headings changed: ${changes.length}${apply ? ' (applied)' : ' (dry run)'}`
);
