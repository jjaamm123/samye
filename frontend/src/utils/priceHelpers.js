/**
 * Safely extract a numeric amount from a price field that may be:
 *   a) a nested object  { amount: 1200, displayType: 'exact' }
 *   b) a flat number    1200
 *   c) undefined / null
 */
export function getPriceAmount(price) {
  if (price === null || price === undefined) return 0;
  if (typeof price === 'object') return Number(price?.amount ?? 0);
  return Number(price ?? 0);
}

/**
 * Returns the displayType for a price.
 * Possible values: 'por' | 'starting_from' | 'exact'
 */
export function getPriceDisplayType(price, fallback = 'starting_from') {
  if (price == null) return 'por';
  if (typeof price === 'object') return price?.displayType ?? fallback;
  return fallback;
}

/**
 * Returns true if this price should NOT produce a hard numeric total.
 */
export function isBespokePrice(price) {
  const dt = getPriceDisplayType(price, 'exact');
  return dt === 'por' || dt === 'starting_from';
}
