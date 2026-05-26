interface SkillGroup {
    category: string;
    items: string[];
}

const skills: SkillGroup[] = [
    {
        category: 'Cloud',
        items: ['Microsoft Azure', 'AWS', 'Hybrid / Multi-cloud'],
    },
    {
        category: 'Infrastructure as Code',
        items: ['Terraform', 'Bicep', 'Azure Resource Manager', 'Pulumi'],
    },
    {
        category: 'Containers & Orchestration',
        items: ['Kubernetes (AKS / EKS)', 'Docker', 'Helm', 'ArgoCD'],
    },
    {
        category: 'Languages',
        items: ['Go', 'Python', 'PowerShell', 'TypeScript', 'C#', 'Bash'],
    },
    {
        category: 'Security',
        items: ['Microsoft Defender', 'Cloud Security Engineering', 'CSPM', 'Zero Trust', 'DevSecOps'],
    },
    {
        category: 'Data & MLOps',
        items: ['Databricks', 'Data Platform Engineering', 'MLOps'],
    },
    {
        category: 'Practices',
        items: ['Platform Engineering', 'Agile / DevOps', 'FinOps', 'GitOps', 'CI/CD'],
    },
    {
        category: 'Observability',
        items: ['Azure Monitor', 'Grafana', 'Prometheus', 'OpenTelemetry'],
    },
];

export function Skills() {
    return (
        <section id="skills" className="py-16 border-t border-neutral-200 dark:border-neutral-800">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">expertise</h2>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-8">
                    What I work with
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {skills.map((group) => (
                        <div
                            key={group.category}
                            className="p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
                        >
                            <h4 className="font-mono text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-3">
                                {group.category}
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="inline-block px-2.5 py-1 rounded text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
