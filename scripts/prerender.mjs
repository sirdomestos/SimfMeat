// Пререндер: после обычной сборки превращает каждую страницу в готовый HTML-файл
// (dist/products/index.html и т. д.). Поисковики и посетители без JavaScript сразу видят
// текст, а подстраницы отдаются с кодом 200, а не 404.
import { build, loadEnv } from 'vite';
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { indexablePages, canonicalPath, headTags } from '../src/seo-data.js';

const env = { ...loadEnv('production', '.', 'VITE_'), ...Object.fromEntries(Object.entries(process.env).filter(([k]) => k.startsWith('VITE_'))) };
const siteUrl = (env.VITE_SITE_URL || 'https://example.com').replace(/\/+$/, '');

const DIST = path.resolve('dist');
const SERVER_OUT = path.resolve('dist-server');

// 1. Серверная сборка приложения (нужна только на время пререндера)
await build({
    logLevel: 'warn',
    build: { ssr: 'src/entry-server.jsx', outDir: SERVER_OUT, emptyOutDir: true },
});

const { render } = await import(pathToFileURL(path.join(SERVER_OUT, 'entry-server.js')).href);
const template = await readFile(path.join(DIST, 'index.html'), 'utf8');

if (!template.includes('<!--seo-head-->') || !template.includes('<div id="root"></div>')) {
    throw new Error('В dist/index.html не найдены <!--seo-head--> или <div id="root"></div>');
}

// 2. Каждая страница → HTML-файл в своей папке
for (const page of indexablePages()) {
    const body = await render(page.path);
    const html = template
        .replace('<!--seo-head-->', headTags(page, siteUrl))
        .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);

    const dir = path.join(DIST, canonicalPath(page.path));
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), html);
    console.log(`prerender: ${canonicalPath(page.path)} (${(html.length / 1024).toFixed(0)} КБ)`);
}

await rm(SERVER_OUT, { recursive: true, force: true });
