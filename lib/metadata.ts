import type { Metadata } from 'next';
import { siteConfig } from './site';

const homeTitle = `${siteConfig.name} - ${siteConfig.title}`;

interface Page {
    // The page's address on the site, with its trailing slash: '/' or '/memes/'
    path: string;
    // Left out for the home page, which takes the site's own title
    title?: string;
    description?: string;
}

// A page's own title, description and address, for search engines (the canonical link) and
// for the preview shown when its link is shared. Next replaces a parent's openGraph whole,
// so every page states all of it.
export function pageMetadata({ path, title, description = siteConfig.description }: Page): Metadata {
    return {
        ...(title && { title }),
        description,
        alternates: { canonical: path },
        openGraph: {
            title: title ? `${title} - ${siteConfig.name}` : homeTitle,
            description,
            url: path,
            siteName: siteConfig.name,
            locale: 'en_GB',
            type: 'website',
            images: [
                {
                    url: '/og.png',
                    width: 1200,
                    height: 630,
                    alt: `${siteConfig.name}, ${siteConfig.title}`,
                },
            ],
        },
    };
}

// What every page starts from: the title pattern, and the home page's preview for any page
// that does not set its own (the 404 page).
export const siteMetadata: Metadata = {
    ...pageMetadata({ path: '/' }),
    // No canonical link here: a page that has one sets it itself
    alternates: undefined,
    title: {
        default: homeTitle,
        template: `%s - ${siteConfig.name}`,
    },
    metadataBase: new URL(siteConfig.url),
    twitter: {
        card: 'summary_large_image',
    },
};
