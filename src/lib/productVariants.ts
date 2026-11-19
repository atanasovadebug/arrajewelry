const SIZE_REQUIRED_SUBCATEGORIES = new Set(['rings', 'bracelets', 'necklaces']);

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
