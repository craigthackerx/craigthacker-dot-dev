import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

// A short address for My SOC Shift. Its page is on libredevops.org, and this one sends people
// there: GitHub Pages cannot answer with a redirect, so the page asks the browser to go.
export const metadata: Metadata = {
    title: 'My SOC Shift',
    description: 'My SOC Shift has its page on libredevops.org.',
    alternates: { canonical: siteConfig.mySocShift },
    openGraph: { title: 'My SOC Shift', url: siteConfig.mySocShift, images: ['/og.png'] },
};

export default function MySocShift() {
    return (
        <main id="main" className="max-w-4xl mx-auto px-4 py-24">
            <meta httpEquiv="refresh" content={`0; url=${siteConfig.mySocShift}`} />
            <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">My SOC Shift</h1>
            <p className="text-neutral-600 dark:text-neutral-400">
                This page is on libredevops.org:{' '}
                <a
                    href={siteConfig.mySocShift}
                    className="text-green-700 dark:text-green-300 underline font-medium"
                >
                    open My SOC Shift
                </a>
                .
            </p>
        </main>
    );
}
