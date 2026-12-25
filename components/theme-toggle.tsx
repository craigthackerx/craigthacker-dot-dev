'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect } from 'react';
import { themeColours } from '@/lib/site';

// Both icons are always rendered and the theme class picks one, so the button looks right
// before the script loads and never changes size.
export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    useEffect(() => {
        if (resolvedTheme !== 'dark' && resolvedTheme !== 'light') return;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColours[resolvedTheme]);
    }, [resolvedTheme]);

    return (
        <button
            type="button"
            aria-label="Switch between dark and light theme"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            className="p-3 md:p-2 rounded-md text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
            <Sun size={16} className="hidden dark:block" />
            <Moon size={16} className="block dark:hidden" />
        </button>
    );
}
