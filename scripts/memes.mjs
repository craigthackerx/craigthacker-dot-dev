// Prepares the memes page: makes a small thumbnail of every image in public/memes and records
// each image's size, so the page can lay them out before they load.
//
//   npm run memes
//
// Run it after adding or replacing an image, then commit what it changed.
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = 'public/memes';
const THUMBS = path.join(SOURCE, 'thumbs');
const SIZES = 'lib/meme-sizes.json';
// Twice the widest a thumbnail is shown, for sharp screens
const THUMB_WIDTH = 420;

const byNumber = new Intl.Collator('en', { numeric: true });

const files = (await readdir(SOURCE))
    .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
    .sort(byNumber.compare);

await mkdir(THUMBS, { recursive: true });

const sizes = {};
for (const file of files) {
    const image = sharp(path.join(SOURCE, file));
    const { width, height } = await image.metadata();
    sizes[file] = { width, height };

    const thumb = path.join(THUMBS, `${path.parse(file).name}.webp`);
    await image
        .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toFile(thumb);
}

await writeFile(SIZES, `${JSON.stringify(sizes, null, 4)}\n`);
console.log(`${files.length} memes: thumbnails in ${THUMBS}, sizes in ${SIZES}`);
