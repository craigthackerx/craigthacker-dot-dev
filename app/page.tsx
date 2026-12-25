import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { About } from '@/components/about';
import { Skills } from '@/components/skills';
import { LibreDevOps } from '@/components/libre-devops';
import { Certs } from '@/components/certs';
import { Footer } from '@/components/footer';
import { pageMetadata } from '@/lib/metadata';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({ path: '/' });

// Who the page is about, for search engines: only what the page itself shows
const person = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${siteConfig.url}/`,
    name: siteConfig.name,
    inLanguage: 'en-GB',
    mainEntity: {
        '@type': 'Person',
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        description: siteConfig.description,
        url: `${siteConfig.url}/`,
        image: `${siteConfig.url}/craigthacker.jpg`,
        sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.keybase],
    },
};

export default function Home() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
            <Navbar current="/" />
            <main id="main">
                <Hero />
                <About />
                <Skills />
                <LibreDevOps />
            </main>
            <Footer>
                <Certs />
            </Footer>
        </>
    );
}
