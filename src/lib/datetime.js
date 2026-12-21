import { format } from 'date-fns';

/**
 * formatDate
 */

export function formatDate(date, pattern = 'PPP') {
  return format(new Date(date), pattern);
}

/**
 * getUpdatedDate
 * Returns the formatted modified date only when it falls on a different
 * calendar day than the published date (WordPress bumps `modified` on every
 * save, so an exact timestamp comparison would flag almost every post).
 */

export function getUpdatedDate(date, modified, pattern = 'MMMM dd, yyyy') {
  if (!date || !modified) return null;
  const published = new Date(date);
  const updated = new Date(modified);
  if (Number.isNaN(published.getTime()) || Number.isNaN(updated.getTime())) return null;
  if (updated <= published) return null;

  const publishedDay = format(published, pattern);
  const updatedDay = format(updated, pattern);
  return publishedDay === updatedDay ? null : updatedDay;
}

/**
 * sortObjectsByDate
 */

export function sortObjectsByDate(array, { key = 'date' } = {}) {
  return array.sort((a, b) => new Date(b[key]) - new Date(a[key]));
}
