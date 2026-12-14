'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface FadeInProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

// Content is visible by default, so it shows without JavaScript and before the script loads.
// Once the script runs, anything still off screen is hidden, then faded in the first time it
// scrolls into view. People who ask for reduced motion get no fade at all.
export function FadeIn({ children, delay = 0, className }: FadeInProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHidden(false);
                    observer.disconnect();
                } else {
                    setHidden(true);
                }
            },
            { threshold: 0.1 },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            data-fade
            className={className}
            style={{
                opacity: hidden ? 0 : 1,
                transform: hidden ? 'translateY(16px)' : 'none',
                transition: `opacity 700ms ease-out ${delay}ms, transform 700ms ease-out ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}
