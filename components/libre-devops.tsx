import { FadeIn } from './fade-in';
import { siteConfig } from '@/lib/site';

export function LibreDevOps() {
    return (
        <section
            id="libredevops"
            className="py-16 border-t border-neutral-200 dark:border-neutral-800"
        >
            <div className="max-w-4xl mx-auto px-4">
                <FadeIn threshold={0.1}>
                    <h2 className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">open source</h2>
                    <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                        Libre DevOps
                    </h3>
                </FadeIn>
                <FadeIn
                    threshold={0.1}
                    delay={150}
                    className="p-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 max-w-2xl"
                >
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                        <a
                            href={siteConfig.libredevops}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-700 dark:text-green-300 hover:underline font-medium"
                        >
                            Libre DevOps
                        </a>{' '}
                        is my technical portfolio and experimentation space - where I publish reusable modules,
                        patterns, and ideas that deserve to live beyond a single project. Some things are polished.
                        Some are explorations. All of it is practical.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <a
                            href={siteConfig.libredevops}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-green-700 dark:bg-green-600 text-white text-sm font-medium hover:bg-green-800 dark:hover:bg-green-500 transition-colors"
                        >
                            Visit libredevops.org
                        </a>
                        <a
                            href={siteConfig.libredevopsGithub}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-sm font-medium hover:border-green-700 hover:text-green-700 dark:hover:border-green-300 dark:hover:text-green-300 transition-colors"
                        >
                            GitHub org
                        </a>
                        <a
                            href={siteConfig.terraform}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-sm font-medium hover:border-green-700 hover:text-green-700 dark:hover:border-green-300 dark:hover:text-green-300 transition-colors"
                        >
                            Terraform Registry
                        </a>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
