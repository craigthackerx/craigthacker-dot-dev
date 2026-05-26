import Link from 'next/link';
import { SocialLinks } from './social-links';
import { ThemeToggle } from './theme-toggle';
import { siteConfig } from '@/lib/site';

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-sm">
            <nav className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
                <Link
                    href="/"
                    className="font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:text-green-700 dark:hover:text-green-300 transition-colors"
                >
                    <span className="text-green-700 dark:text-green-300">~/</span>
                    {siteConfig.name.toLowerCase().replace(' ', '-')}
                </Link>

                <div className="flex items-center gap-1">
                    <Link
                        href="/memes"
                        className="px-3 py-2 rounded-md text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                        memes
                    </Link>
                    <SocialLinks />
                    <ThemeToggle />
                </div>
            </nav>
        </header>
    );
}
