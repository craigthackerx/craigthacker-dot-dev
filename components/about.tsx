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
                        I work in regulated enterprise environments where getting infrastructure wrong isn&apos;t really an option.
                        My day-to-day spans cloud security, platform engineering, and the automation that holds it all together -
                        building systems that delivery teams can move fast on without things quietly falling apart behind them.
                    </p>
                    <p>
                        Azure is where I spend most of my time: designing environments at enterprise scale, building
                        governance automation, and making sure security is a property of the platform rather than
                        something bolted on afterwards. Multi-cloud and hybrid setups are increasingly part of the picture too,
                        and I enjoy finding patterns that travel well between them.
                    </p>
                    <p>
                        Outside work, I&apos;m usually pulling apart Terraform modules, writing more Go than I probably need to,
                        or getting distracted by whatever&apos;s caught my attention - lately that&apos;s been MLOps and data platform
                        engineering. I like problems that reward thinking carefully before touching the keyboard.
                    </p>
                </div>
            </div>
        </section>
    );
}
