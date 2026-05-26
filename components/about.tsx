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
                        I studied computer networking at university and followed it with a postgrad in information
                        security - in hindsight, a fairly direct route to where I&apos;ve ended up. The career since has
                        moved through DevOps and platform engineering, into data platforms and MLOps, and now into
                        security engineering, each layer building on the one before rather than replacing it.
                    </p>
                    <p>
                        At the core I&apos;m a software engineer who specialises in platform and cloud - the kind that writes
                        the code, builds the pipelines, and owns the infrastructure underneath. Azure is my primary
                        environment, with AWS and hybrid setups alongside it. I&apos;ve worked across platform engineering,
                        CI/CD, data platforms, AKS and EKS, and engineering leadership before landing where I am now.
                    </p>
                    <p>
                        Currently I&apos;m leading on Microsoft Defender and cloud security engineering - CSPM, endpoint
                        protection, and SIEM integration. The automation that keeps environments compliant and
                        observable at scale is just platform engineering applied to security, and that suits me well.
                        You can&apos;t do security well on a platform you don&apos;t understand end to end.
                    </p>
                    <p>
                        I work mainly in Python, PowerShell, and Bash day-to-day, and I&apos;m actively learning Go,
                        C#, and TypeScript - this site is part of that, built with Next.js. MLOps sits at an
                        interesting intersection of most of the things I&apos;ve worked on and I keep coming back to it.
                    </p>
                </div>
            </div>
        </section>
    );
}
