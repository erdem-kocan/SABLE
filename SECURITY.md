# Security Policy

## Supported versions

SABLE is pre-1.0 experimental software. Security fixes are applied to the
latest commit on `main`; there is no supported production or Mainnet release.

## Report a vulnerability

Please use GitHub's **Report a vulnerability** form in the repository Security
tab. This creates a private advisory visible only to the reporter and
maintainers. Do not disclose suspected vulnerabilities in public issues,
discussions, or pull requests.

Include the affected commit, prerequisites, reproduction steps, impact, and any
suggested mitigation. Never include real employee records, private keys, or
production credentials.

The maintainer will acknowledge a report as availability permits, validate its
scope, and coordinate a fix and disclosure. Because this is a volunteer-led
prototype, no response or remediation SLA is promised.

## Current security boundary

SABLE has not received an independent security audit and must not be used with
real payroll data or production funds. Compiling programs and passing CI do not
establish protocol safety. See the README for known limitations.
