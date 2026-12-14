import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

// Written to a file at build time: the site is a static export
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: `${siteConfig.url}/`, priority: 1 },
        { url: `${siteConfig.url}/memes/`, priority: 0.3 },
    ];
}
