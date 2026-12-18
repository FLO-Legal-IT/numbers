import test from 'tape';
import { convertNumberStrToNumber, convertNumberToLocaleString } from './convert.js';

// ================================
// convertNumberStrToNumber - ENGLISH
// ================================

test('convertNumberStrToNumber EN - integers', (t) => {
  t.equal(convertNumberStrToNumber('0', 'en'), 0, 'converts 0');
  t.equal(convertNumberStrToNumber('10', 'en'), 10, 'converts simple integer');
  t.equal(convertNumberStrToNumber('1000', 'en'), 1000, 'converts integer without separator');
  t.equal(convertNumberStrToNumber('1,000', 'en'), 1000, 'converts with thousands separator');
  t.equal(convertNumberStrToNumber('1,000,000', 'en'), 1000000, 'converts with multiple thousands separators');
  t.equal(convertNumberStrToNumber('1 000', 'en'), 1000, 'converts with space thousands separator');

  t.end();
});

test('convertNumberStrToNumber EN - decimals', (t) => {
  t.equal(convertNumberStrToNumber('0.5', 'en'), 0.5, 'converts decimal with leading zero');
  t.equal(convertNumberStrToNumber('1,000.25', 'en'), 1000.25, 'converts thousands + decimals');
  t.equal(convertNumberStrToNumber('1 000.25', 'en'), 1000.25, 'converts space thousands + decimals');
  t.equal(convertNumberStrToNumber('3.14', 'en'), 3.14, 'converts simple decimal');

  t.end();
});

test('convertNumberStrToNumber EN - invalid input throws', (t) => {
  t.throws(() => convertNumberStrToNumber('abc', 'en'), /Invalid number string/, 'throws on letters');
  t.throws(() => convertNumberStrToNumber('1..5', 'en'), /Invalid number string/, 'throws on double decimal');
  t.throws(() => convertNumberStrToNumber('01', 'en'), /Invalid number string/, 'throws on leading zero');

  t.end();
});

// ================================
// convertNumberStrToNumber - DUTCH
// ================================

test('convertNumberStrToNumber NL - integers', (t) => {
  t.equal(convertNumberStrToNumber('0', 'nl'), 0, 'converts 0');
  t.equal(convertNumberStrToNumber('10', 'nl'), 10, 'converts simple integer');
  t.equal(convertNumberStrToNumber('1000', 'nl'), 1000, 'converts integer without separator');
  t.equal(convertNumberStrToNumber('1.000', 'nl'), 1000, 'converts with thousands separator');
  t.equal(convertNumberStrToNumber('1.000.000', 'nl'), 1000000, 'converts with multiple thousands separators');

  t.end();
});

test('convertNumberStrToNumber NL - decimals', (t) => {
  t.equal(convertNumberStrToNumber('0,5', 'nl'), 0.5, 'converts decimal with leading zero');
  t.equal(convertNumberStrToNumber('1.000,25', 'nl'), 1000.25, 'converts thousands + decimals');
  t.equal(convertNumberStrToNumber('3,14', 'nl'), 3.14, 'converts simple decimal');

  t.end();
});

test('convertNumberStrToNumber NL - invalid input throws', (t) => {
  t.throws(() => convertNumberStrToNumber('abc', 'nl'), /Invalid number string/, 'throws on letters');
  t.throws(() => convertNumberStrToNumber('1,,5', 'nl'), /Invalid number string/, 'throws on double decimal');
  t.throws(() => convertNumberStrToNumber('01', 'nl'), /Invalid number string/, 'throws on leading zero');

  t.end();
});

// ================================
// convertNumberStrToNumber - FRENCH
// ================================

test('convertNumberStrToNumber FR - integers', (t) => {
  t.equal(convertNumberStrToNumber('0', 'fr'), 0, 'converts 0');
  t.equal(convertNumberStrToNumber('1.000', 'fr'), 1000, 'converts with dot thousands separator');
  t.equal(convertNumberStrToNumber('1 000', 'fr'), 1000, 'converts with space thousands separator');

  t.end();
});

test('convertNumberStrToNumber FR - decimals', (t) => {
  t.equal(convertNumberStrToNumber('0,5', 'fr'), 0.5, 'converts decimal with leading zero');
  t.equal(convertNumberStrToNumber('1 000,25', 'fr'), 1000.25, 'converts space thousands + decimals');

  t.end();
});

// ================================
// convertNumberToLocaleString - ENGLISH
// ================================

test('convertNumberToLocaleString EN - integers', (t) => {
  t.equal(convertNumberToLocaleString(0, 'en'), '0', 'formats 0');
  t.equal(convertNumberToLocaleString(1000, 'en'), '1,000', 'formats with thousands separator');
  t.equal(convertNumberToLocaleString(1000000, 'en'), '1,000,000', 'formats millions');

  t.end();
});

test('convertNumberToLocaleString EN - decimals', (t) => {
  t.equal(convertNumberToLocaleString(0.5, 'en'), '0.50', 'formats decimal with default 2 places');
  t.equal(convertNumberToLocaleString(1000.25, 'en'), '1,000.25', 'formats thousands + decimals');
  t.equal(convertNumberToLocaleString(3.14159, 'en', 4), '3.1416', 'formats with custom decimal places');

  t.end();
});

// ================================
// convertNumberToLocaleString - DUTCH
// ================================

test('convertNumberToLocaleString NL - integers', (t) => {
  t.equal(convertNumberToLocaleString(0, 'nl'), '0', 'formats 0');
  t.equal(convertNumberToLocaleString(1000, 'nl'), '1.000', 'formats with thousands separator');

  t.end();
});

test('convertNumberToLocaleString NL - decimals', (t) => {
  t.equal(convertNumberToLocaleString(0.5, 'nl'), '0,50', 'formats decimal with default 2 places');
  t.equal(convertNumberToLocaleString(1000.25, 'nl'), '1.000,25', 'formats thousands + decimals');

  t.end();
});

// ================================
// convertNumberToLocaleString - FRENCH
// ================================

test('convertNumberToLocaleString FR - integers', (t) => {
  t.equal(convertNumberToLocaleString(0, 'fr'), '0', 'formats 0');

  t.end();
});

test('convertNumberToLocaleString FR - decimals', (t) => {
  t.equal(convertNumberToLocaleString(0.5, 'fr'), '0,50', 'formats decimal with default 2 places');

  t.end();
});

// ================================
// convertNumberToLocaleString - SMALL NUMBERS
// ================================

test('convertNumberToLocaleString - three significant digits below 1', (t) => {
  t.equal(convertNumberToLocaleString(0.00004, 'nl'), '0,00004', 'does not round a small ratio to 0,00');
  t.equal(convertNumberToLocaleString(2 / 43210, 'nl'), '0,0000463', 'keeps three significant digits');
  t.equal(convertNumberToLocaleString(0.0347, 'nl'), '0,0347', 'keeps 0,0347');
  t.equal(convertNumberToLocaleString(0.12345, 'nl'), '0,123', 'rounds to three significant digits');
  t.equal(convertNumberToLocaleString(0.00004, 'en'), '0.00004', 'works for EN');
  t.equal(convertNumberToLocaleString(0.00004, 'fr'), '0,00004', 'works for FR');
  t.equal(convertNumberToLocaleString(-0.00004, 'nl'), '-0,00004', 'works for a negative number');

  t.end();
});

test('convertNumberToLocaleString - decimalPlaces stays the minimum below 1', (t) => {
  t.equal(convertNumberToLocaleString(0.1, 'nl'), '0,10', 'keeps two decimals');
  t.equal(convertNumberToLocaleString(0.9999, 'nl'), '1,00', 'rounds up to 1 with two decimals');
  t.equal(convertNumberToLocaleString(0.5, 'nl', 4), '0,5000', 'keeps custom decimal places');

  t.end();
});

test('convertNumberToLocaleString - no extra decimals from 1 upwards', (t) => {
  t.equal(convertNumberToLocaleString(1.23456, 'nl'), '1,23', 'formats 1,23');
  t.equal(convertNumberToLocaleString(69.8234, 'nl'), '69,82', 'formats 69,82');
  t.equal(convertNumberToLocaleString(1234567.891, 'nl'), '1.234.567,89', 'does not round a large number');

  t.end();
});

test('convertNumberToLocaleString - does not show the rounding error of a calculation', (t) => {
  t.equal(convertNumberToLocaleString(0.1 + 0.2 - 0.3, 'nl'), '0,00', 'shows 0,00 for 5.55e-17');

  t.end();
});

test('convertNumberToLocaleString - the result can be converted back', (t) => {
  t.equal(convertNumberStrToNumber(convertNumberToLocaleString(0.00004, 'nl'), 'nl'), 0.00004, 'converts a small ratio');

  t.end();
});
