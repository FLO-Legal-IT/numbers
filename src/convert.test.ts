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
