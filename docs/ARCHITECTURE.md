# SABLE Architecture

SABLE separates an operator dashboard and wallet boundary from three small Leo
programs. This is an experimental architecture, not evidence of deployment or
production readiness.

```text
operator dashboard -> user wallet authorization -> Aleo transaction request
                                              |-> sable_identities.aleo
                                              |-> sable_treasury.aleo
                                              `-> sable_payroll_zk.aleo
```

## Components

- `apps/dashboard` is a Next.js operator interface backed by synthetic employee
  fixtures. Its current signed flow calls `verify_batch_public` on Testnet.
- `packages/aleo-sdk-wrapper` owns TypeScript transaction construction, batch
  helpers, record helpers, and wallet-facing boundaries. Some network query,
  hashing, and record-decryption methods remain placeholders.
- `sable_identities.aleo` models private company, employee, and scoped
  auditor-access records.
- `sable_treasury.aleo` models private balances, signer capabilities, payroll
  allocations, and minimal public coordination state.
- `sable_payroll_zk.aleo` models treasury, employee, and salary records and
  contains the public verification transition used by the demo.

All three programs compile with Leo 3.4. No canonical deployment IDs or
transactions are currently published.

## Current data boundary

Record fields can hide salary, balance, and identity values from public state,
but application privacy also depends on wallet behavior, frontend integrity,
record discovery, key custody, timing, and the public inputs chosen by each
transition. The current demo exposes batch ID, aggregate amount, and employee
count. It does not execute the private salary-distribution transition.

## Design rules

1. User-controlled wallets authorize transactions; the dashboard must not
   handle private keys.
2. Public inputs and mappings are treated as deliberate disclosures and
   documented in review.
3. Program ownership, caller, signer, replay, and expiry assumptions require
   adversarial tests before a supported deployment.
4. UI and documentation claims must remain narrower than the public evidence.
5. Identity, treasury, and payroll concerns remain separate so their trust and
   disclosure boundaries can be reviewed independently.

See the [README](../README.md) for current status and roadmap, and
[SECURITY.md](../SECURITY.md) for reporting vulnerabilities.
