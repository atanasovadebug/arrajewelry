const SIZE_REQUIRED_SUBCATEGORIES = new Set(['rings', 'bracelets', 'necklaces']);

/**
 * Size choices offered in the admin product form, per subcategory. Customers
 * only ever see the sizes that actually have stock configured for a product.
 */
const SIZE_OPTIONS: Record<string, string[]> = {
  rings: ['3', '4', '4.5', '5', '5.5', '6', '6.5', '7', '7.5', '8', '9', '10'],
  necklaces: ['35', '35.5', '36', '36.5', '37', '38', '39', '40', '41', '42', '43', '44', '45'],
  bracelets: ['14', '15', '15.5', '16', '16.5', '17', '18', '19', '20', '21'],
  earrings: ['S', 'M'],
};

export function getVariantSizeOptions(subcategory: string): string[] {
  return SIZE_OPTIONS[subcategory] ?? [];
}

/**
 * Earrings may be sold either by S/M size or by color alone. Color-only
 * products use the existing hidden one-size variant so stock remains tracked
 * without asking the customer to choose a size.
 */
export function getEffectiveVariantSizes(
  subcategory: string,
  selectedSizes: string[],
  selectedTypes: string[],
): string[] {
  if (selectedTypes.length === 0) return [];
  if (SIZE_REQUIRED_SUBCATEGORIES.has(subcategory)) return selectedSizes;
  if (subcategory === 'earrings' && selectedSizes.length > 0) return selectedSizes;
  return ['one-size'];
}
