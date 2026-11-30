import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Страницы, которые попадают в sitemap.xml
const SITEMAP_PATHS = ['/', '/products', '/business', '/news', '/contacts']

// Генерирует robots.txt и sitemap.xml и подставляет адрес сайта в index.html.
// Адрес задаётся ОДИН раз — в .env: VITE_SITE_URL=https://ваш-домен.ru
function seoFiles(siteUrl) {
  return {
    name: 'seo-files',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    // GitHub Pages не знает про клиентские маршруты: на /products отдаст 404.html,
    // поэтому кладём туда тот же index.html — приложение само откроет нужную страницу
    closeBundle() {
      try { copyFileSync(resolve('dist/index.html'), resolve('dist/404.html')) } catch { /* dev */ }
    },
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10)
      const urls = SITEMAP_PATHS.map(
        (p) => `  <url>\n    <loc>${siteUrl}${p === '/' ? '/' : p}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
      ).join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /skeleton\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || 'https://example.com').replace(/\/+$/, '')

  if (!env.VITE_SITE_URL && mode === 'production') {
    console.warn(
      '\n⚠ VITE_SITE_URL не задан — в sitemap/canonical подставлен https://example.com.\n' +
      '  Создайте файл .env со строкой VITE_SITE_URL=https://ваш-домен.ru и пересоберите.\n',
    )
  }

  return {
    base: env.VITE_BASE || '/',
    // В режиме разработки запросы к API и фото уходят на локальный сервер (npm run server)
    server: {
      proxy: {
        '/api': 'http://localhost:3000',
        '/uploads': 'http://localhost:3000',
      },
    },
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
    plugins: [
      react({
        babel: {
          plugins: [['babel-plugin-react-compiler']],
        },
      }),
      seoFiles(siteUrl),
    ],
  }
})
