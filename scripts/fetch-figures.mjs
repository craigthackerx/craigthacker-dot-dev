#!/usr/bin/env node
// Builds lib/generated/figures.json: the numbers the open source section shows. The latest
// ldo release comes from PyPI, the latest LibreDevOpsHelpers from the PowerShell Gallery, the
// module counts from the Terraform Registry and the cheat sheet count from libredevops.org's
// sitemap. Run before `next build`.
//
// A source that fails keeps the figure already in the file, so the site still builds. Pass
// --strict to fail instead. The file is only rewritten when a figure changes.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'lib', 'generated', 'figures.json');
const STRICT = process.argv.includes('--strict');
const VERSION = /^\d+\.\d+\.\d+$/;

async function get(url) {
    const res = await fetch(url, { headers: { 'User-Agent': 'static-site-build' }, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
    return res;
}

function version(value, source) {
    if (typeof value !== 'string' || !VERSION.test(value)) throw new Error(`${source} gave no release version`);
    return value;
}

async function ldo() {
    const body = await (await get('https://pypi.org/pypi/libre-devops-helpers/json')).json();
    return { ldo: version(body.info?.version, 'PyPI') };
}

async function helpers() {
    const url = "https://www.powershellgallery.com/api/v2/FindPackagesById()?id='LibreDevOpsHelpers'&$filter=IsLatestVersion";
    const feed = await (await get(url)).text();
    return { helpers: version(/<d:Version>([^<]+)<\/d:Version>/.exec(feed)?.[1], 'The PowerShell Gallery') };
}

async function modules() {
    const all = [];
    let url = 'https://registry.terraform.io/v1/modules/libre-devops?limit=100';
    while (url) {
        const page = await (await get(url)).json();
        all.push(...page.modules);
        url = page.meta?.next_url ? new URL(page.meta.next_url, 'https://registry.terraform.io').href : null;
    }
    if (all.length === 0) throw new Error('The Terraform Registry listed no modules');
    return { modules: all.length, azurermModules: all.filter((m) => m.provider === 'azurerm').length };
}

async function cheatsheets() {
    const sitemap = await (await get('https://libredevops.org/sitemap.xml')).text();
    const pages = sitemap.match(/<loc>https:\/\/libredevops\.org\/docs\/cheatsheets\/[^/<]+\/?<\/loc>/g) ?? [];
    if (pages.length === 0) throw new Error('The libredevops.org sitemap listed no cheat sheets');
    return { cheatsheets: pages.length };
}

const current = await readFile(OUT, 'utf8').then(JSON.parse).catch(() => ({}));
const figures = { ...current };
const failed = [];
for (const source of [ldo, helpers, modules, cheatsheets]) {
    try {
        Object.assign(figures, await source());
    } catch (err) {
        failed.push(`${source.name}: ${err.message}`);
    }
}

if (failed.length) {
    console.warn(`figures: ${failed.length} source(s) failed, keeping the figures already in the file\n  ${failed.join('\n  ')}`);
    if (STRICT) process.exit(1);
}

for (const name of ['ldo', 'helpers', 'modules', 'azurermModules', 'cheatsheets']) {
    if (figures[name] === undefined) {
        console.error(`figures: no value for ${name}, and none in ${OUT} to fall back on`);
        process.exit(1);
    }
}

if (JSON.stringify(figures) === JSON.stringify(current)) {
    console.log('figures: unchanged');
} else {
    await mkdir(dirname(OUT), { recursive: true });
    await writeFile(OUT, JSON.stringify(figures, null, 4) + '\n');
    console.log(`figures: ldo ${figures.ldo}, LibreDevOpsHelpers ${figures.helpers}, ${figures.modules} modules (${figures.azurermModules} azurerm), ${figures.cheatsheets} cheat sheets -> ${OUT}`);
}
