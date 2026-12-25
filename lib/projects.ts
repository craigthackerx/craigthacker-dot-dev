import figures from './generated/figures.json';
import { siteConfig } from './site';

export interface ProjectLink {
    href: string;
    label: string;
}

export interface Project {
    name: string;
    // The figure shown beside the name. The versions and counts come from
    // lib/generated/figures.json, which scripts/fetch-figures.mjs refreshes on every build.
    figure: string;
    summary: string;
    install?: string;
    // The prompt shown before the install command: '$' unless said otherwise
    prompt?: string;
    links: ProjectLink[];
}

// What Libre DevOps publishes, as shown in the open source section.
export const projects: Project[] = [
    {
        name: 'Terraform modules',
        figure: `${figures.modules} modules`,
        summary: `Public Terraform modules for Azure infrastructure, policy and Microsoft security, ${figures.azurermModules} of them for the azurerm provider.`,
        links: [
            { href: siteConfig.terraform, label: 'Terraform Registry' },
            { href: siteConfig.libredevopsGithub, label: 'GitHub' },
        ],
    },
    {
        name: 'ldo',
        figure: `${figures.ldo} on PyPI`,
        summary:
            'A fast CLI and Python library for Entra ID, Defender XDR, Sentinel, Intune, Azure and PIM. It signs in as you, and reads unless given --write.',
        install: 'uv tool install libre-devops-helpers',
        links: [
            { href: 'https://pypi.org/project/libre-devops-helpers/', label: 'PyPI' },
            { href: 'https://github.com/libre-devops/ldo-cli', label: 'GitHub' },
        ],
    },
    {
        name: 'LibreDevOpsHelpers',
        figure: `${figures.helpers} on the PowerShell Gallery`,
        summary:
            'PowerShell helpers for Azure, Terraform, Microsoft Graph and DevOps tooling, published as one Ldo-prefixed module.',
        install: 'Install-Module LibreDevOpsHelpers',
        prompt: 'PS>',
        links: [
            {
                href: 'https://www.powershellgallery.com/packages/LibreDevOpsHelpers',
                label: 'PowerShell Gallery',
            },
            { href: 'https://github.com/libre-devops/powershell-helpers', label: 'GitHub' },
        ],
    },
    {
        name: 'My SOC Shift',
        figure: 'proof of concept',
        summary:
            "A Windows app that runs a security team's daily checks in Defender, PIM and Jira as runbooks. It is a small, free proof of concept, open source under MIT, with demo data built in, so you can try it without a tenant.",
        links: [
            { href: siteConfig.mySocShift, label: 'Overview' },
            { href: 'https://apps.microsoft.com/detail/9MWN4SMS4LLQ', label: 'Microsoft Store' },
            { href: 'https://github.com/libre-devops/my-soc-shift', label: 'GitHub' },
        ],
    },
    {
        name: 'Standards and cheat sheets',
        figure: 'libredevops.org',
        summary: `The Azure naming convention, coding standards for Terraform, Python, PowerShell and Bash, and ${figures.cheatsheets} cheat sheets from KQL and Defender XDR to Git.`,
        links: [
            {
                href: `${siteConfig.libredevops}/docs/documents/azure-naming-convention/`,
                label: 'Naming convention',
            },
            { href: `${siteConfig.libredevops}/docs/cheatsheets/`, label: 'Cheat sheets' },
        ],
    },
];
