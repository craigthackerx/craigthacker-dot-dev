import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

// The picture shown when a link to the site is shared. It is drawn at build time from the
// site's own name, title and photo, and written to /og.png: a real file name, so that GitHub
// Pages serves it as an image.
export const dynamic = 'force-static';

const WIDTH = 1200;
const HEIGHT = 630;
const PHOTO = 300;

const font = (file: string) => readFile(path.join(process.cwd(), 'app/og.png/fonts', file));

export async function GET() {
    const photo = await readFile(path.join(process.cwd(), 'public/craigthacker.jpg'));
    const [regular, bold, mono] = await Promise.all([
        font('Geist-Regular.ttf'),
        font('Geist-Bold.ttf'),
        font('GeistMono-Regular.ttf'),
    ]);
    const photoUrl = `data:image/jpeg;base64,${photo.toString('base64')}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 80px',
                    backgroundColor: '#0a0a0a',
                    borderBottom: '12px solid #15803d',
                    color: '#f5f5f5',
                }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 660 }}>
                    <div style={{ display: 'flex', fontFamily: 'Geist Mono', fontSize: 30, color: '#86efac' }}>
                        ~/{siteConfig.name.toLowerCase().replace(' ', '-')}
                    </div>
                    <div style={{ display: 'flex', fontSize: 80, fontWeight: 700, marginTop: 16 }}>
                        {siteConfig.name}
                    </div>
                    <div style={{ display: 'flex', fontSize: 40, color: '#d4d4d4', marginTop: 8 }}>
                        {siteConfig.title}
                    </div>
                    <div style={{ display: 'flex', fontSize: 26, color: '#a3a3a3', marginTop: 36 }}>
                        Cloud and on-prem: Python, Terraform, Microsoft Defender, a bit of AI, and open source at
                        Libre DevOps.
                    </div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element -- drawn by next/og, not a page */}
                <img
                    src={photoUrl}
                    alt=""
                    width={PHOTO}
                    height={PHOTO}
                    style={{
                        borderRadius: PHOTO / 2,
                        border: '8px solid #14532d',
                        objectFit: 'cover',
                    }}
                />
            </div>
        ),
        {
            width: WIDTH,
            height: HEIGHT,
            fonts: [
                { name: 'Geist', data: regular, weight: 400 },
                { name: 'Geist', data: bold, weight: 700 },
                { name: 'Geist Mono', data: mono, weight: 400 },
            ],
        },
    );
}
