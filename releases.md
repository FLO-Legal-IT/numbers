## 1.3.0
- `convertNumberToLocaleString`: a number between -1 and 1 now gets extra decimals when needed to show three significant digits, so a small ratio no longer ends up as 0.00 (0.00004 stays 0.00004, 0.12345 becomes 0.123)
- `decimalPlaces` is therefore a minimum for these numbers; from 1 upwards nothing changes
- at most 10 decimals, so the rounding error of a calculation (0.1 + 0.2 - 0.3) still shows as 0.00

## 1.2.1
- fixed: the ESM build can now be loaded directly in Node and webpack (1.2.0 failed with `ERR_MODULE_NOT_FOUND`)
- no changes to the functions themselves

## 1.2.0
- added conversion functions
