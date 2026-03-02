# Numbers

TypeScript utility library for number handling.

## Commands

- Build: `npm run build` — compiles `src/` to `lib/cjs/` (CommonJS) and `lib/esm/` (ESM) with `.js` and `.d.ts` files
- Test: `npm test` — runs tape tests via ts-node
- Publish: `npm publish --access public`

## Project structure

- `src/` — TypeScript source files
- `lib/cjs/` — CommonJS compiled output (git-ignored)
- `lib/esm/` — ESM compiled output (git-ignored)
- `tsconfig.json` — shared base config
- `tsconfig.cjs.json` — CJS build config
- `tsconfig.esm.json` — ESM build config
- Source files:
  - `src/reg-exp.ts` — regex patterns for locale-aware number validation
  - `src/formula.ts` — math formula validation and evaluation (uses mathjs)
- Tests: `src/reg-exp.spec.ts`
