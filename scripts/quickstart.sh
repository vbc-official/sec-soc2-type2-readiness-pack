#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="167"
SKILL_SLUG="sec-soc2-type2-readiness-pack"
REPO_URL="https://github.com/vbc-official/sec-soc2-type2-readiness-pack.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Trust Services Criteria Scope" "In-scope criteria (Security mandatory; optional Availability, Confidentiality, Processing Integrity, Privacy)."
  printf '  - %s: %s\n' "Tech Stack & Identity Providers" "GitHub/GitLab, cloud provider, IdP (Okta/Google Workspace), MDM, and ticketing system."
  printf '  - %s: %s\n' "Observation Window" "Audit start/end dates and target CPA firm or compliance platform."
  printf '  - %s: %s\n' "Existing Policies & Gaps" "Current state of MFA, encryption, backups, and incident response."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] SOC 2 Control Matrix mapping CC6/CC7/CC8/A1 controls to technical implementations."
  printf '%s\n' "2. [ ] Enforced branch protection, SSO/MFA, and centralized logging configurations."
  printf '%s\n' "3. [ ] Quarterly access review, vulnerability SLA, and backup restore test evidence records."
  printf '%s\n' "4. [ ] Automated evidence collection pipeline ready for auditor sampling."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
