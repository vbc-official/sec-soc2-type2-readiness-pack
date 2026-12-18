---
name: sec-soc2-type2-readiness-pack
description: >-
  Use when: Preparing an engineering organization for its first SOC 2 Type I or Type II audit. Establishes and automates the engineering controls, policies, and continuous evidence collection required to pass a SOC 2 Type II audit across Security, Availability, and Confidentiality criteria. Produces: SOC 2 Control Matrix mapping CC6/CC7/CC8/A1 controls to technical implementations. | Kích hoạt khi cần: Kiểm soát kỹ thuật và tự động hóa bằng chứng cho SOC 2 Type II - Thiết lập và tự động hóa các kiểm soát kỹ thuật, chính sách và thu thập bằng chứng liên tục nhằm đáp ứng kiểm toán SOC 2 Type II về Bảo mật, Sẵn sàng và Bảo mật thông tin..
---

# Technical Controls and Evidence Automation for SOC 2 Type II (Kiểm soát kỹ thuật và tự động hóa bằng chứng cho SOC 2 Type II)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Cybersecurity & AppSec | **Repository:** `vbc-official/sec-soc2-type2-readiness-pack`
> **VI Summary:** Thiết lập và tự động hóa các kiểm soát kỹ thuật, chính sách và thu thập bằng chứng liên tục nhằm đáp ứng kiểm toán SOC 2 Type II về Bảo mật, Sẵn sàng và Bảo mật thông tin.

## 1. When to Use / Khi nào kích hoạt
- Preparing an engineering organization for its first SOC 2 Type I or Type II audit.
- Automating recurring audit evidence collection (PR approvals, access reviews, vulnerability scans, backups) for Vanta, Drata, or Secureframe.
- Closing technical control gaps identified during a SOC 2 readiness assessment.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- SOC 2 Type II tests operational effectiveness over a 3-12 month observation window, so controls must be enforced continuously, not just configured once.
- Make compliance a byproduct of normal engineering workflows (branch protection, IaC, CI checks, SSO) rather than manual screenshots.
- Maintain clear separation of duties: no engineer should self-approve and merge their own production code or infrastructure changes.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Trust Services Criteria Scope** | In-scope criteria (Security mandatory; optional Availability, Confidentiality, Processing Integrity, Privacy). |
| **Tech Stack & Identity Providers** | GitHub/GitLab, cloud provider, IdP (Okta/Google Workspace), MDM, and ticketing system. |
| **Observation Window** | Audit start/end dates and target CPA firm or compliance platform. |
| **Existing Policies & Gaps** | Current state of MFA, encryption, backups, and incident response. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Change Management Rule: 100% of production changes require Peer Review (author != approver) + Passing CI.
- Offboarding SLA: Revoke IdP, cloud, VPN, and GitHub access within 24 hours of termination (immediately for involuntary).
- Evidence Sampling: Auditors sample PRs, new hires, terminations, and incidents across the entire Type II window.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Turning on branch protection right before the audit, leaving unreviewed merges earlier in the Type II window.
- [!] Allowing shared admin accounts or direct SSH access to production databases without audit logging.
- [!] Skipping the documented annual Disaster Recovery / backup restore test.

### Verification Checklist
- [ ] SOC 2 Control Matrix mapping CC6/CC7/CC8/A1 controls to technical implementations.
- [ ] Enforced branch protection, SSO/MFA, and centralized logging configurations.
- [ ] Quarterly access review, vulnerability SLA, and backup restore test evidence records.
- [ ] Automated evidence collection pipeline ready for auditor sampling.
