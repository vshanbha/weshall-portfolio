/**
 * Calculate estimated reading time from word count.
 * @param wordCount - Number of words in the content
 * @param wordsPerMinute - Average reading speed (default: 200)
 * @returns Estimated reading time in minutes (minimum 1)
 */
export function calculateReadingTime(wordCount: number, wordsPerMinute = 200): number {
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

/**
 * MDX module lines. A declaration shape and a terminator are required so
 * prose that merely starts with "import"/"export" (and prose containing ';'
 * or '=') survives.
 */
const MODULE_LINES =
  /^(?:import[ \t]+(?:[^\n]*?from[ \t]*)?['"][^'"\n]*['"]|export[ \t]+(?:const|let|var|function|class|type|interface|enum)[ \t]+[A-Za-z_$][\w$]*[ \t]*[;({=][^\n]*|export[ \t]*\{[^}\n]*\}[ \t]*(?:from[ \t]*['"][^'"\n]*['"])?|export[ \t]+default[ \t]+(?:function|class)[ \t]+[A-Za-z_$][\w$]*[^\n]*)[ \t]*;?[ \t]*(?:\/\/[^\n]*)?$/gm;

/**
 * Drop fenced code line by line. A closer must use the same fence character,
 * be at least as long as the opener and carry no trailing text (CommonMark),
 * so a longer closing fence or a nested fence of the other kind is handled
 * without counting code as prose. An unterminated fence drops the remainder
 * of the body, which matches what Astro renders; a missing closer therefore
 * reads as a short "1 min read" rather than an overcount.
 */
function stripFences(body: string): string {
  const kept: string[] = [];
  let fence: { char: string; length: number } | null = null;

  for (const line of body.split('\n')) {
    if (!fence) {
      const opener = line.match(/^[ \t]*(`{3,}|~{3,})/);
      if (opener) fence = { char: opener[1][0], length: opener[1].length };
      else kept.push(line);
      continue;
    }
    const closer = line.match(/^[ \t]*(`{3,}|~{3,})[ \t]*$/);
    if (closer && closer[1][0] === fence.char && closer[1].length >= fence.length) {
      fence = null;
    }
  }

  return kept.join('\n');
}

/**
 * Count prose words in an article body. Excludes fenced code (including
 * indented fences), MDX module lines, HTML comments and HTML/SVG tags.
 * A tag-shaped run spanning a blank line is treated as prose; a stray '<'
 * inside one paragraph can still hide words up to the next '>' (refs #52).
 */
export function countWords(body: string | undefined): number {
  return stripFences(body ?? '')
    .replace(MODULE_LINES, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/?[a-zA-Z][^>]*>/g, (tag) => (/\n\s*\n/.test(tag) ? tag : ' '))
    .split(/\s+/)
    .filter(Boolean).length;
}
