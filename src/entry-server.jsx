// Точка входа для пререндера: превращает страницу в готовый HTML (см. scripts/prerender.mjs).
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { ContentProvider } from './content/ContentContext.jsx';

export async function render(path) {
    const base = import.meta.env.BASE_URL;

    // prerender, в отличие от обычного потокового рендера, дожидается всех ленивых страниц
    // и отдаёт целиком готовую разметку — без скрытых блоков и скриптов-подмен.
    const { prelude } = await prerenderToNodeStream(
        <StaticRouter location={base + path.replace(/^\//, '')} basename={base}>
            <ContentProvider>
                <App />
            </ContentProvider>
        </StaticRouter>,
        {
            // По умолчанию крупные блоки выносятся из разметки и подставляются скриптом.
            // Для статической страницы нужна обычная вложенная разметка — снимаем лимит.
            progressiveChunkSize: Infinity,
            onError(error) { throw error; },
        },
    );

    let html = '';
    for await (const chunk of prelude) html += chunk.toString();
    return html;
}
