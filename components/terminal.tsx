'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { examples, firstFrame, nextStep } from '@/lib/terminal';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function watchReducedMotion(onChange: () => void) {
    const query = window.matchMedia(REDUCED_MOTION);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
}

// Whether the person has asked their system for less motion. False on the server.
function useReducedMotion() {
    return useSyncExternalStore(
        watchReducedMotion,
        () => window.matchMedia(REDUCED_MOTION).matches,
        () => false,
    );
}

export function Terminal() {
    const box = useRef<HTMLDivElement>(null);
    const [frame, setFrame] = useState(firstFrame);
    const [paused, setPaused] = useState(false);
    const [onScreen, setOnScreen] = useState(true);
    const reducedMotion = useReducedMotion();
    const finished = nextStep(frame) === null;

    useEffect(() => {
        if (!box.current) return;
        const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
        observer.observe(box.current);
        return () => observer.disconnect();
    }, []);

    // Nothing is scheduled while it is paused, scrolled away or finished, or for people who
    // ask for less motion: they see the first command whole, with its output.
    useEffect(() => {
        if (reducedMotion || paused || !onScreen) return;
        const step = nextStep(frame);
        if (!step) return;
        const timer = setTimeout(() => setFrame(step.frame), step.wait);
        return () => clearTimeout(timer);
    }, [frame, paused, onScreen, reducedMotion]);

    const onButton = () => {
        if (finished) setFrame(firstFrame);
        else setPaused((p) => !p);
    };

    const example = examples[reducedMotion ? 0 : frame.example];
    const command = reducedMotion ? example.cmd : example.cmd.slice(0, frame.typed);
    const still = reducedMotion || paused || finished;

    return (
        <div
            ref={box}
            className="rounded-lg overflow-hidden border border-neutral-700 bg-neutral-900 shadow-xl font-mono text-sm"
        >
            {/* Title bar */}
            <div className="flex items-center gap-1.5 pl-4 pr-1 h-9 bg-neutral-800 border-b border-neutral-700">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 text-xs text-neutral-400">craig@devbox: ~</span>
                <button
                    type="button"
                    onClick={onButton}
                    className="ml-auto h-full px-3 text-xs text-neutral-300 hover:text-white transition-colors -outline-offset-2 outline-green-300 motion-reduce:hidden noscript:hidden"
                >
                    {finished ? 'Play again' : paused ? 'Play' : 'Pause'}
                    <span className="sr-only"> the terminal animation</span>
                </button>
            </div>

            {/* Terminal body: tall enough for a command and its output wrapped onto two lines
                each on a small phone, so the page below never moves. One image to a screen
                reader, so it is not read out a letter at a time. */}
            <div
                role="img"
                aria-label="A terminal typing commands I use day to day: az, terraform, ldo, kubectl and more"
                className="px-4 py-4 h-32 sm:h-24 flex flex-col justify-start gap-1"
            >
                <div className="flex items-start gap-2">
                    <span className="text-green-400 select-none flex-shrink-0">$</span>
                    <span className="text-neutral-100 [overflow-wrap:anywhere]">
                        {command}
                        <span
                            className={`inline-block w-2 h-4 bg-green-400 align-text-bottom ml-px motion-reduce:animate-none noscript:animate-none ${still ? '' : 'animate-blink'}`}
                        />
                    </span>
                </div>
                {(reducedMotion || frame.printed) && (
                    <div className="text-neutral-400 pl-4 text-xs leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
                        {example.output}
                    </div>
                )}
            </div>
        </div>
    );
}
