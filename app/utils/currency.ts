/**
 * Currency formatting utilities for Zambian Kwacha (ZMW)
 */

export const CURRENCY_CODE = 'ZMW';
export const CURRENCY_SYMBOL = 'K';

/**
 * Format a number as Zambian Kwacha.
 * @example formatPrice(350) → "K 350.00"
 */
export function formatPrice(amount: number): string {
    return `${CURRENCY_SYMBOL} ${amount.toFixed(2)}`;
}
