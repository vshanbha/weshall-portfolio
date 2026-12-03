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
 * Count prose words in an article body. Excludes HTML/SVG tags, fenced code,
 * MDX module lines and HTML comments; tag matching stays on one line so a
 * stray '<' in prose cannot swallow later paragraphs.
 */
export function countWords(body: string | undefined): number {
  return (body ?? '')
    .replace(/^```[\s\S]*?^```/gm, ' ')
    .replace(/^(import|export)\s.*$/gm, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/?[a-zA-Z][^>]*?>/gs, (tag) => (/\n\s*\n/.test(tag) ? tag : ' '))
    .split(/\s+/)
    .filter(Boolean).length;
}
