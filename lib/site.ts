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
    mySocShift: 'https://libredevops.org/my-soc-shift/',
    libredevopsGithub: 'https://github.com/libre-devops',
    terraform: 'https://registry.terraform.io/namespaces/libre-devops',
    repo: 'https://github.com/craigthackerx/craigthacker-dot-dev',
};

// The page background in each theme, for the browser's own bar (bg-neutral-950 and bg-white)
export const themeColours = { dark: '#0a0a0a', light: '#ffffff' };

export interface SocialLink {
    href: string;
    label: string;
    icon: string;
    mailto?: boolean;
    // A profile of the same person: the link says so to other sites with rel="me"
    me?: boolean;
}

export const socialLinks: SocialLink[] = [
    { href: siteConfig.github, label: 'GitHub', icon: 'github', me: true },
    { href: siteConfig.linkedin, label: 'LinkedIn', icon: 'linkedin', me: true },
    { href: siteConfig.terraform, label: 'Terraform Registry', icon: 'terraform' },
    { href: siteConfig.keybase, label: 'Keybase', icon: 'key', me: true },
    { href: siteConfig.email, label: 'Email', icon: 'mail', mailto: true },
];

export interface NavLink {
    href: string;
    label: string;
}

// Whether a header link stays on the page being read. Next.js fetches a linked page ahead, and
// there is no use fetching the one already open.
export function onPage(href: string, current?: string): boolean {
    return href.split('#')[0] === current;
}

// The header's links, in order. Section links start with a slash so they also work from
// other pages.
export const navLinks: NavLink[] = [
    { href: '/#about', label: 'about' },
    { href: '/#skills', label: 'skills' },
    { href: '/#libredevops', label: 'open source' },
    { href: '/memes', label: 'memes' },
];
