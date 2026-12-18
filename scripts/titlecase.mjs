#!/usr/bin/env node
/* eslint-disable no-console -- CLI tool: console output is the interface */
// Title-case (headline case) pass for markdown headings (.md and .mdx).
// Rule (approved by Vishal 2026-12-17, Baeldung-aligned):
//   1. First and last word always capitalised (last word is global: a code
//      span at the end of a heading does not reset it).
//   2. Nouns, pronouns, verbs, adjectives, adverbs capitalised.
//   3. Articles (a/an/the), prepositions and coordinating conjunctions
//      lowercase — unless first or last word.
//   4. Words that start a segment (after a colon, an em/en dash, an opening
//      parenthesis or a full stop) are capitalised.
//   5. Fully uppercase tokens (A, EU, MIT, THE), hyphenated compounds, code
//      identifiers, versions (v0, 1.2), anything with digits/underscores/
//      slashes/dots inside, and text in `code spans` are left untouched.
// Frontmatter blocks and fenced code blocks are never touched.
// Usage: node titlecase.mjs <root> [--apply]
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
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
  // coordinating conjunctions ('for' qualifies here too and is already listed
  // with the prepositions above; the Set keeps a single entry)
  'and',
  'but',
  'or',
  'nor',
  'yet',
  'so',
]);

// folders excluded from the pass (archived, superseded material)
const EXCLUDE = new Set(['rejected']);

function capitalise(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// Segment punctuation: em dash AND en dash (British copy uses both), colon,
// full stop, question mark; plus the opening parenthesis on the lead edge.
const SEG_START_LEAD = /[(:—–]/;
const SEG_END_TRAIL = /[:.—–?]$/;
const SEG_STANDALONE = /[:.—–?()]/;

const WORD_TOKEN = /^([^A-Za-zÀ-ɏ0-9]*)([A-Za-zÀ-ɏ0-9][A-Za-zÀ-ɏ0-9'’]*)([^A-Za-zÀ-ɏ0-9]*)$/;

function letterCore(token) {
  return /[A-Za-zÀ-ɏ]/.test(String(token).replace(/^[^A-Za-zÀ-ɏ]+/, ''));
}

function transformHeading(content) {
  const parts = content.split('`');
  const outside = parts.filter((_, i) => i % 2 === 0);

  // Global last word: the last letter-initial token across ALL parts. If the
  // last word sits inside a code span it is untouched anyway, so no outside
  // token is treated as "last" (lastSegIdx stays -1).
  let lastSegIdx = -1;
  let lastTokIdx = -1;
  let found = false;
  for (let p = parts.length - 1; p >= 0 && !found; p--) {
    const isCode = p % 2 === 1;
    const tokens = parts[p].trim().split(/\s+/).filter(Boolean);
    for (let i = tokens.length - 1; i >= 0; i--) {
      if (letterCore(tokens[i])) {
        found = true; // stop: the last word of the heading is in this part
        if (!isCode) {
          lastSegIdx = p / 2; // even part index maps to the outside index
          lastTokIdx = i;
        }
        break;
      }
    }
  }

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
      const m = token.match(WORD_TOKEN);
      if (!m) {
        // no clean word core (numbers, list markers, standalone punctuation):
        // untouched. Only PURE punctuation opens the next segment — a token
        // that contains letters already consumed the word position, so a
        // hyphenated compound does not capitalise the word after it.
        out.push(token);
        segmentStart = SEG_STANDALONE.test(token) && !/[A-Za-zÀ-ɏ]/.test(token);
        continue;
      }
      const [, lead, core, trail] = m;
      const startsSegment = segmentStart || SEG_START_LEAD.test(lead);
      out.push({ lead, core, trail, startsSegment, raw: token });
      // etc/vs never open a segment; dotted abbreviations (e.g., i.e.) never
      // reach this branch because the core regex excludes dots.
      segmentStart = SEG_END_TRAIL.test(trail) && !/^(etc|vs)$/i.test(core);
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
          const isLast = segIndex === lastSegIdx && i === lastTokIdx;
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
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDE.has(entry.name)) continue;
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    // isFile() only: symlinks are skipped, so a link loop cannot recurse
    else if (entry.isFile() && /\.mdx?$/.test(entry.name)) out.push(p);
  }
  return out;
}

const args = process.argv.slice(2);
const unknownFlag = args.find((a) => a.startsWith('--') && a !== '--apply');
const root = args.find((a) => !a.startsWith('--'));
if (unknownFlag || !root) {
  console.error(
    `Usage: node titlecase.mjs <root> [--apply]${unknownFlag ? `\nUnknown flag: ${unknownFlag}` : '\nMissing <root>'}`
  );
  process.exit(1);
}
const apply = args.includes('--apply');
const files = walk(root);
const changes = [];

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  // never touch the YAML frontmatter block (a `# note:` comment in it is not
  // a heading). The opener must be a `---` line followed by a newline, so a
  // file that merely begins with a horizontal rule is not mistaken for it.
  const fmEnd = /^---(\r?\n)/.test(text)
    ? lines.findIndex((l, i) => i > 0 && /^---\s*$/.test(l))
    : -1;
  let inFence = false;
  let changed = false;
  const out = lines.map((line, idx) => {
    if (fmEnd !== -1 && idx <= fmEnd) return line;
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;
    // 0–3 leading spaces: a real ATX heading, never a 4-space code block
    const m = line.match(/^( {0,3}#{1,6}\s+)(.*)$/);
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

if (changes.length) console.log(changes.join('\n'));
console.error(
  `files scanned: ${files.length}, headings changed: ${changes.length}${apply ? ' (applied)' : ' (dry run)'}`
);
