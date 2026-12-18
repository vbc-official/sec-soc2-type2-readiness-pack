# Technical Controls and Evidence Automation for SOC 2 Type II (Kiểm soát kỹ thuật và tự động hóa bằng chứng cho SOC 2 Type II)

> **Category / Danh mục:** Cybersecurity & AppSec | **Repository:** `vbc-official/sec-soc2-type2-readiness-pack` | **License:** MIT

- **EN:** Establishes and automates the engineering controls, policies, and continuous evidence collection required to pass a SOC 2 Type II audit across Security, Availability, and Confidentiality criteria.
- **VI:** **Kiểm soát kỹ thuật và tự động hóa bằng chứng cho SOC 2 Type II** - Thiết lập và tự động hóa các kiểm soát kỹ thuật, chính sách và thu thập bằng chứng liên tục nhằm đáp ứng kiểm toán SOC 2 Type II về Bảo mật, Sẵn sàng và Bảo mật thông tin.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Technical Controls and Evidence Automation for SOC 2 Type II** (**Kiểm soát kỹ thuật và tự động hóa bằng chứng cho SOC 2 Type II**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing an engineering organization for its first SOC 2 Type I or Type II audit.
- Automating recurring audit evidence collection (PR approvals, access reviews, vulnerability scans, backups) for Vanta, Drata, or Secureframe.
- Closing technical control gaps identified during a SOC 2 readiness assessment.

**Sample Prompts (EN / VI):**
- *"Use `sec-soc2-type2-readiness-pack` to execute Technical Controls and Evidence Automation for SOC 2 Type II for my current project."*
- *"Áp dụng skill `sec-soc2-type2-readiness-pack` (Kiểm soát kỹ thuật và tự động hóa bằng chứng cho SOC 2 Type II) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Technical Controls and Evidence Automation for SOC 2 Type II."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- SOC 2 Type II tests operational effectiveness over a 3-12 month observation window, so controls must be enforced continuously, not just configured once.
- Make compliance a byproduct of normal engineering workflows (branch protection, IaC, CI checks, SSO) rather than manual screenshots.
- Maintain clear separation of duties: no engineer should self-approve and merge their own production code or infrastructure changes.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Trust Services Criteria Scope** | In-scope criteria (Security mandatory; optional Availability, Confidentiality, Processing Integrity, Privacy). |
| **Tech Stack & Identity Providers** | GitHub/GitLab, cloud provider, IdP (Okta/Google Workspace), MDM, and ticketing system. |
| **Observation Window** | Audit start/end dates and target CPA firm or compliance platform. |
| **Existing Policies & Gaps** | Current state of MFA, encryption, backups, and incident response. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Trust Services Criteria Scope": "<In-scope criteria (Security mandatory; optional >",
  "Tech Stack & Identity Providers": "<GitHub/GitLab, cloud provider, IdP (Okta/Google >",
  "Observation Window": "<Audit start/end dates and target CPA firm or com>",
  "Existing Policies & Gaps": "<Current state of MFA, encryption, backups, and i>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Lock Down Identity, Access, and Endpoint Controls (CC6)
  - Enforce SSO + phishing-resistant MFA across IdP, GitHub, cloud consoles, and production databases.
  - Configure MDM (disk encryption, screen lock, OS auto-updates, EDR) on all employee laptops and run quarterly user access reviews.

### Step 2: Enforce Change Management and SDLC Gates (CC8)
  - Enable GitHub/GitLab branch protection on `main`: require >= 1 independent reviewer approval, dismiss stale reviews, and require passing CI status checks.
  - Link production deployments to tracked pull requests/tickets and log all emergency hotfix approvals.

### Step 3: Implement Vulnerability, Logging, and Monitoring Controls (CC7)
  - Run automated SAST, dependency/container scanning, and annual third-party penetration tests with SLA-tracked remediation.
  - Centralize immutable audit logs (CloudTrail, app auth, DB admin) with >= 1 year retention and real-time security alerting.

### Step 4: Verify Encryption, Backups, and Availability (CC6, A1)
  - Enforce TLS 1.2+ in transit and KMS-backed encryption at rest on all databases, object buckets, and backups.
  - Automate daily encrypted backups and perform a documented backup-restoration drill at least annually.

### Step 5: Automate Continuous Evidence Collection
  - Connect GitHub, AWS/GCP, Okta, and MDM integrations to the compliance platform or an automated evidence script.
  - Track onboarding/offboarding checklists, security awareness training, and vendor risk reviews on a recurring schedule.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Change Management Rule: 100% of production changes require Peer Review (author != approver) + Passing CI.
- Offboarding SLA: Revoke IdP, cloud, VPN, and GitHub access within 24 hours of termination (immediately for involuntary).
- Evidence Sampling: Auditors sample PRs, new hires, terminations, and incidents across the entire Type II window.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Turning on branch protection right before the audit, leaving unreviewed merges earlier in the Type II window.
- [!] Allowing shared admin accounts or direct SSH access to production databases without audit logging.
- [!] Skipping the documented annual Disaster Recovery / backup restore test.

### Verification Checklist
- [ ] SOC 2 Control Matrix mapping CC6/CC7/CC8/A1 controls to technical implementations.
- [ ] Enforced branch protection, SSO/MFA, and centralized logging configurations.
- [ ] Quarterly access review, vulnerability SLA, and backup restore test evidence records.
- [ ] Automated evidence collection pipeline ready for auditor sampling.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sec-soc2-type2-readiness-pack.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sec-soc2-type2-readiness-pack` (Windows) or `~/.gemini/config/plugins/sec-soc2-type2-readiness-pack` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sec-soc2-type2-readiness-pack/` into `.agents/skills/sec-soc2-type2-readiness-pack` or `.claude/skills/sec-soc2-type2-readiness-pack`.

### Repository Layout / Cấu trúc tệp
```text
sec-soc2-type2-readiness-pack/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sec-soc2-type2-readiness-pack/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
