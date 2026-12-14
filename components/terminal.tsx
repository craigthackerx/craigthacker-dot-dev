'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const commands: { cmd: string; output: string }[] = [
    { cmd: 'az account show', output: '{ "name": "prod-platform", "state": "Enabled" }' },
    { cmd: 'terraform init', output: 'Initializing the backend... Success!' },
    { cmd: 'pip install libre-devops-helpers', output: 'Installed. Try: ldo --help' },
    { cmd: 'ldo xdr incidents top', output: 'High    Multi-stage incident on one endpoint    Active' },
    { cmd: 'ldo terraform sort --check', output: '0 of 4 not in order' },
    { cmd: 'aws sts get-caller-identity', output: 'Account: 123456789012  Role: platform-deployer' },
    { cmd: 'docker run -it --rm alpine sh', output: '/ #' },
    { cmd: 'kubectl get pods -n platform', output: 'platform-api-7d9f8c   1/1   Running   0   2d' },
    { cmd: 'go build ./...', output: 'Build complete.' },
    { cmd: 'pwsh -c Get-AzContext', output: 'Account: craig@craigthacker.dev  Environment: AzureCloud' },
    { cmd: 'mdatp health', output: 'healthy: true  licensed: true  engine_version: 101.24092.0004' },
    { cmd: 'nmap -sC -sV -oN scan.txt 10.0.1.1', output: 'PORT   STATE SERVICE VERSION  22/tcp open  ssh  OpenSSH 8.9' },
];

type Phase = 'typing' | 'output' | 'pause';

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
    const [cmdIdx, setCmdIdx] = useState(0);
    const [typed, setTyped] = useState('');
    const [showOutput, setShowOutput] = useState(false);
    const [phase, setPhase] = useState<Phase>('typing');
    const reducedMotion = useReducedMotion();

    // Animation state machine. With reduced motion nothing is scheduled, and the first
    // command is shown whole with its output.
    useEffect(() => {
        if (reducedMotion) return;
        const current = commands[cmdIdx];

        if (phase === 'typing') {
            if (typed.length < current.cmd.length) {
                const t = setTimeout(
                    () => setTyped(current.cmd.slice(0, typed.length + 1)),
                    55 + Math.random() * 35,
                );
                return () => clearTimeout(t);
            }
            const t = setTimeout(() => {
                setShowOutput(true);
                setPhase('output');
            }, 480);
            return () => clearTimeout(t);
        }

        if (phase === 'output') {
            const t = setTimeout(() => {
                setShowOutput(false);
                setPhase('pause');
            }, 1800);
            return () => clearTimeout(t);
        }

        if (phase === 'pause') {
            const t = setTimeout(() => {
                setTyped('');
                setCmdIdx((i) => (i + 1) % commands.length);
                setPhase('typing');
            }, 350);
            return () => clearTimeout(t);
        }
    }, [phase, typed, cmdIdx, reducedMotion]);

    const current = reducedMotion ? commands[0] : commands[cmdIdx];
    const command = reducedMotion ? current.cmd : typed;
    const outputShown = reducedMotion || showOutput;

    return (
        // One image to a screen reader, so it is not read out a letter at a time
        <div
            role="img"
            aria-label="An animated terminal typing commands I use day to day: az, terraform, ldo, kubectl and more"
            className="rounded-lg overflow-hidden border border-neutral-700 bg-neutral-900 shadow-xl font-mono text-sm"
        >
            {/* Title bar */}
            <div className="flex items-center gap-1.5 px-4 py-2.5 bg-neutral-800 border-b border-neutral-700">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 text-xs text-neutral-400">craig@devbox: ~</span>
            </div>

            {/* Terminal body: tall enough for a command and its output wrapped onto two lines
                each on a small phone, so the page below never moves */}
            <div className="px-4 py-4 h-32 sm:h-24 flex flex-col justify-start gap-1">
                <div className="flex items-start gap-2">
                    <span className="text-green-400 select-none flex-shrink-0">$</span>
                    <span className="text-neutral-100 [overflow-wrap:anywhere]">
                        {command}
                        <span className="inline-block w-2 h-4 bg-green-400 align-text-bottom ml-px animate-blink motion-reduce:animate-none" />
                    </span>
                </div>
                {outputShown && (
                    <div className="text-neutral-400 pl-4 text-xs leading-relaxed [overflow-wrap:anywhere]">
                        {current.output}
                    </div>
                )}
            </div>
        </div>
    );
}
