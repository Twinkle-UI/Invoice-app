/**
 * formatINR(n) → "₹2,44,260.00"
 */
export function formatINR(n) {
  const num = Number(n) || 0;
  return (
    "₹" +
    num.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

/**
 * formatINRShort(n) → "₹2,44,260"
 */
export function formatINRShort(n) {
  const num = Number(n) || 0;
  return "₹" + num.toLocaleString("en-IN");
}

/**
 * formatDate(date) → "Apr 17, 2026"
 */
export function formatDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * toDateInputValue(date) → "2026-04-17"
 * For <input type="date">
 */
export function toDateInputValue(date = new Date()) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * fromDateInputValue("2026-04-17") → "Apr 17, 2026"
 */
export function fromDateInputValue(value) {
  if (!value) return "";
  const date = new Date(value);
  return formatDate(date);
}

/**
 * numberToWordsIndian(num)
 * 244260 → "TWO LAKH FORTY FOUR THOUSAND TWO HUNDRED SIXTY RUPEES ONLY"
 */
export function numberToWordsIndian(num) {
  if (num === 0) return "ZERO RUPEES ONLY";

  const ones = [
    "", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT",
    "NINE", "TEN", "ELEVEN", "TWELVE", "THIRTEEN", "FOURTEEN", "FIFTEEN",
    "SIXTEEN", "SEVENTEEN", "EIGHTEEN", "NINETEEN",
  ];
  const tens = [
    "", "", "TWENTY", "THIRTY", "FORTY", "FIFTY", "SIXTY", "SEVENTY",
    "EIGHTY", "NINETY",
  ];

  const twoDigits = (n) => {
    if (n < 20) return ones[n];
    return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
  };

  const threeDigits = (n) => {
    let str = "";
    if (n >= 100) {
      str += ones[Math.floor(n / 100)] + " HUNDRED";
      n %= 100;
      if (n) str += " ";
    }
    if (n) str += twoDigits(n);
    return str;
  };

  const rounded = Math.floor(num);
  let result = "";

  const crore = Math.floor(rounded / 10000000);
  const lakh = Math.floor((rounded % 10000000) / 100000);
  const thousand = Math.floor((rounded % 100000) / 1000);
  const remainder = rounded % 1000;

  if (crore) result += twoDigits(crore) + " CRORE ";
  if (lakh) result += twoDigits(lakh) + " LAKH ";
  if (thousand) result += twoDigits(thousand) + " THOUSAND ";
  if (remainder) result += threeDigits(remainder);

  return result.trim() + " RUPEES ONLY";
}
