'use client';

import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const memes = Array.from({ length: 16 }, (_, i) => `/memes/meme${i + 1}.jpg`);

export function MemeGrid() {
    const [selected, setSelected] = useState<number | null>(null);

    const prev = useCallback(() => {
        setSelected((s) => (s === null ? null : (s - 1 + memes.length) % memes.length));
    }, []);

    const next = useCallback(() => {
        setSelected((s) => (s === null ? null : (s + 1) % memes.length));
    }, []);

    const close = useCallback(() => setSelected(null), []);

    useEffect(() => {
        if (selected === null) return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [selected, close, prev, next]);

    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {memes.map((src, i) => (
                    <button
                        key={src}
                        type="button"
                        onClick={() => setSelected(i)}
                        className="relative aspect-square rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800 hover:ring-2 hover:ring-green-700 dark:hover:ring-green-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 dark:focus-visible:ring-green-300"
                    >
                        <Image
                            src={src}
                            alt={`Meme ${i + 1}`}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                            className="object-cover"
                        />
                    </button>
                ))}
            </div>

            {selected !== null && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
                    onClick={close}
                >
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close"
                        className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900/80 text-neutral-100 hover:bg-neutral-700 transition-colors"
                    >
                        <X size={20} />
                    </button>

                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); prev(); }}
                        aria-label="Previous"
                        className="absolute left-4 p-2 rounded-full bg-neutral-900/80 text-neutral-100 hover:bg-neutral-700 transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <div
                        className="relative max-w-2xl max-h-[80vh] w-full mx-16"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={memes[selected]}
                            alt={`Meme ${selected + 1}`}
                            width={800}
                            height={800}
                            className="object-contain w-full h-full max-h-[80vh] rounded-lg"
                        />
                        <p className="text-center text-neutral-400 text-xs mt-2">
                            {selected + 1} / {memes.length}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); next(); }}
                        aria-label="Next"
                        className="absolute right-4 p-2 rounded-full bg-neutral-900/80 text-neutral-100 hover:bg-neutral-700 transition-colors"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            )}
        </>
    );
}
