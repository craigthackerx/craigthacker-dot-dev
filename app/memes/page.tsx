import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { MemeGrid } from '@/components/meme-grid';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
    path: '/memes/',
    title: 'Memes',
    description: 'DevOps, on-call and Terraform memes, most of them at my own expense.',
});

export default function MemesPage() {
    return (
        <>
            <Navbar current="/memes" />
            <main id="main" className="max-w-4xl mx-auto px-4 py-16">
                <p className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">entertainment</p>
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-3">Memes</h1>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-10 max-w-xl">
                    Open a picture, then use the arrow keys, the buttons or a swipe to see the next.
                </p>

                <MemeGrid />

                <p className="mt-10 text-xs text-neutral-600 dark:text-neutral-400 italic">
                    Disclaimer: I am not the original creator of all of these memes. For entertainment and educational purposes only.
                </p>
            </main>
            <Footer />
        </>
    );
}
