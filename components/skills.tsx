'use client';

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
import { useInView } from '@/hooks/use-in-view';

interface SkillGroup {
    category: string;
    items: string[];
    icon: ComponentType<{ size?: number }>;
    color: string;
}

const skills: SkillGroup[] = [
    {
        category: 'Cloud',
        icon: Cloud,
        color: '#0ea5e9',
        items: ['Microsoft Azure', 'AWS', 'Hybrid / Multi-cloud'],
    },
    {
        category: 'Infrastructure as Code',
        icon: FileCode2,
        color: '#8b5cf6',
        items: ['Terraform', 'Bicep', 'Azure Resource Manager', 'Pulumi'],
    },
    {
        category: 'Containers & Orchestration',
        icon: Box,
        color: '#3b82f6',
        items: ['Kubernetes (AKS / EKS)', 'Docker', 'Helm', 'ArgoCD'],
    },
    {
        category: 'Languages',
        icon: Code2,
        color: '#10b981',
        items: ['Python', 'PowerShell', 'Bash', 'Go', 'TypeScript', 'C#'],
    },
    {
        category: 'Security',
        icon: Shield,
        color: '#ef4444',
        items: ['Microsoft Defender', 'CSPM', 'SIEM Integration', 'Zero Trust', 'DevSecOps'],
    },
    {
        category: 'Data & MLOps',
        icon: Database,
        color: '#f59e0b',
        items: ['Databricks', 'Data Platform Engineering', 'MLOps'],
    },
    {
        category: 'Practices',
        icon: GitBranch,
        color: '#6366f1',
        items: ['Platform Engineering', 'CI/CD', 'GitOps', 'Agile / DevOps', 'FinOps'],
    },
    {
        category: 'Observability',
        icon: Activity,
        color: '#f97316',
        items: ['Azure Monitor', 'Grafana', 'Prometheus', 'OpenTelemetry'],
    },
];

export function Skills() {
    const { ref, inView } = useInView({ threshold: 0.05 });

    return (
        <section
            id="skills"
            ref={ref as React.RefObject<HTMLElement>}
            className="py-16 border-t border-neutral-200 dark:border-neutral-800"
        >
            <div className="max-w-4xl mx-auto px-4">
                <div
                    className="transition-[opacity,transform] duration-700 ease-out"
                    style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(16px)' }}
                >
                    <h2 className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">expertise</h2>
                    <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-8">
                        What I work with
                    </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {skills.map((group, i) => {
                        const Icon = group.icon;
                        return (
                            <div
                                key={group.category}
                                className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 border-l-4 transition-[opacity,transform] duration-500 ease-out"
                                style={{
                                    borderLeftColor: group.color,
                                    opacity: inView ? 1 : 0,
                                    transform: inView ? 'none' : 'translateY(20px)',
                                    transitionDelay: inView ? `${i * 60}ms` : '0ms',
                                }}
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <span style={{ color: group.color }}>
                                        <Icon size={14} />
                                    </span>
                                    <h4 className="font-mono text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                                        {group.category}
                                    </h4>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <span
                                            key={item}
                                            className="inline-block px-2.5 py-1 rounded text-xs font-medium border"
                                            style={{
                                                backgroundColor: `${group.color}18`,
                                                color: group.color,
                                                borderColor: `${group.color}35`,
                                            }}
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
