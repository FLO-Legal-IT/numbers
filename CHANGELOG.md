# Changelog

## 1.3.0 (2026-12-18)

### Changed

- `convertNumberToLocaleString` gives a number between -1 and 1 more decimals when that is needed to show three
  significant digits. A small ratio no longer ends up as 0.00: 0.00004 stays 0.00004, and 0.12345 becomes 0.123 instead
  of 0.12. For these numbers `decimalPlaces` is now a minimum, so 0.5 is still shown as 0.50.
- The extra decimals stop at 10, so the rounding error of a calculation (0.1 + 0.2 - 0.3) still shows as 0.00.

Integers and numbers from 1 upwards are formatted as before. No code changes are needed when upgrading, but outcomes
below 1 can look different.

## 1.2.1 (2026-12-17)

### Fixed

- The ESM build can now be loaded directly in Node. In 1.2.0, `import { … } from '@flolegal-it/numbers'` failed with
  `ERR_MODULE_NOT_FOUND`, because the relative imports inside the package had no file extension. They now end in `.js`.
  This also fixes webpack builds that failed on these imports.

The functions and their behaviour have not changed, so no changes are needed when upgrading from 1.2.0. `require` and
bundlers such as esbuild (used by the Angular CLI) already worked with 1.2.0 and still do.

### Internal

- `ts-node` uses `experimentalResolver` (see `tsconfig.json`), so `npm test` can resolve the `.js` imports to the
  TypeScript sources.
