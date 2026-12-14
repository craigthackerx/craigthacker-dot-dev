import Link from 'next/link';
import { MobileMenu } from './mobile-menu';
import { SocialLinks } from './social-links';
import { ThemeToggle } from './theme-toggle';
import { navLinks, siteConfig } from '@/lib/site';

export function Navbar() {
    return (
        <header className="sticky top-0 z-40 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-sm">
            <nav aria-label="Main" className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
                <Link
                    href="/"
                    className="font-mono text-sm font-semibold whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-green-700 dark:hover:text-green-300 transition-colors"
                >
                    <span className="text-green-700 dark:text-green-300">~/</span>
                    {siteConfig.name.toLowerCase().replace(' ', '-')}
                </Link>

                <div className="flex items-center gap-1">
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-3 py-2 rounded-md text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <SocialLinks className="ml-2 pl-2 border-l border-neutral-200 dark:border-neutral-800" />
                    </div>
                    <ThemeToggle />
                    <MobileMenu>
                        <SocialLinks />
                    </MobileMenu>
                </div>
            </nav>
        </header>
    );
}
