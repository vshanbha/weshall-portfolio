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
 * Count prose words in an article body. Excludes fenced code (including
 * indented fences), MDX module lines, HTML comments and HTML/SVG tags.
 * A tag-shaped run spanning a blank line is treated as prose; a stray '<'
 * inside one paragraph can still hide words up to the next '>' (refs #52).
 */
export function countWords(body: string | undefined): number {
  return (body ?? '')
    .replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, ' ')
    .replace(
      /^(?:import[ \t][^\n]*;|export[ \t]+(?:const|default|function|type|\{)[^\n]*[;={][^\n]*)$/gm,
      ' '
    )
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/?[a-zA-Z][^>]*>/g, (tag) => (/\n\s*\n/.test(tag) ? tag : ' '))
    .split(/\s+/)
    .filter(Boolean).length;
}
