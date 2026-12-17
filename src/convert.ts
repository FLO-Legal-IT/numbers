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

export function convertNumberToLocaleString(number: number, language: SupportedLanguage, decimalPlaces = 2) {
  if (!Number.isInteger(number)) {
    return number.toLocaleString(getLocaleCode(language), {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces
    });
  } else {
    return number.toLocaleString(getLocaleCode(language));
  }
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
