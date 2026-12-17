import test from 'tape';
import { validateFormula, getUsedVars, evalFormula } from './formula.js';

// =====================================================================
// evalFormula
// =====================================================================

test('evalFormula: basic addition', (t) => {
  t.equal(evalFormula('2 + 3', {}), 5);
  t.end();
});

test('evalFormula: basic subtraction', (t) => {
  t.equal(evalFormula('10 - 4', {}), 6);
  t.end();
});

test('evalFormula: basic multiplication', (t) => {
  t.equal(evalFormula('3 * 7', {}), 21);
  t.end();
});

test('evalFormula: basic division', (t) => {
  t.equal(evalFormula('20 / 4', {}), 5);
  t.end();
});

test('evalFormula: combined operations with precedence', (t) => {
  t.equal(evalFormula('2 + 3 * 4', {}), 14);
  t.end();
});

test('evalFormula: parentheses override precedence', (t) => {
  t.equal(evalFormula('(2 + 3) * 4', {}), 20);
  t.end();
});

test('evalFormula: uses variables from scope', (t) => {
  t.equal(evalFormula('a + b', { a: 10, b: 5 }), 15);
  t.end();
});

test('evalFormula: complex expression with variables', (t) => {
  t.equal(evalFormula('(a + b) * c / d', { a: 2, b: 3, c: 10, d: 5 }), 10);
  t.end();
});

test('evalFormula: decimal numbers', (t) => {
  t.equal(evalFormula('1.5 + 2.5', {}), 4);
  t.end();
});

// =====================================================================
// validateFormula
// =====================================================================

test('validateFormula: valid expression with allowed vars returns no errors', (t) => {
  const errors = validateFormula('a + b * c', ['a', 'b', 'c']);
  t.deepEqual(errors, []);
  t.end();
});

test('validateFormula: unknown variable returns error', (t) => {
  const errors = validateFormula('a + x', ['a', 'b']);
  t.equal(errors.length, 1);
  t.true(errors[0].includes('x'));
  t.end();
});

test('validateFormula: multiple unknown variables return multiple errors', (t) => {
  const errors = validateFormula('x + y', ['a']);
  t.equal(errors.length, 2);
  t.end();
});

test('validateFormula: invalid operator returns error', (t) => {
  const errors = validateFormula('a ^ b', ['a', 'b']);
  t.equal(errors.length, 1);
  t.true(errors[0].includes('^'));
  t.end();
});

test('validateFormula: allowed operators do not produce errors', (t) => {
  const errors = validateFormula('a + b - c * d / e', ['a', 'b', 'c', 'd', 'e']);
  t.deepEqual(errors, []);
  t.end();
});

test('validateFormula: syntax error returns error message', (t) => {
  const errors = validateFormula('a +', ['a']);
  t.true(errors.length > 0);
  t.end();
});

test('validateFormula: expression without variables returns no errors', (t) => {
  const errors = validateFormula('2 + 3', []);
  t.deepEqual(errors, []);
  t.end();
});

test('validateFormula: empty expression is accepted by mathjs (parses to undefined)', (t) => {
  const errors = validateFormula('', []);
  t.deepEqual(errors, []);
  t.end();
});

// =====================================================================
// getUsedVars
// =====================================================================

test('getUsedVars: returns variables used in expression', (t) => {
  const vars = getUsedVars('a + b * c');
  t.deepEqual(vars.sort(), ['a', 'b', 'c']);
  t.end();
});

test('getUsedVars: returns empty array for expression without variables', (t) => {
  const vars = getUsedVars('2 + 3');
  t.deepEqual(vars, []);
  t.end();
});

test('getUsedVars: returns empty array for unparseable expression', (t) => {
  const vars = getUsedVars('a +');
  t.deepEqual(vars, []);
  t.end();
});

test('getUsedVars: duplicate variable appears multiple times', (t) => {
  const vars = getUsedVars('a + a');
  t.equal(vars.length, 2);
  t.equal(vars[0], 'a');
  t.end();
});

test('getUsedVars: handles parenthesized expressions', (t) => {
  const vars = getUsedVars('(x + y) * z');
  t.deepEqual(vars.sort(), ['x', 'y', 'z']);
  t.end();
});
