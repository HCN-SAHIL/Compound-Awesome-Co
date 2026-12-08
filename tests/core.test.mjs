import test from 'node:test';
import assert from 'node:assert/strict';

// Mirror of server-side pricing invariants for zero-dependency verification
function calculateTotals(lines, discountPaise = 0) {
  let subtotalPaise = 0;
  let taxPaise = 0;
  for (const l of lines) {
    const lineGross = (l.unitPricePaise + (l.variantDeltaPaise ?? 0)) * l.quantity;
    subtotalPaise += lineGross;
    const base = Math.round(lineGross / (1 + l.gstRateBps / 10000));
    taxPaise += lineGross - base;
  }
  const safeDiscount = Math.max(0, Math.min(discountPaise, subtotalPaise));
  const net = subtotalPaise - safeDiscount;
  const shippingPaise = net >= 199900 ? 0 : 12000;
  return { subtotalPaise, discountPaise: safeDiscount, taxPaise, shippingPaise, totalPaise: net + shippingPaise };
}

test('Server pricing computes GST-inclusive totals and free shipping threshold', () => {
  const res = calculateTotals([{ unitPricePaise: 249900, gstRateBps: 1800, quantity: 1 }]);
  assert.equal(res.subtotalPaise, 249900);
  assert.equal(res.shippingPaise, 0);
  assert.equal(res.totalPaise, 249900);
  assert.ok(res.taxPaise > 38000);
});

test('Server pricing adds flat shipping below threshold and caps discount', () => {
  const res = calculateTotals([{ unitPricePaise: 59900, gstRateBps: 1800, quantity: 1 }], 999999);
  assert.equal(res.discountPaise, 59900);
  assert.equal(res.shippingPaise, 12000);
  assert.equal(res.totalPaise, 12000);
});

test('Discounted subtotal determines whether shipping is complimentary', () => {
  const res = calculateTotals([{ unitPricePaise: 205000, gstRateBps: 1800, quantity: 1 }], 10000);
  assert.equal(res.subtotalPaise, 205000);
  assert.equal(res.shippingPaise, 12000);
  assert.equal(res.totalPaise, 207000);
});

