import { siteConfig } from '@/lib/site';
import { securityTxt } from '@/lib/security-txt';

// Written to a file at build time: the site is a static export
export const dynamic = 'force-static';

export function GET() {
    return new Response(securityTxt({ url: siteConfig.url, email: siteConfig.email, now: new Date() }), {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
}
