import test from 'tape';
import { getNumberRegExp as getNumberRegExp } from './reg-exp.js';

// ================================
// ENGLISH TESTS
// ================================

test('EN - valid numbers', (t) => {
  const regex = getNumberRegExp('en');

  t.ok(regex.test('0'), 'accepts 0');
  t.ok(regex.test('0.5'), 'accepts decimal with leading zero');
  t.ok(regex.test('10'), 'accepts integer');
  t.ok(regex.test('1000'), 'accepts integer without separator');
  t.ok(regex.test('1,000'), 'accepts thousands separator');
  t.ok(regex.test('1,000.25'), 'accepts thousands + decimals');
  t.ok(regex.test('1 000.25'), 'accepts space thousands separator');

  t.end();
});

test('EN - invalid numbers', (t) => {
  const regex = getNumberRegExp('en');

  t.notOk(regex.test('01'), 'rejects leading zero');
  t.notOk(regex.test('00'), 'rejects double zero');
  t.notOk(regex.test('00.5'), 'rejects invalid leading zeros');
  t.notOk(regex.test('1,00,000'), 'rejects wrong grouping');
  t.notOk(regex.test('1..5'), 'rejects double decimal');
  t.notOk(regex.test('abc'), 'rejects letters');

  t.end();
});

// ================================
// DUTCH TESTS
// ================================

test('NL - valid numbers', (t) => {
  const regex = getNumberRegExp('nl');

  t.ok(regex.test('0'), 'accepts 0');
  t.ok(regex.test('0,5'), 'accepts decimal with leading zero');
  t.ok(regex.test('10'), 'accepts integer');
  t.ok(regex.test('1000'), 'accepts integer without separator');
  t.ok(regex.test('1.000'), 'accepts thousands separator');
  t.ok(regex.test('1.000,25'), 'accepts thousands + decimals');
  t.ok(regex.test('1 000,25'), 'accepts space thousands separator');

  t.end();
});

test('NL - invalid numbers', (t) => {
  const regex = getNumberRegExp('nl');

  t.notOk(regex.test('01'), 'rejects leading zero');
  t.notOk(regex.test('00'), 'rejects double zero');
  t.notOk(regex.test('00,5'), 'rejects invalid leading zeros');
  t.notOk(regex.test('1.00.000'), 'rejects wrong grouping');
  t.notOk(regex.test('1,,5'), 'rejects double decimal');
  t.notOk(regex.test('abc'), 'rejects letters');

  t.end();
});

// ================================
// NEGATIVE NUMBERS
// ================================

test('Negative numbers enabled', (t) => {
  const regex = getNumberRegExp('en', true);

  t.ok(regex.test('-1'), 'accepts negative integer');
  t.ok(regex.test('-1.5'), 'accepts negative decimal');
  t.ok(regex.test('-1,000.25'), 'accepts negative thousands');

  t.end();
});

test('Negative numbers disabled', (t) => {
  const regex = getNumberRegExp('en', false);

  t.notOk(regex.test('-1'), 'rejects negative when disabled');

  t.end();
});

// ================================
// EMPTY STRING
// ================================

test('Empty string allowed', (t) => {
  const regex = getNumberRegExp('en', false, true);

  t.ok(regex.test(''), 'accepts empty string');

  t.end();
});

test('Empty string not allowed', (t) => {
  const regex = getNumberRegExp('en', false, false);

  t.notOk(regex.test(''), 'rejects empty string');

  t.end();
});
