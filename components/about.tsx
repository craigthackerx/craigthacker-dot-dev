export function About() {
    return (
        <section id="about" className="py-16 border-t border-neutral-200 dark:border-neutral-800">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">about</h2>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                    Who I am
                </h3>
                <div className="space-y-4 text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                    <p>
                        At the core I&apos;m a DevOps and platform engineer - the kind that&apos;s worked across cloud infrastructure,
                        CI/CD pipelines, data platforms, and engineering leadership before landing where I am now.
                        That breadth tends to be useful: I understand enough of the full picture to make decisions
                        that don&apos;t just solve today&apos;s problem and create tomorrow&apos;s.
                    </p>
                    <p>
                        Currently I&apos;m leading on Microsoft Defender and cloud security engineering - CSPM, endpoint,
                        and the automation that keeps environments compliant at scale. Azure is home territory throughout
                        all of it, though the platform and IaC work never really stops running alongside.
                        You can&apos;t do security well on a platform you don&apos;t understand end to end.
                    </p>
                    <p>
                        Outside work I&apos;m usually in Terraform or writing Go, and lately trying to get properly good at
                        C# and Next.js rather than just functional. MLOps keeps pulling me back in too - it sits
                        at an interesting intersection of the things I&apos;ve worked on and I haven&apos;t finished poking at it yet.
                    </p>
                </div>
            </div>
        </section>
    );
}
