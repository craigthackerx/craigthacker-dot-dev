'use client';

import { useInView } from '@/hooks/use-in-view';
import type { ReactNode } from 'react';

interface FadeInProps {
    children: ReactNode;
    threshold?: number;
    delay?: number;
    className?: string;
}

export function FadeIn({ children, threshold = 0.1, delay = 0, className }: FadeInProps) {
    const { ref, inView } = useInView({ threshold });
    return (
        <div
            ref={ref as React.RefObject<HTMLDivElement>}
            className={className}
            style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(16px)',
                transition: `opacity 700ms ease-out ${delay}ms, transform 700ms ease-out ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}
