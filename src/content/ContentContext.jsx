import { createContext, useContext, useEffect, useState } from 'react';
import { defaultContent } from '../data/defaults.js';

const ContentContext = createContext(defaultContent);

// Сначала показываем встроенное содержимое (без мерцания и без пустых страниц),
// затем подтягиваем актуальное с сервера. Если сервера нет (например, GitHub Pages),
// остаётся встроенное.
export function ContentProvider({ children }) {
    const [content, setContent] = useState(defaultContent);

    useEffect(() => {
        const controller = new AbortController();
        fetch(`${import.meta.env.BASE_URL}api/content`, { signal: controller.signal })
            .then((res) => {
                const isJson = (res.headers.get('content-type') || '').includes('application/json');
                return res.ok && isJson ? res.json() : null;
            })
            .then((data) => { if (data) setContent({ ...defaultContent, ...data }); })
            .catch(() => { /* оставляем встроенное содержимое */ });
        return () => controller.abort();
    }, []);

    return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useContent = () => useContext(ContentContext);

// Номер для ссылки tel: берём из показанного текста, чтобы они не расходились
// eslint-disable-next-line react-refresh/only-export-components
export const telHref = (phone) => `tel:${String(phone).replace(/[^\d+]/g, '')}`;

// Ссылка на адрес в Яндекс Картах: открывается поиск по тексту адреса
// (на телефоне предложит открыть приложение, если оно установлено)
// eslint-disable-next-line react-refresh/only-export-components
export const mapHref = (address) => `https://yandex.ru/maps/?text=${encodeURIComponent(address)}`;
