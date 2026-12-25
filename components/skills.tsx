import {
    Activity,
    Box,
    Cloud,
    Code2,
    Database,
    FileCode2,
    GitBranch,
    Shield,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { Certs } from './certs';
import { FadeIn } from './fade-in';

// A group's colours, as whole class names so Tailwind can find them. The chip text is a dark
// shade in the light theme and a light one in the dark theme, so it stays readable (4.5:1 or
// better) on its own tinted background.
interface Tone {
    edge: string;
    icon: string;
    chip: string;
}

const tones = {
    sky: {
        edge: 'border-l-sky-500 dark:border-l-sky-500',
        icon: 'text-sky-700 dark:text-sky-300',
        chip: 'bg-sky-500/10 border-sky-600/30 text-sky-800 dark:border-sky-400/30 dark:text-sky-300',
    },
    violet: {
        edge: 'border-l-violet-500 dark:border-l-violet-500',
        icon: 'text-violet-700 dark:text-violet-300',
        chip: 'bg-violet-500/10 border-violet-600/30 text-violet-800 dark:border-violet-400/30 dark:text-violet-300',
    },
    blue: {
        edge: 'border-l-blue-500 dark:border-l-blue-500',
        icon: 'text-blue-700 dark:text-blue-300',
        chip: 'bg-blue-500/10 border-blue-600/30 text-blue-800 dark:border-blue-400/30 dark:text-blue-300',
    },
    emerald: {
        edge: 'border-l-emerald-500 dark:border-l-emerald-500',
        icon: 'text-emerald-700 dark:text-emerald-300',
        chip: 'bg-emerald-500/10 border-emerald-600/30 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300',
    },
    red: {
        edge: 'border-l-red-500 dark:border-l-red-500',
        icon: 'text-red-700 dark:text-red-300',
        chip: 'bg-red-500/10 border-red-600/30 text-red-800 dark:border-red-400/30 dark:text-red-300',
    },
    amber: {
        edge: 'border-l-amber-500 dark:border-l-amber-500',
        icon: 'text-amber-700 dark:text-amber-300',
        chip: 'bg-amber-500/10 border-amber-600/30 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
    },
    indigo: {
        edge: 'border-l-indigo-500 dark:border-l-indigo-500',
        icon: 'text-indigo-700 dark:text-indigo-300',
        chip: 'bg-indigo-500/10 border-indigo-600/30 text-indigo-800 dark:border-indigo-400/30 dark:text-indigo-300',
    },
    orange: {
        edge: 'border-l-orange-500 dark:border-l-orange-500',
        icon: 'text-orange-700 dark:text-orange-300',
        chip: 'bg-orange-500/10 border-orange-600/30 text-orange-800 dark:border-orange-400/30 dark:text-orange-300',
    },
} satisfies Record<string, Tone>;

interface SkillGroup {
    category: string;
    items: string[];
    icon: ComponentType<{ size?: number }>;
    tone: Tone;
}

const skills: SkillGroup[] = [
    {
        category: 'Languages',
        icon: Code2,
        tone: tones.emerald,
        items: ['Python', 'PowerShell', 'Bash', 'Go', 'C#', 'TypeScript', 'KQL'],
    },
    {
        category: 'Cloud & On-prem',
        icon: Cloud,
        tone: tones.sky,
        items: ['Microsoft Azure', 'AWS', 'On-prem', 'Hybrid / Multi-cloud'],
    },
    {
        category: 'Infrastructure as Code',
        icon: FileCode2,
        tone: tones.violet,
        items: ['Terraform', 'Bicep', 'Azure Resource Manager', 'Pulumi'],
    },
    {
        category: 'Security',
        icon: Shield,
        tone: tones.red,
        items: [
            'Microsoft Defender XDR',
            'Microsoft Sentinel',
            'Entra ID',
            'Detection as Code',
            'Policy as Code',
            'Cloud Security',
            'CSPM',
            'SIEM Integration',
            'Zero Trust',
            'DevSecOps',
        ],
    },
    {
        category: 'Containers & Orchestration',
        icon: Box,
        tone: tones.blue,
        items: ['Kubernetes (AKS / EKS)', 'Docker', 'Helm', 'ArgoCD'],
    },
    {
        category: 'CI/CD & Practices',
        icon: GitBranch,
        tone: tones.indigo,
        items: [
            'GitHub Actions',
            'Azure DevOps',
            'Platform Engineering',
            'GitOps',
            'Agile / DevOps',
            'FinOps',
        ],
    },
    {
        category: 'Data & AI',
        icon: Database,
        tone: tones.amber,
        items: ['Copilot Agents', 'Databricks', 'Data Platform Engineering', 'MLOps'],
    },
    {
        category: 'Observability',
        icon: Activity,
        tone: tones.orange,
        items: ['Azure Monitor', 'Grafana', 'Prometheus', 'OpenTelemetry'],
    },
];

export function Skills() {
    return (
        <section id="skills" className="py-16 border-t border-neutral-200 dark:border-neutral-800 -scroll-mt-4">
            <div className="max-w-4xl mx-auto px-4">
                <FadeIn>
                    <p className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">skills</p>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-8">
                        What I work with
                    </h2>
                </FadeIn>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {skills.map((group, i) => {
                        const Icon = group.icon;
                        return (
                            <FadeIn
                                key={group.category}
                                delay={(i % 2) * 80}
                                className={`p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 border-l-4 ${group.tone.edge}`}
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <span className={group.tone.icon}>
                                        <Icon size={14} />
                                    </span>
                                    <h3 className="font-mono text-xs text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                                        {group.category}
                                    </h3>
                                </div>
                                <ul className="flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <li
                                            key={item}
                                            className={`px-2.5 py-1 rounded text-xs font-medium border ${group.tone.chip}`}
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </FadeIn>
                        );
                    })}
                </div>

                <div className="mt-8 text-neutral-600 dark:text-neutral-400 print:hidden">
                    Experience beats certs, but certs beat guessing. <Certs />
                </div>
            </div>
        </section>
    );
}
