/**
 * Escapes user input before insertion into HTML.
 *
 * @param value - The untrusted text to escape.
 * @returns The escaped text, safe for insertion into HTML text content.
 */
export function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/**
 * Formats elapsed seconds as minutes and seconds.
 *
 * @param seconds - The elapsed time in whole seconds.
 * @returns The formatted time in MM:SS format.
 */
export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}
