/** Trim text for a search snippet: whole words only, at most `max` characters. */
export function snippet(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—-]+$/, '') + '…';
}

/** Format a ZAR amount as `R749` (no decimals for whole rand). */
export function formatPrice(amount: number): string {
  return `R${amount.toLocaleString('en-US')}`;
}
