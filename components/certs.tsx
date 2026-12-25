import Image from 'next/image';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { appliedSkills, appliedSkillsThoughts, certs, credly, expiredCerts, inDate, learn, levels } from '@/lib/certs';
import type { Earned } from '@/lib/certs';

const day = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
    return (
        <>
            <h3 className="mt-5 mb-1 text-sm font-bold text-neutral-900 dark:text-neutral-100">{title}</h3>
            {note && <p className="mb-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{note}</p>}
            <ul className="flex flex-col">{children}</ul>
        </>
    );
}

interface RowProps {
    href: string;
    image: string;
    name: string;
    score?: number;
    thoughts?: string;
    // The small line under the name
    children: ReactNode;
}

function Row({ href, image, name, score, thoughts, children }: RowProps) {
    return (
        <li>
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-2 py-1.5 -mx-2 rounded-md text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
                <Image src={image} alt="" width={48} height={48} loading="lazy" />
                <span className="flex-1">
                    <span className="block text-neutral-900 dark:text-neutral-100">{name}</span>
                    <span className="block text-neutral-600 dark:text-neutral-400">{children}</span>
                </span>
            </a>
            {thoughts && (
                // One name for them all, so opening one closes the last
                <details name="thoughts" className="group ml-15 mb-2 text-sm">
                    <summary className="flex items-center gap-3 w-fit list-none [&::-webkit-details-marker]:hidden cursor-pointer text-xs text-neutral-600 dark:text-neutral-400">
                        <span className="px-2 py-1 rounded border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 group-hover:border-green-700 group-hover:text-green-700 dark:group-hover:border-green-300 dark:group-hover:text-green-300 transition-colors">
                            My thoughts<span className="sr-only"> on {name}</span>
                        </span>
                        {score && <span>Difficulty {score}/10</span>}
                    </summary>
                    <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">{thoughts}</p>
                </details>
            )}
        </li>
    );
}

function EarnedList({ title, note, list }: { title: string; note?: string; list: Earned[] }) {
    return (
        <Section title={title} note={note}>
            {list.map((item) => (
                <Row key={item.name} {...item}>
                    Earned in {item.year}
                </Row>
            ))}
        </Section>
    );
}

// A text link and the panel it opens. The browser's own popover does the work: Escape or a click
// outside closes it, there is no script, and the pictures load only once it is open.
export function Certs() {
    const current = inDate(certs, new Date().toISOString().slice(0, 10));

    return (
        <>
            <button
                type="button"
                popoverTarget="certs"
                className="py-1 cursor-pointer text-green-700 dark:text-green-300 hover:underline font-medium"
            >
                See my certs
            </button>
            <div
                id="certs"
                popover="auto"
                role="dialog"
                aria-labelledby="certs-title"
                className="m-auto w-[min(28rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 font-sans backdrop:bg-black/50"
            >
                <div className="sticky -top-5 -mx-5 -mt-5 px-5 pt-5 pb-3 flex items-center justify-between gap-4 bg-white dark:bg-neutral-900">
                    <h2 id="certs-title" className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                        Certifications
                    </h2>
                    <button
                        type="button"
                        popoverTarget="certs"
                        popoverTargetAction="hide"
                        aria-label="Close"
                        className="p-3 -m-2 rounded-md cursor-pointer text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    >
                        <X size={16} />
                    </button>
                </div>
                <p className="mb-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    As for university: &quot;Education&apos;s purpose is to replace an empty mind with an open
                    one&quot;, a line credited to Malcolm Forbes.
                </p>
                <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <a
                        href={credly}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-700 dark:text-green-300 hover:underline font-medium"
                    >
                        Older badges on Credly
                    </a>
                    <a
                        href={learn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-700 dark:text-green-300 hover:underline font-medium"
                    >
                        Training on Microsoft Learn
                    </a>
                </p>
                {Object.entries(levels).map(([level, title]) => {
                    const list = current.filter((cert) => cert.level === level);
                    return (
                        list.length > 0 && (
                            <Section key={level} title={title}>
                                {list.map((cert) => (
                                    <Row key={cert.name} {...cert}>
                                        {cert.issuer}
                                        {cert.expires && `, valid to ${day.format(new Date(cert.expires))}`}
                                    </Row>
                                ))}
                            </Section>
                        )
                    );
                })}
                <EarnedList title="Since expired" list={expiredCerts} />
                <EarnedList title="Microsoft Applied Skills" note={appliedSkillsThoughts} list={appliedSkills} />
            </div>
        </>
    );
}
