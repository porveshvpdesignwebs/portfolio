const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '`': '&#96;',
};

/**
 * Escapes all HTML-significant characters before inserting user input into email markup.
 */
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"'`]/g, (char) => HTML_ESCAPE_MAP[char]);
}

/**
 * Strips CR/LF and control characters from single-line header values (e.g., subject).
 */
export function sanitizeHeaderValue(value, maxLength = 120) {
  return String(value ?? '')
    .replace(/[\r\n\t\x00-\x1F\x7F]+/g, ' ')
    .trim()
    .slice(0, maxLength);
}
