import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getEffectiveVariantSizes } from '../src/lib/productVariants.ts';

describe('getEffectiveVariantSizes', () => {
  it('uses a hidden one-size variant for earrings without S/M sizes', () => {
    assert.deepEqual(getEffectiveVariantSizes('earrings', [], ['silver']), ['one-size']);
  });

  it('keeps S/M optional and uses only the selected earring sizes', () => {
    assert.deepEqual(getEffectiveVariantSizes('earrings', ['S'], ['silver', 'gold']), ['S']);
    assert.deepEqual(getEffectiveVariantSizes('earrings', ['S', 'M'], ['silver']), ['S', 'M']);
  });

  it('does not create variants for earrings without a selected color', () => {
    assert.deepEqual(getEffectiveVariantSizes('earrings', [], []), []);
  });

  it('still requires explicit sizes for rings, bracelets, and necklaces', () => {
    assert.deepEqual(getEffectiveVariantSizes('rings', [], ['silver']), []);
    assert.deepEqual(getEffectiveVariantSizes('bracelets', [], ['silver']), []);
    assert.deepEqual(getEffectiveVariantSizes('necklaces', [], ['silver']), []);
  });
});
