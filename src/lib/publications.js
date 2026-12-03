// Display helpers for publications returned by /api-pub.

const dateFormatter = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' });

export function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : dateFormatter.format(date);
}

// Uses the server excerpt, or builds one from the content (older back-office versions).
export function excerptOf(publication, maxLength = 220) {
  if (publication.excerpt) return publication.excerpt;
  const text = (publication.content || publication.description || '').replace(/\s+/g, ' ').trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).replace(/\s+\S*$/, '')}…`;
}

// Splits the admin's plain text into paragraphs on blank lines;
// single line breaks are kept by CSS (white-space: pre-line).
export function paragraphsOf(text = '') {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
