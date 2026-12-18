import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
