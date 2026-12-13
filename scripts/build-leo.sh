#!/usr/bin/env bash

set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

for program in sable_identities sable_treasury sable_payroll; do
  printf '\n==> Building %s\n' "$program"
  (
    cd "$repo_root/leo-programs/$program"
    leo build
  )
done
