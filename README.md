# numbers

TypeScript utility library for generating regex patterns that validate number strings in different locale formats (NL, EN, FR). Handles thousands separators, decimal separators, negative numbers, and empty string allowance.

## Installation

```bash
npm install @flo-legal-it/numbers
```

## Usage

```typescript
import { getNumberRegExp } from 'numbers';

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

## API

### `getNumberRegExp(language, includeNegativeNumbers?, allowEmpty?)`

Returns a `RegExp` that validates number strings for the given locale.

| Parameter | Type | Default | Description |
|---|---|---|---|
| `language` | `'nl' \| 'en' \| 'fr'` | — | Locale for number formatting |
| `includeNegativeNumbers` | `boolean` | `false` | Allow negative numbers |
| `allowEmpty` | `boolean` | `true` | Allow empty string |

---

## Notes for internal contributers
This repo is published as a *public* npm package. When publishing a new version, use `npm publish --access public`
