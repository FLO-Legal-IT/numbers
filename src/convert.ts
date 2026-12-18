import { getNumberRegExp } from './reg-exp.js';

export type SupportedLanguage = 'nl' | 'en' | 'fr';

/**
 * Answer for question of type number are return in our forms
 * are strings that have been checked to have a valid formatting
 * This includes the possibility of language specific thousands separators
 * and decimal separators
 *
 * We convert them here to numbers (integer when no decimal separator is
 * found, float otherwise)
 */
export function convertNumberStrToNumber(str: string, language: SupportedLanguage): number {
  const regExp = getNumberRegExp(language);
  if (!regExp.test(str)) {
    throw new Error(`Invalid number string "${str}" for language "${language}"`);
  }
  // OK, we have a correctly formatted number
  // now we need to remove the (optional) thousand separators
  // and check if we have a decimal fraction
  let hasDecimalSeparator = false;
  if (language === 'en') {
    str = str.replace(/,/g, '');
    str = str.replace(/\s/g, '');
    if (str.indexOf('.') !== -1) {
      hasDecimalSeparator = true;
    }
  } else {
    str = str.replace(/\./g, '');
    str = str.replace(/\s/g, '');
    if (str.indexOf(',') !== -1) {
      hasDecimalSeparator = true;
      // we should replace the comma with a dot,
      // because that is what parseFloat expects
      str = str.replace(',', '.');
    }
  }
  if (hasDecimalSeparator) {
    return parseFloat(str);
  } else {
    return Number.parseInt(str, 10);
  }
}

/**
 * Number of significant digits we keep for a number between -1 and 1
 */
const SIGNIFICANT_DIGITS = 3;

/**
 * Upper limit for the extra decimals of a small number. Without it, the rounding
 * error of a calculation would show up: 0.1 + 0.2 - 0.3 is not 0 but 5.55e-17.
 */
const MAX_EXTRA_DECIMAL_PLACES = 10;

/**
 * Formats a number for display. An integer gets no decimals, any other number gets
 * the given number of decimal places.
 *
 * A number between -1 and 1 gets more decimals when that is needed to show three
 * significant digits, so a small ratio does not end up as 0.00. Trailing zeros
 * beyond decimalPlaces are left out: 0.5 becomes 0.50, and 0.00004 becomes 0.00004.
 */
export function convertNumberToLocaleString(number: number, language: SupportedLanguage, decimalPlaces = 2) {
  if (!Number.isInteger(number)) {
    return number.toLocaleString(getLocaleCode(language), {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: Math.max(decimalPlaces, decimalPlacesForSmallNumber(number))
    });
  } else {
    return number.toLocaleString(getLocaleCode(language));
  }
}

/**
 * Number of decimals needed to show the significant digits of a number between
 * -1 and 1. Returns 0 for all other numbers.
 */
function decimalPlacesForSmallNumber(number: number): number {
  if (!(Math.abs(number) < 1)) {
    return 0;
  }
  // the exponent is the position of the first significant digit: 0.0347 is 3.47e-2
  const exponent = Number(number.toExponential().split('e')[1]);
  return Math.min(SIGNIFICANT_DIGITS - 1 - exponent, MAX_EXTRA_DECIMAL_PLACES);
}

function getLocaleCode(language: SupportedLanguage) {
  switch (language) {
    case 'en':
      return 'en-GB';
    case 'nl':
      return 'nl-NL';
    case 'fr':
      return 'fr-FR';
    default:
      throw new Error(`Unsupported language "${language}"`);
  }
}
