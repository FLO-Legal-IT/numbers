# numbers

TypeScript utility library for number handling.

## Installation

```bash
npm install @flolegal-it/numbers
```

## Regex utilities

```typescript
import { getNumberRegExp } from '@flolegal-it/numbers';

// English format (1,000.25)
const enRegex = getNumberRegExp('en');
enRegex.test('1,000.25'); // true
enRegex.test('0.5');      // true

// Dutch/French format (1.000,25)
const nlRegex = getNumberRegExp('nl');
nlRegex.test('1.000,25'); // true
nlRegex.test('0,5');      // true

// Allow negative numbers
const negRegex = getNumberRegExp('en', true);
negRegex.test('-1,000.25'); // true

// Disallow empty string
const strictRegex = getNumberRegExp('en', false, false);
strictRegex.test(''); // false
```

## Formula utilities

```typescript
import { validateFormula, getUsedVars, evalFormula } from '@flolegal-it/numbers';

// Validate a formula against allowed variables
const errors = validateFormula('a + b * 2', ['a', 'b']);
// [] (no errors)

// Get variables used in a formula
const vars = getUsedVars('a + b * 2');
// ['a', 'b']

// Evaluate a formula with a variable scope
const result = evalFormula('a + b * 2', { a: 1, b: 3 });
// 7
```

## API

### `getNumberRegExp(language, includeNegativeNumbers?, allowEmpty?)`

Returns a `RegExp` that validates number strings for the given locale.

| Parameter | Type | Default | Description |
|---|---|---|---|
| `language` | `'nl' \| 'en' \| 'fr'` | — | Locale for number formatting |
| `includeNegativeNumbers` | `boolean` | `false` | Allow negative numbers |
| `allowEmpty` | `boolean` | `true` | Allow empty string |

### `validateFormula(expr, allowedVars)`

Returns an array of error messages. Empty array means the formula is valid.

| Parameter | Type | Description |
|---|---|---|
| `expr` | `string` | Math expression to validate |
| `allowedVars` | `string[]` | Variable names allowed in the expression |

### `getUsedVars(expr)`

Returns an array of variable names found in the expression, or an empty array if parsing fails.

### `evalFormula(expression, scope)`

Evaluates a math expression with the given variable scope and returns the numeric result. Validate the formula first with `validateFormula`.

### `convertNumberToLocaleString(number, language, decimalPlaces?)`

Formats a number for display. An integer gets no decimals.

| Parameter | Type | Default | Description |
|---|---|---|---|
| `number` | `number` | — | The number to format |
| `language` | `'nl' \| 'en' \| 'fr'` | — | Locale for number formatting |
| `decimalPlaces` | `number` | `2` | Number of decimals. Between -1 and 1 this is a minimum: the number gets more decimals (up to 10) when needed to show three significant digits |

```typescript
convertNumberToLocaleString(1234.5678, 'nl'); // '1.234,57'
convertNumberToLocaleString(0.5, 'nl');       // '0,50'
convertNumberToLocaleString(0.00004, 'nl');   // '0,00004'
```

## Module formats

This package ships both CommonJS and ESM builds. The correct format is selected automatically based on your project's module system via the `exports` field in `package.json`.

---

## Notes for internal contributers
This repo is published as a *public* npm package. When publishing a new version, use `npm publish --access public`.
Don't forget to bump the version number!
```
  npm version patch   # 1.0.0 → 1.0.1                                                                                                                                                                                                                                                                                                           
  npm version minor   # 1.0.0 → 1.1.0                                                                                                                                                                                                                                                                                                           
  npm version major   # 1.0.0 → 2.0.0

```
