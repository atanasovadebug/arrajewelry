import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getProductSubcategories } from '../src/lib/productCategories.ts';
import { getEffectiveVariantSizes } from '../src/lib/productVariants.ts';

describe('pendant categories', () => {
  for (const category of ['silver', 'moissanite']) {
    it(`offers pendants in ${category}`, () => {
      assert.equal(getProductSubcategories(category).some(sub => sub.value === 'pendants'), true);
    });
  }

  it('does not offer pendants in handmade', () => {
    assert.equal(getProductSubcategories('handmade').some(sub => sub.value === 'pendants'), false);
  });

  it('tracks pendant stock by color without requiring a size', () => {
    assert.deepEqual(getEffectiveVariantSizes('pendants', [], ['silver']), ['one-size']);
    assert.deepEqual(getEffectiveVariantSizes('pendants', [], []), []);
  });
});