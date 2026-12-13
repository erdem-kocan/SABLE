# Contributing to SABLE

SABLE welcomes focused, reviewable contributions to its Leo programs,
TypeScript SDK, dashboard, tests, and documentation. The project is an
experimental Testnet-oriented prototype; contributions must not describe it as
audited, Mainnet-ready, compliant, or production-proven without public evidence.

## Set up the repository

Requirements: Node.js 20+, pnpm 9, and Leo 3.4 for program work.

```bash
git clone https://github.com/erdem-kocan/SABLE.git
cd SABLE
corepack enable
pnpm install --frozen-lockfile
pnpm check
```

Start the dashboard with `pnpm dev`. Use synthetic data only.

## Propose a change

1. Search existing issues and open one before a large design or protocol change.
2. Create a focused branch from `main`.
3. Add or update tests for behavioral changes.
4. Run `pnpm check` and `pnpm audit --prod`.
5. Open a pull request describing the problem, security/privacy impact, and
   verification steps.

Pull requests require passing CI and maintainer review. Keep unrelated changes
out of the same pull request. Conventional Commit prefixes such as `feat:`,
`fix:`, `test:`, `docs:`, and `chore:` are encouraged.

## Review expectations

- Leo changes should state affected records, transitions, mappings, callers,
  signers, owners, replay behavior, and disclosure changes.
- Wallet or SDK changes should document authorization prompts, public inputs,
  failure handling, and any placeholder logic.
- UI claims must match observable program and network behavior.
- Never commit private keys, real employee data, salary records, or secrets.
- New dependencies should be necessary, maintained, and covered by the lockfile.

## Security reports

Do not open a public issue for a suspected vulnerability. Follow
[SECURITY.md](SECURITY.md), which links to GitHub's private vulnerability
reporting channel.

By contributing, you agree that your contribution is licensed under the
[MIT License](LICENSE). Community interactions follow the
[Code of Conduct](CODE_OF_CONDUCT.md).
