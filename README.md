<div align="center">
  <img src="sable-logo.png" alt="SABLE logo" width="128" />

# SABLE

### Privacy-preserving payroll primitives for Aleo

An open-source prototype exploring how employers can coordinate payroll,
treasury allocation, and selective disclosure without publishing individual
salary data on a transparent ledger.

[![License: MIT](https://img.shields.io/badge/license-MIT-111827.svg)](LICENSE)
[![CI](https://github.com/erdem-kocan/SABLE/actions/workflows/ci.yml/badge.svg)](https://github.com/erdem-kocan/SABLE/actions/workflows/ci.yml)
[![Aleo](https://img.shields.io/badge/Aleo-Leo%203.4.0-7c3aed.svg)](https://developer.aleo.org/leo/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
![Status](https://img.shields.io/badge/status-experimental-f59e0b.svg)

[Live prototype](https://sable-dashboard.vercel.app/) ·
[Architecture](docs/ARCHITECTURE.md) ·
[Quick start](QUICKSTART.md) ·
[Contributing](CONTRIBUTING.md) ·
[Security](SECURITY.md) ·
[Open an issue](https://github.com/erdem-kocan/SABLE/issues/new)
</div>

> [!IMPORTANT]
> SABLE is an experimental, Testnet-oriented project. It has not been audited,
> deployed to Mainnet, or used to run production payroll. The current dashboard
> submits a public batch-verification transaction; it does **not** transfer
> employee salaries. See [Current status](#current-status) and
> [Security boundaries](#security-boundaries) before integrating it.

## Why SABLE exists

Payroll is a useful stress test for privacy-preserving infrastructure. A system
must keep compensation and employee data confidential while still proving that
authorized operations followed explicit rules. On a conventional public chain,
addresses, amounts, and transaction relationships can expose exactly the data
an employer is expected to protect.

SABLE investigates a different design:

- model salaries, credentials, payments, and treasury balances as private Aleo
  records;
- keep only the minimum coordination data public;
- require users to authorize operations through their own wallet;
- separate identity, treasury, and payroll responsibilities into small Leo
  programs; and
- make the implementation, limitations, and security assumptions reviewable in
  public.

The goal is not to claim legal or regulatory compliance. The goal is to build
and test reusable technical primitives that a future payroll product could
combine with jurisdiction-specific policy, custody, accounting, and reporting.

## Current status

SABLE deliberately distinguishes implemented behavior from design work and
future milestones.

| Area | State | What is verifiable today |
| --- | --- | --- |
| Dashboard | **Live prototype** | Next.js interface, Puzzle-compatible wallet flow, synthetic employee data, treasury/payroll UI, and a signed Aleo Testnet request |
| Payroll program | **Compiles on Leo 3.4.0** | `sable_payroll_zk.aleo` implements private record types and validation transitions, plus the public verification function used by the demo |
| Identity program | **Compiles on Leo 3.4.0** | Private company, employee, and scoped auditor-access record models compile in CI |
| Treasury program | **Compiles on Leo 3.4.0** | Private treasury, allocation, and signer-capability record models compile in CI |
| TypeScript SDK | **Prototype** | Typed payroll helpers and wallet transaction boundaries exist; several query, hashing, and record-decryption paths are explicitly placeholders |
| Network deployment | **Not evidenced** | No canonical program ID, deployment transaction, or repeatable Testnet deployment is published yet |
| Security | **Unaudited** | No independent review, threat model, or production-readiness claim |
| Adoption | **Early stage** | No production users or external adoption are claimed |

### What the live prototype does

1. Loads a synthetic employee dataset into the dashboard.
2. Connects a user-controlled Aleo wallet.
3. Constructs a call to `sable_payroll_zk.aleo/verify_batch_public`.
4. Requests the wallet to authorize a Testnet transaction containing a batch
   identifier, total amount, and employee count.
5. Displays the wallet result and updates local dashboard state.

This proves the browser-to-wallet transaction path and the program's public
batch constraints. It does not yet consume private treasury and employee
records through `distribute_private_salary`, and it does not prove that funds
were paid to employees.

## Target architecture

```text
┌──────────────────────── Employer dashboard ────────────────────────┐
│  employee import  ·  batch planning  ·  proof/transaction status  │
└──────────────────────────────┬─────────────────────────────────────┘
                               │ user approval
                               ▼
                       Aleo-compatible wallet
                               │
          ┌────────────────────┼────────────────────┐
          ▼                    ▼                    ▼
  sable_identities      sable_treasury      sable_payroll_zk
  private identity      private balance     employee credential
  access records        allocation intent   private salary record
          └────────────────────┼────────────────────┘
                               ▼
                  minimal public coordination state
```

The modules are separated so their authorization and disclosure rules can be
reviewed independently. This is the intended architecture; the status table
above is the source of truth for what currently compiles and runs.

### Program responsibilities

| Component | Intended responsibility | Current boundary |
| --- | --- | --- |
| [`sable_payroll_zk.aleo`](leo-programs/sable_payroll/src/main.leo) | Private treasury and employee records, salary-record creation, batch validation, payment verification | Compiles; dashboard currently calls only `verify_batch_public` |
| [`sable_identities.aleo`](leo-programs/sable_identities/src/main.leo) | Company and employee identity records, scoped auditor-access records | Compiles; not deployed or independently reviewed |
| [`sable_treasury.aleo`](leo-programs/sable_treasury/src/main.leo) | Treasury records, signer capabilities, payroll allocations, public batch status | Compiles; not deployed or independently reviewed |
| [`@repo/aleo-sdk`](packages/aleo-sdk-wrapper/src/index.ts) | Typed transaction construction, batching, progress, and record helpers | Prototype; placeholder methods are documented inline |
| [`apps/dashboard`](apps/dashboard/src/app/page.tsx) | Wallet-controlled operator interface and execution feedback | Live with synthetic data and public verification flow |

## Repository map

```text
SABLE/
├── apps/
│   └── dashboard/             # Next.js operator dashboard
├── packages/
│   ├── aleo-sdk-wrapper/      # Aleo transaction and record helpers
│   ├── ui/                    # Shared React components
│   ├── eslint-config/         # Shared lint configuration
│   └── tsconfig/              # Shared TypeScript configuration
├── leo-programs/
│   ├── sable_payroll/         # Current Leo 3.4-compatible program
│   ├── sable_identities/      # Identity design module
│   └── sable_treasury/        # Treasury design module
└── docs/                      # Architecture, testing, and deployment notes
```

## Run it locally

### Requirements

- Node.js 20 or newer
- pnpm 9
- [Leo 3.4](https://developer.aleo.org/leo/) for program development
- An Aleo-compatible wallet for the signed Testnet flow

### Dashboard

```bash
git clone https://github.com/erdem-kocan/SABLE.git
cd SABLE

corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. Dashboard values come from
[`employees.json`](apps/dashboard/src/data/employees.json) and are demo data.

### Run the complete quality gate

```bash
pnpm check
pnpm audit --prod
```

`pnpm check` type-checks, lints, runs the SDK unit tests, builds the dashboard,
and compiles all three Leo programs. The same gates run in GitHub Actions.

## Privacy model

| Data | Intended visibility | Current implementation |
| --- | --- | --- |
| Employee salary | Employee and authorized payroll workflow | Private field in `EmployeeCredential` and `SalaryPayment` records |
| Treasury balance | Treasury record owner | Private field in the payroll and treasury record models |
| Employee identity metadata | Record owner / explicitly authorized workflow | Private `EmployeeIdentity` record model |
| Batch identifier | Public | Public input in the current verification flow |
| Employee count | Public in current demo | Public input to `verify_batch_public` |
| Total batch amount | Public in current demo | Public input to `verify_batch_public`; the demo does not hide aggregate payroll |
| Dashboard employee list | Local application data | Synthetic JSON in the repository; no production database |

Privacy depends on more than declaring record fields private. A production
design must also address metadata leakage, record discovery, key custody,
wallet permissions, compromised frontends, timing correlation, malicious
operators, recovery, and authorized disclosure.

## Security boundaries

SABLE should currently be treated as research and prototyping code.

- **No audit:** the Leo programs and TypeScript transaction paths have not
  received an independent security review.
- **No Mainnet release:** no Mainnet program ID or supported release exists.
- **No custody guarantees:** the dashboard is not a payroll custodian, banking
  product, tax system, or accounting system.
- **No compliance guarantee:** selective disclosure primitives do not by
  themselves satisfy employment, tax, privacy, or financial regulations.
- **Placeholder logic remains:** fixed timestamps, simplified hashing, query
  stubs, and record parsing must be replaced before a serious Testnet pilot.
- **Authorization is incomplete:** the source modules require a full review of
  caller, owner, signer-token, replay, expiry, and cross-program assumptions.
- **Public demo metadata:** the current demo publishes aggregate amount and
  employee count as transaction inputs.

Do not use real employee data, real salaries, or production funds. If you find
a vulnerability, do not publish exploit details in an issue. Follow the private
process in [SECURITY.md](SECURITY.md).

## Verification and quality gates

Every pull request is checked by GitHub Actions. Run the same gates locally:

```bash
pnpm check
pnpm audit --prod
```

The current automated baseline covers TypeScript type-checking, ESLint, focused
SDK unit tests, the production dashboard build, all three Leo builds, and a
production dependency audit. Important remaining gates are:

- Leo positive and adversarial tests for every transition;
- invariant tests for conservation, authorization, uniqueness, and replay;
- a published Testnet deployment with program IDs and transaction evidence;
- secret scanning and broader property/invariant testing; and
- an independent review before any Mainnet proposal.

## Maintenance roadmap

### P0 — Make the repository reproducible

- [x] Migrate identity and treasury manifests to the current Leo format.
- [x] Add CI for pnpm builds and all Leo programs.
- [x] Add initial SDK helper tests and production dependency auditing.
- [ ] Replace fixed timestamps, zero nonces, simplified hashes, and query stubs.
- [ ] Add automated tests for record ownership and authorization failures.
- [ ] Align the dashboard, SDK, docs, and actual program names.
- [ ] Publish a formal threat model and security-reporting channel.

### P1 — Complete a real Testnet flow

- [ ] Deploy versioned programs and publish canonical program IDs.
- [ ] Replace `verify_batch_public` in the dashboard with private record-based
      salary distribution.
- [ ] Implement record discovery, parsing, and wallet-safe transaction state.
- [ ] Publish reproducible Testnet transactions for success and failure cases.
- [ ] Measure proof time, transaction cost, and batch behavior with realistic
      synthetic datasets.

### P2 — Prepare for external use

- [ ] Stabilize a minimal SDK API and create versioned releases.
- [ ] Run a non-production pilot using synthetic or explicitly authorized data.
- [ ] Commission an independent security review and remediate findings.
- [ ] Document upgrade, migration, incident-response, and rollback procedures.
- [ ] Consider Mainnet only after the previous gates are complete.

## Maintaining SABLE

[Erdem (`@erdem-kocan`)](https://github.com/erdem-kocan) is the repository
owner and primary maintainer. The maintenance surface includes:

- reviewing changes across Leo, TypeScript, React, and wallet integrations;
- keeping the project compatible with Aleo and wallet SDK changes;
- triaging correctness, privacy, dependency, and documentation issues;
- ensuring UI claims match observable on-chain behavior;
- maintaining reproducible builds and deployment evidence; and
- coordinating security fixes and releases as the prototype matures.

The repository is early-stage and currently depends heavily on one maintainer.
Reducing that concentration is a project goal: decisions should be documented,
review paths should be reproducible, and contributors should be able to verify
behavior without private infrastructure.

## Contributing

External review is especially valuable for privacy and authorization code.
High-impact contributions include:

1. Adversarial tests for unauthorized record use, replay, expiry, and
   cross-company state confusion.
2. Removal of SDK placeholders with real record parsing and network queries.
3. A threat model covering assets, actors, trust boundaries, and residual risk.
4. Leo property tests for conservation, uniqueness, and authorization.
5. Documentation corrections backed by executable examples.

Please read [CONTRIBUTING.md](CONTRIBUTING.md), keep pull requests focused, and
include a test or reproducible verification procedure for behavioral changes.
For design changes, open an issue before investing in a large implementation.

## Open-source value

Even before production readiness, SABLE can be useful as a public review target
for questions that recur in privacy-preserving applications:

- Which payroll facts must remain private, and which must be public?
- How should record ownership and delegated authority interact?
- What does a browser wallet need to safely execute a multi-record workflow?
- How can aggregate attestations avoid becoming misleading compliance claims?
- Which assumptions belong on-chain, and which remain operational policy?

Keeping those questions and their implementation tradeoffs in the open is the
project's core contribution. Adoption and production readiness will be claimed
only when public evidence supports them.

## License

SABLE is available under the [MIT License](LICENSE).

See [MAINTAINERS.md](MAINTAINERS.md) for project governance and
[CHANGELOG.md](CHANGELOG.md) for release history.

---

<div align="center">
  <strong>Private by design. Verifiable by construction. Honest about the boundary.</strong>
</div>
