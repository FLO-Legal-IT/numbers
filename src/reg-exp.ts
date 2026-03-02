export interface NumberRegExpOptions {
  useThousandsSeparator: boolean;
  allowDecimalSeparator: boolean;
  thousandsSeparator?: ',' | '.' | ' ';
  decimalSeparator?: '.' | ',';
}

/**
 * Returns a regex that accepts any possible string representation of a positive floating
 * point number for the given language including '0'.
 * The regex does not accept power notations.
 * Negative numbers are optional.
 *
 * Examples NL:
 * 0
 * 0,5
 * 1.000
 * 1.000,25
 *
 * Examples EN:
 * 0
 * 0.5
 * 1,000
 * 1,000.25
 */
export function getNumberRegExp(
  language: 'nl' | 'en' | 'fr',
  includeNegativeNumbers: boolean = false,
  allowEmpty: boolean = true
) {
  const variants: string[] = [];

  const baseOptions: NumberRegExpOptions = {
    useThousandsSeparator: true,
    allowDecimalSeparator: true
  };

  if (language === 'en') {
    // English formatting (1,000.50)
    variants.push(buildNumberPattern({ ...baseOptions, thousandsSeparator: ',', decimalSeparator: '.' }));

    // International formatting with space (1 000.50)
    variants.push(buildNumberPattern({ ...baseOptions, thousandsSeparator: ' ', decimalSeparator: '.' }));

    // Without thousands separator (1000.50)
    variants.push(buildNumberPattern({ ...baseOptions, useThousandsSeparator: false, decimalSeparator: '.' }));
  } else {
    // Dutch / French formatting (1.000,50)
    variants.push(buildNumberPattern({ ...baseOptions, thousandsSeparator: '.', decimalSeparator: ',' }));

    // International formatting with space (1 000,50)
    variants.push(buildNumberPattern({ ...baseOptions, thousandsSeparator: ' ', decimalSeparator: ',' }));

    // Without thousands separator (1000,50)
    variants.push(buildNumberPattern({ ...baseOptions, useThousandsSeparator: false, decimalSeparator: ',' }));
  }

  // Combine all allowed variants
  let pattern = variants.join('|');

  // Optionally allow empty string
  if (allowEmpty) {
    pattern += '|';
  }

  // Optionally allow negative numbers
  if (includeNegativeNumbers) {
    pattern = `-?(?:${pattern})`;
  }

  // Add start and end anchors
  return new RegExp(`^(?:${pattern})$`);
}

/**
 * Builds a regex fragment for a single number formatting configuration.
 *
 * Integer part:
 * - Allows '0'
 * - Prevents leading zeros like '01'
 * - Allows properly grouped thousands if enabled
 *
 * Fraction part:
 * - Optional
 * - Decimal separator followed by one or more digits
 */
function buildNumberPattern(options: NumberRegExpOptions): string {
  let integerPart = '';

  if (options.useThousandsSeparator && options.thousandsSeparator) {
    // first digit is 1-9 (unless number is exactly 0)
    // then maximum two digits (first group)
    // followed by one or more groups of 3 digits
    // preceded by the thousands separator
    switch (options.thousandsSeparator) {
      case '.':
        integerPart = '(0|[1-9]\\d{0,2}(?:\\.\\d{3})+|[1-9]\\d*)';
        break;

      case ',':
        integerPart = '(0|[1-9]\\d{0,2}(?:,\\d{3})+|[1-9]\\d*)';
        break;

      case ' ':
        integerPart = '(0|[1-9]\\d{0,2}(?:\\s\\d{3})+|[1-9]\\d*)';
        break;
    }
  } else {
    // no thousands separator
    // first position cannot be 0 unless number is exactly 0
    // remaining positions can be any digit
    integerPart = '(0|[1-9]\\d*)';
  }

  let fractionPart = '';

  if (options.allowDecimalSeparator && options.decimalSeparator) {
    // optional fraction group
    // decimal separator followed by one or more digits
    switch (options.decimalSeparator) {
      case '.':
        fractionPart = '(?:\\.\\d+)?';
        break;

      case ',':
        fractionPart = '(?:,\\d+)?';
        break;
    }
  }

  return integerPart + fractionPart;
}
