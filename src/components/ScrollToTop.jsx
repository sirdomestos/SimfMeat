import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// При переходе на другую страницу плавно прокручивает вверх, а не оставляет на том же месте.
// Кнопки «назад/вперёд» не трогаем: там браузер сам возвращает человека туда, где он был.
export default function ScrollToTop() {
    const { pathname } = useLocation();
    const navigationType = useNavigationType();
    const previousPath = useRef(pathname);

    useEffect(() => {
        if (previousPath.current === pathname) return; // первая загрузка или тот же адрес
        previousPath.current = pathname;
        if (navigationType === 'POP') return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }, [pathname, navigationType]);

    return null;
}
