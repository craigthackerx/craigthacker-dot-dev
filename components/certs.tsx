import Image from 'next/image';
import { X } from 'lucide-react';
import { certs, credly, earlierCerts, inDate, learn } from '@/lib/certs';

const day = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

// A button and the panel it opens. The browser's own popover does the work: Escape or a click
// outside closes it, there is no script, and the pictures load only once it is open.
export function Certs() {
    const current = inDate(certs, new Date().toISOString().slice(0, 10));

    return (
        <>
            <button
                type="button"
                popoverTarget="certs"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-sm font-medium cursor-pointer hover:border-green-700 hover:text-green-700 dark:hover:border-green-300 dark:hover:text-green-300 transition-colors print:hidden"
            >
                Certs
            </button>
            <div
                id="certs"
                popover="auto"
                role="dialog"
                aria-labelledby="certs-title"
                className="m-auto w-[min(28rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 backdrop:bg-black/50"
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
                    Experience beats certs, but certs beat guessing. And university? &quot;Education&apos;s
                    purpose is to replace an empty mind with an open one&quot;, a line credited to Malcolm Forbes.
                </p>
                <ul className="flex flex-col gap-1">
                    {current.map((cert) => (
                        <li key={cert.href}>
                            <a
                                href={cert.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-2 -mx-2 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                <Image src={cert.image} alt="" width={72} height={72} loading="lazy" />
                                <span className="text-sm">
                                    <span className="block font-medium text-neutral-900 dark:text-neutral-100">{cert.name}</span>
                                    <span className="block text-neutral-600 dark:text-neutral-400">{cert.issuer}</span>
                                    <span className="block text-neutral-600 dark:text-neutral-400">
                                        Valid to {day.format(new Date(cert.expires))}
                                    </span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
                <h3 className="mt-5 text-sm font-bold text-neutral-900 dark:text-neutral-100">Earned earlier</h3>
                <p className="mt-1 mb-2 text-sm text-neutral-600 dark:text-neutral-400">
                    The year is when I earned it. Not all of them are still in date.
                </p>
                <ul className="flex flex-col">
                    {earlierCerts.map((cert) => (
                        <li key={cert.href}>
                            <a
                                href={cert.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 px-2 py-1 -mx-2 rounded-md text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            >
                                <Image src={cert.image} alt="" width={40} height={40} loading="lazy" />
                                <span className="flex-1 text-neutral-900 dark:text-neutral-100">{cert.name}</span>
                                <span className="text-neutral-600 dark:text-neutral-400 tabular-nums">{cert.year}</span>
                            </a>
                        </li>
                    ))}
                </ul>
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <a
                        href={credly}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-700 dark:text-green-300 hover:underline font-medium"
                    >
                        All badges on Credly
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
            </div>
        </>
    );
}
