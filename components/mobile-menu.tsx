'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { navLinks } from '@/lib/site';

// The header's links on a small screen: a button that opens a panel under the header.
export function MobileMenu({ children }: { children?: ReactNode }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    return (
        <div className="md:hidden">
            <button
                type="button"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
                className="p-2 rounded-md text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
                {open ? <X size={16} /> : <Menu size={16} />}
            </button>

            <div
                id="mobile-menu"
                hidden={!open}
                className="absolute inset-x-0 top-full border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950"
            >
                <div className="max-w-4xl mx-auto px-4 py-3">
                    <ul className="flex flex-col">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="block px-3 py-2.5 rounded-md text-sm text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    {children && (
                        <div className="mt-2 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                            {children}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
