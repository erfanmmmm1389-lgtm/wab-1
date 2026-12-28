/**
 * Formats a number with thousands separators and appends تومان
 */
export function formatPrice(amount: number, usePersianDigits = true): string {
  const formattedNumber = new Intl.NumberFormat('fa-IR').format(amount);
  if (!usePersianDigits) {
    return `${amount.toLocaleString('en-US')} تومان`;
  }
  return `${formattedNumber} تومان`;
}

/**
 * Converts English digits in a string or number to Persian digits
 */
export function toPersianDigits(input: string | number): string {
  const str = String(input);
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/[0-9]/g, (w) => persianDigits[+w]);
}

/**
 * Calculates discount amount in Toman
 */
export function calculateSavings(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return oldPrice - price;
}
