// Всё, что относится к SEO страниц, в одном месте.
// Файл используют и сайт (Seo.jsx), и сборка (sitemap, пререндер), поэтому он без JSX.

export const SITE_NAME = 'Симферопольский мясокомбинат';

// noindex — страница не попадает ни в sitemap, ни в пререндер, ни в выдачу
export const PAGES = {
    home: {
        path: '/',
        title: 'Симферопольский мясокомбинат — колбасы, сосиски, деликатесы в Крыму',
        description: 'Симферопольский мясокомбинат: натуральные колбасы, сосиски, сардельки и мясные деликатесы без химии и консервантов. Свежее мясо и натуральные специи. Симферополь, Крым.',
    },
    products: {
        path: '/products',
        title: 'Продукция — колбасы, сосиски, сардельки, деликатесы | Симферопольский мясокомбинат',
        description: 'Каталог продукции Симферопольского мясокомбината: изделия из свинины и птицы, варёные колбасы, сардельки, сосиски, полукопчёные и сырокопчёные колбасы, халяль, полуфабрикаты.',
    },
    news: {
        path: '/news',
        title: 'Новости — Симферопольский мясокомбинат',
        description: 'Последние новости и обновления Симферопольского мясокомбината: новые продукты, запуск линеек, условия сотрудничества.',
    },
    contacts: {
        path: '/contacts',
        title: 'Контакты — Симферопольский мясокомбинат, ул. Севастопольская, 31',
        description: 'Симферопольский мясокомбинат: г. Симферополь, ул. Севастопольская, 31. Телефон +7 (978) 529-56-07, ежедневно с 8:00 до 20:00. Электронная почта для вопросов и заказов.',
    },
    // Страница ещё не готова (в ней черновой текст), поэтому в поиск не отдаём
    business: {
        path: '/business',
        title: 'Бизнесу — сотрудничество с Симферопольским мясокомбинатом',
        description: 'Условия сотрудничества с Симферопольским мясокомбинатом для бизнеса.',
        noindex: true,
    },
};

export const indexablePages = () => Object.values(PAGES).filter((p) => !p.noindex);

// Единый вид адреса: со слэшем на конце (так GitHub Pages и наш сервер отдают страницы-папки)
export const canonicalPath = (path) => (path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`);

const esc = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Теги для <head> в виде строки — вставляются в готовый HTML при сборке
export function headTags({ title, description, path, noindex }, siteUrl) {
    const url = siteUrl + canonicalPath(path);
    return [
        `<title>${esc(title)}</title>`,
        `<meta name="description" content="${esc(description)}" />`,
        `<link rel="canonical" href="${esc(url)}" />`,
        `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
        `<meta property="og:title" content="${esc(title)}" />`,
        `<meta property="og:description" content="${esc(description)}" />`,
        `<meta property="og:url" content="${esc(url)}" />`,
    ].join('\n    ');
}

// То же самое в браузере при переходе между страницами: обновляем существующие теги,
// а не добавляем новые — иначе в <head> копились бы дубли (в том числе canonical)
function setTag(tag, [keyAttr, keyValue], attrs) {
    let el = document.head.querySelector(`${tag}[${keyAttr}="${keyValue}"]`);
    if (!el) {
        el = document.createElement(tag);
        el.setAttribute(keyAttr, keyValue);
        document.head.appendChild(el);
    }
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
}

export function applyHead({ title, description, url, noindex }) {
    document.title = title;
    setTag('meta', ['name', 'description'], { content: description });
    setTag('link', ['rel', 'canonical'], { href: url });
    setTag('meta', ['name', 'robots'], { content: noindex ? 'noindex, nofollow' : 'index, follow' });
    setTag('meta', ['property', 'og:title'], { content: title });
    setTag('meta', ['property', 'og:description'], { content: description });
    setTag('meta', ['property', 'og:url'], { content: url });
}
