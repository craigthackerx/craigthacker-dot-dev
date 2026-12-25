import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './fade-in';
import { projects } from '@/lib/projects';
import { siteConfig } from '@/lib/site';

export function LibreDevOps() {
    return (
        <section
            id="libredevops"
            className="py-16 border-t border-neutral-200 dark:border-neutral-800 -scroll-mt-4"
        >
            <div className="max-w-4xl mx-auto px-4">
                <FadeIn>
                    <p className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">open source</p>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                        Libre DevOps
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-prose mb-8">
                        <a
                            href={siteConfig.libredevops}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-700 dark:text-green-300 hover:underline font-medium"
                        >
                            Libre DevOps
                        </a>{' '}
                        is where I publish the modules, tools and standards that are useful on more than one
                        project. Everything is MIT licensed: fork it, copy and paste it, tweak it and sell it for
                        millions, completely up to you!
                    </p>
                </FadeIn>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {projects.map((project, i) => (
                        <FadeIn
                            key={project.name}
                            delay={(i % 2) * 80}
                            className="flex flex-col sm:last:odd:col-span-2 p-5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
                        >
                            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                                {project.name}
                            </h3>
                            <p className="font-mono text-xs text-green-700 dark:text-green-300 mt-1 mb-3">
                                {project.figure}
                            </p>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
                                {project.summary}
                            </p>
                            {project.install && (
                                <p className="font-mono text-xs text-neutral-700 dark:text-neutral-300 bg-neutral-200/60 dark:bg-neutral-800 rounded px-3 py-2 mb-4 [overflow-wrap:anywhere]">
                                    <span className="text-green-800 dark:text-green-300 select-none">
                                        {project.prompt ?? '$'}{' '}
                                    </span>
                                    {project.install}
                                </p>
                            )}
                            <ul className="flex flex-wrap gap-x-4 gap-y-2 mt-auto">
                                {project.links.map((link) => (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-green-700 dark:hover:text-green-300 transition-colors"
                                        >
                                            {link.label}
                                            <ArrowUpRight size={14} aria-hidden="true" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn className="flex flex-wrap gap-3 mt-8">
                    <a
                        href={siteConfig.libredevops}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-green-700 text-white text-sm font-medium hover:bg-green-800 transition-colors"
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
                </FadeIn>
            </div>
        </section>
    );
}
