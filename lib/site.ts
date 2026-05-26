export const siteConfig = {
    name: 'Craig Thacker',
    title: 'Lead DevSecOps Engineer',
    description: 'Platform engineering, cloud security, and infrastructure automation.',
    url: 'https://craigthacker.dev',
    github: 'https://github.com/craigthackerx',
    linkedin: 'https://linkedin.com/in/craig-thacker',
    keybase: 'https://keybase.io/craigthacker',
    email: 'craig@craigthacker.dev',
    libredevops: 'https://libredevops.org',
    libredevopsGithub: 'https://github.com/libre-devops',
    terraform: 'https://registry.terraform.io/namespaces/libre-devops',
    repo: 'https://github.com/craigthackerx/craigthacker-dot-dev',
};

export interface SocialLink {
    href: string;
    label: string;
    icon: string;
    mailto?: boolean;
}

export const socialLinks: SocialLink[] = [
    { href: siteConfig.github, label: 'GitHub', icon: 'github' },
    { href: siteConfig.linkedin, label: 'LinkedIn', icon: 'linkedin' },
    { href: siteConfig.terraform, label: 'Terraform Registry', icon: 'terraform' },
    { href: siteConfig.keybase, label: 'Keybase', icon: 'key' },
    { href: siteConfig.email, label: 'Email', icon: 'mail', mailto: true },
];
