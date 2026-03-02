# Numbers

TypeScript utility library for generating regex patterns that validate number strings in different locale formats (NL, EN, FR).

## Commands

- Build: `npm run build` — compiles `src/` to `lib/` with `.js` and `.d.ts` files
- Test: `npm test` — runs tape tests via ts-node
- Publish: `npm publish --access public`

## Project structure

- `src/` — TypeScript source files
- `lib/` — compiled output (git-ignored)
- Entry point: `src/get-number-reg-exp.ts`
- Tests: `src/get-number-reg-exp.spec.ts`
