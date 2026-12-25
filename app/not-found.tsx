import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
    title: 'Page not found',
};

export default function NotFound() {
    return (
        <>
            <Navbar />
            <main id="main" className="max-w-4xl mx-auto px-4 py-24">
                <p className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">404</p>
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                    Page not found
                </h1>
                <div className="rounded-lg border border-neutral-700 bg-neutral-900 font-mono text-sm px-4 py-4 max-w-xl mb-8">
                    <p className="text-neutral-100">
                        <span className="text-green-400 select-none">$ </span>
                        cat this-page
                    </p>
                    <p className="text-neutral-400 text-xs mt-1">cat: this-page: No such file or directory</p>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400 mb-8 max-w-xl">
                    The page you were after has moved or never existed. Everything on this site is one
                    click from the home page.
                </p>
                <div className="flex flex-wrap gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-neutral-900 dark:bg-neutral-100 text-neutral-100 dark:text-neutral-900 text-sm font-medium hover:bg-neutral-700 dark:hover:bg-neutral-300 transition-colors"
                    >
                        Back to the home page
                    </Link>
                    <Link
                        href="/memes"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-sm font-medium hover:border-green-700 hover:text-green-700 dark:hover:border-green-300 dark:hover:text-green-300 transition-colors"
                    >
                        Or have a meme
                    </Link>
                </div>
            </main>
            <Footer />
        </>
    );
}
