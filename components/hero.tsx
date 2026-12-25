import Image from 'next/image';
import { siteConfig } from '@/lib/site';
import { Certs } from './certs';
import { Terminal } from './terminal';

export function Hero() {
    return (
        <section className="py-20 md:py-28">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-10">
                    <div className="flex-1">
                        <p className="font-mono text-green-700 dark:text-green-300 text-sm mb-3">
                            hello, world
                        </p>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-4">
                            {siteConfig.name}
                        </h1>
                        <p className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 font-medium mb-6">
                            {siteConfig.title}
                        </p>
                        <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed mb-10">
                            I do DevSecOps, on-prem as well as in the cloud, with a bit of AI in there too. I
                            write real code, not just queries, and I build platforms for regulated
                            environments, because you can&apos;t secure what you don&apos;t understand. Azure is
                            home, but I&apos;ll have a go at anything else.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <a
                                href={siteConfig.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-neutral-900 dark:bg-neutral-100 text-neutral-100 dark:text-neutral-900 text-sm font-medium hover:bg-neutral-700 dark:hover:bg-neutral-300 transition-colors"
                            >
                                GitHub
                            </a>
                            <a
                                href={`mailto:${siteConfig.email}`}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-sm font-medium hover:border-green-700 hover:text-green-700 dark:hover:border-green-300 dark:hover:text-green-300 transition-colors"
                            >
                                Get in touch
                            </a>
                            <a
                                href={siteConfig.libredevops}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400 text-sm font-medium hover:bg-violet-500/20 hover:border-violet-500 transition-colors"
                            >
                                Libre DevOps
                            </a>
                            <Certs />
                        </div>
                    </div>

                    <div className="flex-shrink-0 flex justify-center md:justify-end">
                        <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden ring-4 ring-green-700/20 dark:ring-green-300/20">
                            <Image
                                src="/craigthacker.webp"
                                alt="Craig Thacker"
                                fill
                                className="object-cover"
                                preload
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-10 print:hidden">
                    <Terminal />
                </div>
            </div>
        </section>
    );
}
