# Testing and Verification

Run the repository's complete local gate from the root:

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm audit --prod
```

The gate includes:

- workspace TypeScript type-checking;
- ESLint with zero warnings;
- focused unit tests for payroll totals, active-employee counts, and treasury
  balance calculation;
- a production Next.js build; and
- Leo 3.4 compilation of identity, treasury, and payroll programs.

GitHub Actions repeats these checks on pushes and pull requests to `main`.

## What passing does not prove

The current tests do not establish protocol security, privacy under traffic or
wallet analysis, legal compliance, correct deployment, or end-to-end private
salary transfer. Transition-level positive and negative tests, invariant tests,
wallet integration tests, and a reproducible Testnet deployment remain roadmap
items. See the [README](../README.md) for the current limitations.
