import { numberToWordsIndian } from "./formatters.js";

/**
 * calculateItemTotals(item)
 * For one line item: computes amount, CGST, SGST, total.
 * GST is split equally into CGST + SGST (intra-state).
 */
export function calculateItemTotals(item) {
  const amount = Number(item.qty) * Number(item.rate);
  const gstAmount = (amount * Number(item.gstRate)) / 100;
  const cgst = gstAmount / 2;
  const sgst = gstAmount / 2;
  const total = amount + cgst + sgst;

  return {
    ...item,
    amount: round2(amount),
    cgst: round2(cgst),
    sgst: round2(sgst),
    total: round2(total),
  };
}

/**
 * calculateInvoiceTotals(invoice)
 * Returns a new invoice with per-item totals + grand totals filled.
 */
export function calculateInvoiceTotals(invoice) {
  const itemsWithTotals = invoice.items.map(calculateItemTotals);

  const amount = sumBy(itemsWithTotals, "amount");
  const cgst = sumBy(itemsWithTotals, "cgst");
  const sgst = sumBy(itemsWithTotals, "sgst");
  const total = sumBy(itemsWithTotals, "total");

  return {
    ...invoice,
    items: itemsWithTotals,
    totals: {
      amount: round2(amount),
      cgst: round2(cgst),
      sgst: round2(sgst),
      total: round2(total),
      paid: 0,
      inWords: numberToWordsIndian(Math.round(total)),
    },
  };
}

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function sumBy(arr, key) {
  return arr.reduce((acc, x) => acc + (Number(x[key]) || 0), 0);
}
