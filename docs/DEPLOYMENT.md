# Deployment Notes

SABLE does not currently publish or support a canonical Testnet or Mainnet
deployment. Never infer a trusted program ID from the source tree or dashboard.

## Dashboard

The dashboard is a pnpm/Next.js application. Before any preview deployment:

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm audit --prod
```

Deploy `apps/dashboard` with a Node.js 20+ provider such as Vercel. Review all
environment variables and wallet/network settings in the preview before making
it public. Do not upload private keys or real payroll data.

## Leo programs

Compile all program sources with the pinned project toolchain:

```bash
leo --version  # expected: 3.4.x
pnpm leo:build
```

A future supported Testnet deployment must publish, for each program, the exact
source commit, Leo and network versions, program ID, deployment transaction,
deployer address, and reproducible verification instructions. It must also
document upgrade and rollback assumptions. Mainnet deployment is out of scope
until the threat model, adversarial tests, external review, and Testnet evidence
are complete.
