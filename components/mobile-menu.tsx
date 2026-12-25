'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { FocusEvent, ReactNode } from 'react';
import { navLinks, onPage } from '@/lib/site';

// The header's links on a small screen: a panel that opens under the header. It is a details
// element, so it opens without JavaScript. The script closes it: on Escape, on a tap outside,
// and when focus moves past it.
export function MobileMenu({ current, children }: { current?: string; children?: ReactNode }) {
    const menu = useRef<HTMLDetailsElement>(null);

    const close = () => {
        if (menu.current) menu.current.open = false;
    };

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key !== 'Escape' || !menu.current?.open) return;
            menu.current.open = false;
            menu.current.querySelector('summary')?.focus();
        };
        const onPointerDown = (e: PointerEvent) => {
            if (menu.current?.open && !menu.current.contains(e.target as Node)) menu.current.open = false;
        };
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('pointerdown', onPointerDown);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('pointerdown', onPointerDown);
        };
    }, []);

    const onBlur = (e: FocusEvent<HTMLDetailsElement>) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
    };

    return (
        <details ref={menu} onBlur={onBlur} className="group md:hidden">
            <summary
                aria-label="Menu"
                className="block list-none [&::-webkit-details-marker]:hidden cursor-pointer p-3 rounded-md text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
                <Menu size={16} className="group-open:hidden" />
                <X size={16} className="hidden group-open:block" />
            </summary>

            <div className="absolute inset-x-0 top-full border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
                <div className="max-w-4xl mx-auto px-4 py-3">
                    <ul className="flex flex-col">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    prefetch={onPage(link.href, current) ? false : undefined}
                                    aria-current={link.href === current ? 'page' : undefined}
                                    onClick={close}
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
        </details>
    );
}
