// What the terminal in the hero types, and how it steps through it.

export interface Example {
    cmd: string;
    // What the command prints: the whole of it, or the line that says how it went. Names,
    // ids and counts are made up or come from the vendor's own documentation.
    output: string;
}

export const examples: Example[] = [
    { cmd: 'az account show --query name -o tsv', output: 'Contoso Sandbox' },
    { cmd: 'terraform validate', output: 'Success! The configuration is valid.' },
    { cmd: 'uv tool install libre-devops-helpers', output: 'Installed 1 executable: ldo' },
    { cmd: 'ldo terraform sort -r --check', output: '0 of 4 not in order' },
    { cmd: 'aws sts get-caller-identity --query Account --output text', output: '123456789012' },
    { cmd: 'docker run --rm hello-world', output: 'Hello from Docker!' },
    { cmd: 'kubectl get pod web-0 --no-headers', output: 'web-0   1/1   Running   0     9d' },
    { cmd: 'go run golang.org/x/example/hello@latest', output: 'Hello, world!' },
    { cmd: "pwsh -c '(Get-AzContext).Environment.Name'", output: 'AzureCloud' },
    // The Nmap project keeps this host for people to scan
    { cmd: 'nmap -p 22 scanme.nmap.org', output: 'PORT   STATE SERVICE\n22/tcp open  ssh' },
    { cmd: 'mdatp health --field healthy', output: 'true' },
    { cmd: 'ldo xdr detections check', output: '12 rule file(s), 3 continuous: 0 error(s), 0 warning(s)' },
];

// One moment of the animation: which example, how much of its command is typed, and
// whether its output has been printed.
export interface Frame {
    example: number;
    typed: number;
    printed: boolean;
}

export const firstFrame: Frame = { example: 0, typed: 0, printed: false };

export interface Step {
    frame: Frame;
    // Milliseconds to wait before showing it
    wait: number;
}

// The step after this one, or null when the last command has printed its output: the
// terminal plays through once and rests there.
export function nextStep(frame: Frame, list: Example[] = examples): Step | null {
    if (frame.printed) {
        if (frame.example + 1 >= list.length) return null;
        return { frame: { example: frame.example + 1, typed: 0, printed: false }, wait: 1800 };
    }
    if (frame.typed < list[frame.example].cmd.length) {
        const wait = frame.typed === 0 ? 400 : 55 + Math.random() * 35;
        return { frame: { ...frame, typed: frame.typed + 1 }, wait };
    }
    return { frame: { ...frame, printed: true }, wait: 480 };
}
