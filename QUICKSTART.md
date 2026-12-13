# SABLE Quick Start

SABLE is an experimental, Testnet-oriented prototype. Use only synthetic data
and development accounts; it is not a production payroll system.

## Requirements

- Node.js 20 or newer
- pnpm 9
- Leo 3.4 to build the programs
- An Aleo-compatible wallet for the signed Testnet demo

## Install and run

```bash
git clone https://github.com/erdem-kocan/SABLE.git
cd SABLE
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. The employee records shown by the dashboard are
synthetic fixtures in `apps/dashboard/src/data/employees.json`.

## Verify the repository

```bash
pnpm check
pnpm audit --prod
```

`pnpm check` runs type-checking, linting, SDK unit tests, the production
dashboard build, and all three Leo builds. The same checks run in CI.

The wallet flow currently requests a Testnet call to
`sable_payroll_zk.aleo/verify_batch_public`. It publishes aggregate amount and
employee count and does not transfer employee salaries. See the
[README](README.md) for the complete boundary.
