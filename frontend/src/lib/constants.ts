/**
 * Application-wide constants.
 */

/** Default currency used when none is specified */
export const DEFAULT_CURRENCY = 'PLN';

/** Supported currencies */
export const CURRENCIES = ['PLN', 'USD', 'EUR'] as const;

export type Currency = (typeof CURRENCIES)[number];

/** Where the footer and the reveal page send someone who wants to tip for Picko */
export const BUY_ME_A_COFFEE_URL = 'https://buymeacoffee.com/dawidhanrahan';
