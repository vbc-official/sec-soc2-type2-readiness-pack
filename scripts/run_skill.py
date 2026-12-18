#!/usr/bin/env python3
"""Python runner and input validator for sec-soc2-type2-readiness-pack."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "167",
  "slug": "sec-soc2-type2-readiness-pack",
  "title": "Technical Controls and Evidence Automation for SOC 2 Type II",
  "description": "Establishes and automates the engineering controls, policies, and continuous evidence collection required to pass a SOC 2 Type II audit across Security, Availability, and Confidentiality criteria.",
  "category": "Cybersecurity & AppSec",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Trust Services Criteria Scope",
      "detail": "In-scope criteria (Security mandatory; optional Availability, Confidentiality, Processing Integrity, Privacy)."
    },
    {
      "field": "Tech Stack & Identity Providers",
      "detail": "GitHub/GitLab, cloud provider, IdP (Okta/Google Workspace), MDM, and ticketing system."
    },
    {
      "field": "Observation Window",
      "detail": "Audit start/end dates and target CPA firm or compliance platform."
    },
    {
      "field": "Existing Policies & Gaps",
      "detail": "Current state of MFA, encryption, backups, and incident response."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Lock Down Identity, Access, and Endpoint Controls (CC6)",
      "actions": [
        "Enforce SSO + phishing-resistant MFA across IdP, GitHub, cloud consoles, and production databases.",
        "Configure MDM (disk encryption, screen lock, OS auto-updates, EDR) on all employee laptops and run quarterly user access reviews."
      ]
    },
    {
      "stepTitle": "Enforce Change Management and SDLC Gates (CC8)",
      "actions": [
        "Enable GitHub/GitLab branch protection on `main`: require >= 1 independent reviewer approval, dismiss stale reviews, and require passing CI status checks.",
        "Link production deployments to tracked pull requests/tickets and log all emergency hotfix approvals."
      ]
    },
    {
      "stepTitle": "Implement Vulnerability, Logging, and Monitoring Controls (CC7)",
      "actions": [
        "Run automated SAST, dependency/container scanning, and annual third-party penetration tests with SLA-tracked remediation.",
        "Centralize immutable audit logs (CloudTrail, app auth, DB admin) with >= 1 year retention and real-time security alerting."
      ]
    },
    {
      "stepTitle": "Verify Encryption, Backups, and Availability (CC6, A1)",
      "actions": [
        "Enforce TLS 1.2+ in transit and KMS-backed encryption at rest on all databases, object buckets, and backups.",
        "Automate daily encrypted backups and perform a documented backup-restoration drill at least annually."
      ]
    },
    {
      "stepTitle": "Automate Continuous Evidence Collection",
      "actions": [
        "Connect GitHub, AWS/GCP, Okta, and MDM integrations to the compliance platform or an automated evidence script.",
        "Track onboarding/offboarding checklists, security awareness training, and vendor risk reviews on a recurring schedule."
      ]
    }
  ],
  "rules": [
    "Change Management Rule: 100% of production changes require Peer Review (author != approver) + Passing CI.",
    "Offboarding SLA: Revoke IdP, cloud, VPN, and GitHub access within 24 hours of termination (immediately for involuntary).",
    "Evidence Sampling: Auditors sample PRs, new hires, terminations, and incidents across the entire Type II window."
  ],
  "pitfalls": [
    "Turning on branch protection right before the audit, leaving unreviewed merges earlier in the Type II window.",
    "Allowing shared admin accounts or direct SSH access to production databases without audit logging.",
    "Skipping the documented annual Disaster Recovery / backup restore test."
  ],
  "checklist": [
    "SOC 2 Control Matrix mapping CC6/CC7/CC8/A1 controls to technical implementations.",
    "Enforced branch protection, SSO/MFA, and centralized logging configurations.",
    "Quarterly access review, vulnerability SLA, and backup restore test evidence records.",
    "Automated evidence collection pipeline ready for auditor sampling."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
