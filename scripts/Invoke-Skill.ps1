<#
.SYNOPSIS
PowerShell runner for standalone skill repository sec-soc2-type2-readiness-pack.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sec-soc2-type2-readiness-pack'
)

$ErrorActionPreference = 'Stop'
$SkillId = '167'
$SkillSlug = 'sec-soc2-type2-readiness-pack'
$RepoUrl = 'https://github.com/vbc-official/sec-soc2-type2-readiness-pack.git'

$RequiredInputs = @(
    @{ Field = 'Trust Services Criteria Scope'; Detail = 'In-scope criteria (Security mandatory; optional Availability, Confidentiality, Processing Integrity, Privacy).' },
    @{ Field = 'Tech Stack & Identity Providers'; Detail = 'GitHub/GitLab, cloud provider, IdP (Okta/Google Workspace), MDM, and ticketing system.' },
    @{ Field = 'Observation Window'; Detail = 'Audit start/end dates and target CPA firm or compliance platform.' },
    @{ Field = 'Existing Policies & Gaps'; Detail = 'Current state of MFA, encryption, backups, and incident response.' }
)
$Checklist = @(
    'SOC 2 Control Matrix mapping CC6/CC7/CC8/A1 controls to technical implementations.',
    'Enforced branch protection, SSO/MFA, and centralized logging configurations.',
    'Quarterly access review, vulnerability SLA, and backup restore test evidence records.',
    'Automated evidence collection pipeline ready for auditor sampling.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Technical Controls and Evidence Automation for SOC 2 Type II'
            Category = 'Cybersecurity & AppSec'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
