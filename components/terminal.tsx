'use client';

import { useEffect, useState } from 'react';

const commands: { cmd: string; output: string }[] = [
    { cmd: 'az account show', output: '{ "name": "prod-platform", "state": "Enabled" }' },
    { cmd: 'terraform init', output: 'Initializing the backend... Success!' },
    { cmd: 'aws sts assume-role --role-arn arn:aws:iam::123456789012:role/platform-deployer', output: 'Credentials assumed.' },
    { cmd: 'docker run -it --rm alpine sh', output: '/ #' },
    { cmd: 'kubectl get pods -n platform', output: 'platform-api-7d9f8c   1/1   Running   0   2d' },
    { cmd: 'go build ./...', output: 'Build complete.' },
    { cmd: 'pwsh -c Get-AzContext', output: 'Account: craig@craigthacker.dev  Environment: AzureCloud' },
    { cmd: 'mdatp health', output: 'healthy: true  licensed: true  engine_version: 101.24092.0004' },
    { cmd: 'mdatp threat list', output: 'No active threats detected.' },
    { cmd: 'nmap -sV --open -p 443,8080,8443 10.0.0.0/24', output: 'Starting Nmap 7.95 ... Host: 10.0.0.5  443/tcp open  https' },
    { cmd: 'nmap -sC -sV -oN scan.txt 10.0.1.1', output: 'PORT   STATE SERVICE VERSION\n22/tcp open  ssh     OpenSSH 8.9' },
    { cmd: 'mdatp exclusion list', output: 'Path exclusions: /tmp/build  /opt/agent' },
];

type Phase = 'typing' | 'output' | 'pause';

export function Terminal() {
    const [cmdIdx, setCmdIdx] = useState(0);
    const [typed, setTyped] = useState('');
    const [showOutput, setShowOutput] = useState(false);
    const [phase, setPhase] = useState<Phase>('typing');
    const [cursorOn, setCursorOn] = useState(true);

    // Blinking cursor
    useEffect(() => {
        const t = setInterval(() => setCursorOn((v) => !v), 530);
        return () => clearInterval(t);
    }, []);

    // Animation state machine
    useEffect(() => {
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
    }, [phase, typed, cmdIdx]);

    return (
        <div className="rounded-lg overflow-hidden border border-neutral-700 bg-neutral-900 shadow-xl font-mono text-sm">
            {/* Title bar */}
            <div className="flex items-center gap-1.5 px-4 py-2.5 bg-neutral-800 border-b border-neutral-700">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 text-xs text-neutral-400">craig@devbox: ~</span>
            </div>

            {/* Terminal body */}
            <div className="px-4 py-4 h-24 flex flex-col justify-start gap-1">
                <div className="flex items-start gap-2">
                    <span className="text-green-400 select-none flex-shrink-0">$</span>
                    <span className="text-neutral-100 break-all">
                        {typed}
                        <span
                            className="inline-block w-2 h-4 bg-green-400 align-text-bottom ml-px"
                            style={{ opacity: cursorOn ? 1 : 0 }}
                        />
                    </span>
                </div>
                {showOutput && (
                    <div className="text-neutral-400 pl-4 text-xs leading-relaxed">
                        {commands[cmdIdx].output}
                    </div>
                )}
            </div>
        </div>
    );
}
