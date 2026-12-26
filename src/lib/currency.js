/**
 * Currency formatting helper for Pakistani Rupees (PKR).
 * Always formats whole numbers as `Rs. 5,000`.
 */
export function formatPKR(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return 'Rs. 0';
  return `Rs. ${Math.round(num).toLocaleString('en-US')}`;
}
