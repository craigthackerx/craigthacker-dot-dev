import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { About } from '@/components/about';
import { Skills } from '@/components/skills';
import { LibreDevOps } from '@/components/libre-devops';
import { Footer } from '@/components/footer';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({ path: '/' });

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <Skills />
                <LibreDevOps />
            </main>
            <Footer />
        </>
    );
}
