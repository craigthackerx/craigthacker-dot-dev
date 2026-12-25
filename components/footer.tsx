import type { ReactNode } from 'react';
import { SocialLinks } from './social-links';
import { siteConfig } from '@/lib/site';

// `children` go on the end of the copyright line
export function Footer({ children }: { children?: ReactNode }) {
    return (
        <footer className="py-10 border-t border-neutral-200 dark:border-neutral-800">
            <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row items-center font-mono text-xs text-neutral-600 dark:text-neutral-400">
                    <p>
                        &copy; {new Date().getFullYear()} {siteConfig.name} -{' '}
                        <a
                            href={siteConfig.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-green-700 dark:hover:text-green-300 transition-colors"
                        >
                            source on GitHub
                        </a>
                    </p>
                    {children}
                </div>
                <SocialLinks className="print:hidden" />
            </div>
        </footer>
    );
}
