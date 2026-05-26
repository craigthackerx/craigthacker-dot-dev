import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { MemeGrid } from '@/components/meme-grid';

export default function MemesPage() {
    return (
        <>
            <Navbar />
            <main className="max-w-4xl mx-auto px-4 py-16">
                <h2 className="font-mono text-green-700 dark:text-green-300 text-sm mb-2">entertainment</h2>
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-3">Memes</h1>
                <p className="text-neutral-500 dark:text-neutral-400 text-sm mb-10 max-w-xl">
                    Click any image to open it. Use arrow keys or the buttons to navigate.
                </p>

                <MemeGrid />

                <p className="mt-10 text-xs text-neutral-400 dark:text-neutral-600 italic">
                    Disclaimer: I am not the original creator of all of these memes. For entertainment and educational purposes only.
                </p>
            </main>
            <Footer />
        </>
    );
}
