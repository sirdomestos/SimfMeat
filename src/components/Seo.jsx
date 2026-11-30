import { useEffect } from 'react';
import { applyHead, canonicalPath } from '../seo-data.js';

// eslint-disable-next-line no-undef
const SITE_URL = __SITE_URL__;

// Ничего не рисует: на сервере теги <head> вставляет пререндер (scripts/prerender.mjs),
// а в браузере этот компонент обновляет их при переходе на другую страницу.
export default function Seo({ title, description, path = '/', noindex = false }) {
    useEffect(() => {
        applyHead({ title, description, url: SITE_URL + canonicalPath(path), noindex });
    }, [title, description, path, noindex]);

    return null;
}
