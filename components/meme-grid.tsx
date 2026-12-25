'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent, TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { memes } from '@/lib/memes';

const controlClass =
    'p-3 sm:p-2 rounded-full bg-neutral-900/80 text-neutral-100 hover:bg-neutral-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300';

// How far, in pixels, a finger has to travel sideways before it counts as a swipe
const SWIPE = 40;

export function MemeGrid() {
    // The viewer is a native modal dialog: the browser keeps focus inside it, closes it on
    // Escape, and puts focus back on the thumbnail that opened it.
    const viewer = useRef<HTMLDialogElement>(null);
    const [selected, setSelected] = useState<number | null>(null);

    const touchStart = useRef<{ x: number; y: number } | null>(null);

    // The pictures either side of the one shown are fetched ahead, so a step does not wait
    useEffect(() => {
        if (selected === null) return;
        for (const by of [1, -1]) {
            new window.Image().src = memes[(selected + by + memes.length) % memes.length].src;
        }
    }, [selected]);

    // Each thumbnail is a link to its picture: that is what happens without this script, and
    // when someone asks for a new tab.
    const open = (e: MouseEvent, index: number) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        setSelected(index);
        viewer.current?.showModal();
    };

    const close = () => viewer.current?.close();

    const step = (by: number) => {
        setSelected((s) => (s === null ? null : (s + by + memes.length) % memes.length));
    };

    const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
    };

    // A swipe moves to the next picture. Two fingers, or a page already zoomed in, are left to
    // the browser.
    const onTouchStart = (e: TouchEvent) => {
        const zoomed = (window.visualViewport?.scale ?? 1) > 1.05;
        touchStart.current =
            e.touches.length === 1 && !zoomed ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    };

    const onTouchEnd = (e: TouchEvent) => {
        if (!touchStart.current) return;
        const across = e.changedTouches[0].clientX - touchStart.current.x;
        const down = e.changedTouches[0].clientY - touchStart.current.y;
        touchStart.current = null;
        if (Math.abs(across) > SWIPE && Math.abs(across) > Math.abs(down)) step(across < 0 ? 1 : -1);
    };

    // A click on the dimmed area around the picture, not on the picture or a button
    const onBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
        if (e.target === e.currentTarget) close();
    };

    const meme = selected === null ? null : memes[selected];

    return (
        <>
            <ul className="columns-2 sm:columns-3 md:columns-4 gap-3">
                {memes.map((item, i) => (
                    <li key={item.src} className="mb-3 break-inside-avoid">
                        <a
                            href={item.src}
                            aria-haspopup="dialog"
                            onClick={(e) => open(e, i)}
                            className="block w-full rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 hover:ring-2 hover:ring-green-700 dark:hover:ring-green-300 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 dark:focus-visible:ring-green-300"
                        >
                            <Image
                                src={item.thumb}
                                alt={item.alt}
                                width={item.width}
                                height={item.height}
                                loading="eager"
                                className="w-full h-auto"
                            />
                        </a>
                    </li>
                ))}
            </ul>

            <dialog
                ref={viewer}
                aria-label="Meme viewer"
                onClose={() => setSelected(null)}
                onClick={onBackdropClick}
                onKeyDown={onKeyDown}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                className="fixed inset-0 size-full max-w-none max-h-none m-0 p-0 bg-transparent backdrop:bg-black/80 backdrop:backdrop-blur-sm open:flex items-center justify-center"
            >
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className={`absolute top-4 right-4 ${controlClass}`}
                >
                    <X size={20} />
                </button>

                <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous meme"
                    className={`absolute bottom-6 sm:bottom-auto left-4 ${controlClass}`}
                >
                    <ChevronLeft size={24} />
                </button>

                {meme && (
                    // Read out again, picture and count, each time the meme changes
                    <figure aria-live="polite" aria-atomic="true" className="mx-2 sm:mx-20">
                        {/* The full image is only fetched once the viewer shows it */}
                        <Image
                            key={meme.src}
                            src={meme.src}
                            alt={meme.alt}
                            width={meme.width}
                            height={meme.height}
                            className="w-auto h-auto max-w-full max-h-[72dvh] sm:max-h-[80dvh] rounded-lg"
                        />
                        <figcaption className="text-center text-neutral-300 text-xs mt-2">
                            {(selected ?? 0) + 1} / {memes.length}
                        </figcaption>
                    </figure>
                )}

                <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next meme"
                    className={`absolute bottom-6 sm:bottom-auto right-4 ${controlClass}`}
                >
                    <ChevronRight size={24} />
                </button>
            </dialog>
        </>
    );
}
