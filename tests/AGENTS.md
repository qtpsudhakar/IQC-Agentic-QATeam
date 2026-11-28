# Rules for the tests folder

- One feature per spec file: `tests/<feature>.spec.ts`.
- Import `test` and `expect` from `./fixtures`, not from `@playwright/test`.
- Page objects live in `tests/pages/`. Add a method there before repeating steps in a test.
- Test names state the rule: `'SAVE10 gives 10% off'`, not `'test coupon 1'`.
- Every test asserts the total or the message from `docs/features/coupons.md`.
- A healer may fix a locator or a wait. It may not touch an `expect(...)` line.
