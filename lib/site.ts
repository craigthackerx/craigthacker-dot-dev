export const siteConfig = {
    name: 'Craig Thacker',
    title: 'Lead Cloud Security Engineer',
    description:
        'Security and platform engineering on Azure: Microsoft Defender, detections as code, Terraform, and the open-source modules and tools I publish as Libre DevOps.',
    // The site is served from www; the bare domain redirects to it.
    url: 'https://www.craigthacker.dev',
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

export interface NavLink {
    href: string;
    label: string;
}

// The header's links, in order. Section links start with a slash so they also work from
// other pages.
export const navLinks: NavLink[] = [
    { href: '/#about', label: 'about' },
    { href: '/#skills', label: 'skills' },
    { href: '/#libredevops', label: 'open source' },
    { href: '/memes', label: 'memes' },
];
