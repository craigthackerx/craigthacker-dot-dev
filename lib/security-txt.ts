// The site's security.txt (RFC 9116): where to report a security problem. The file has to say
// when it goes out of date, less than a year ahead. The site is rebuilt every morning, so the
// date moves on by itself.
const DAYS_VALID = 330;

export function securityTxt({ url, email, now }: { url: string; email: string; now: Date }): string {
    const expires = new Date(now.getTime() + DAYS_VALID * 24 * 60 * 60 * 1000);
    return [
        `Contact: mailto:${email}`,
        `Expires: ${expires.toISOString().slice(0, 10)}T00:00:00Z`,
        'Preferred-Languages: en',
        `Canonical: ${url}/.well-known/security.txt`,
        '',
    ].join('\n');
}
