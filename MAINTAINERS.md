# Maintainers and Governance

## Current maintainer

- [Erdem Kocan (`@erdem-kocan`)](https://github.com/erdem-kocan) — repository
  owner and primary maintainer

The project currently has a single-maintainer risk. Reviews, decisions, release
notes, and reproducible checks are kept public so additional maintainers can be
added as sustained contributors emerge.

## Decision process

Small fixes are decided through pull-request review. Changes to program
authorization, record visibility, public inputs, program IDs, or supported
network assumptions should begin with an issue and document alternatives and
security consequences. The maintainer has final responsibility for merges and
releases.

## Releases

Releases are cut from a green `main` branch, use semantic versioning, and record
notable changes and limitations in `CHANGELOG.md`. Pre-1.0 releases do not imply
API stability, an audit, a canonical deployment, or production support.
