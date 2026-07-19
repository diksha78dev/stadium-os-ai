/**
 * @types/jest-axe augments Jest's `expect`, not Vitest's — this file adds
 * the `toHaveNoViolations` matcher to Vitest's `Assertion` interface so
 * `expect(results).toHaveNoViolations()` type-checks in
 * `tests/components/*.test.tsx`.
 */
export {};

declare module "vitest" {
  interface Assertion<T = unknown> {
    toHaveNoViolations(): T;
  }
  interface AsymmetricMatchersContaining {
    toHaveNoViolations(): void;
  }
}
