/**
 * Sorts construction updates or dated records in reverse chronological order (newest first).
 */
export function sortUpdatesDesc(items = []) {
  if (!Array.isArray(items)) return [];
  return [...items].sort((a, b) => {
    const timeA = Date.parse(a?.date || '');
    const timeB = Date.parse(b?.date || '');
    if (Number.isNaN(timeA) && Number.isNaN(timeB)) return 0;
    if (Number.isNaN(timeA)) return 1;
    if (Number.isNaN(timeB)) return -1;
    return timeB - timeA;
  });
}
