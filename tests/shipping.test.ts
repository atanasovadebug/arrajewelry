import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import * as currency from '../src/lib/currency.ts';

describe('shipping options', () => {
  it('has no parcel locker option', () => {
    assert.equal('SHIPPING_COST_AUTOMAT_BGN' in currency, false);
    assert.equal('SHIPPING_COST_AUTOMAT_EUR' in currency, false);
  });

  it('charges 2.81 EUR to an office and 7.48 EUR to a personal address', () => {
    assert.equal(currency.SHIPPING_COST_OFFICE_EUR.toFixed(2), '2.81');
    assert.equal(currency.SHIPPING_COST_ADDRESS_EUR.toFixed(2), '7.48');
  });
});
