export function About() {
    return (
        <section id="about" className="py-16 border-t border-neutral-200 dark:border-neutral-800 -scroll-mt-4">
            <div className="max-w-4xl mx-auto px-4">
                <p className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">about</p>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                    Who I am
                </h2>
                <div className="space-y-4 text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-prose">
                    <p>
                        So how did I end up in security? Computer networking at university, then a postgrad in
                        information security, so in hindsight it was a fairly direct route. It didn&apos;t feel
                        direct: DevOps and platform engineering came first, then data platforms, MLOps and
                        engineering leadership. For me it is all still software engineering. I write the code, I
                        build the pipelines, and I own the infrastructure underneath.
                    </p>
                    <p>
                        Right now I&apos;m leading on DevSecOps, and not only in the cloud: I do on-prem too. So
                        what do I mean by that? Microsoft Defender and Sentinel, detections and threat hunting kept
                        as code, CSPM, endpoint protection, and identity with Entra ID and PIM. Most of the
                        automation behind it is platform engineering applied to security, and that suits me well.
                    </p>
                    <p>
                        And yes, I write real code, not just KQL. Day to day it is mainly Python, PowerShell and
                        Bash. ldo, my command line tool, is written in Python and again in Go, My SOC Shift is C#,
                        and this site is TypeScript. Those last three are newer to me, and I learn by building
                        things. You will find most of it under{' '}
                        <a
                            href="#libredevops"
                            className="text-green-700 dark:text-green-300 hover:underline font-medium"
                        >
                            Libre DevOps
                        </a>
                        , along with the Terraform modules and the standards they are built to. I build AI
                        agents as well, for Microsoft 365 Copilot and Security Copilot, but only a little ML.
                    </p>
                </div>
            </div>
        </section>
    );
}
