// Содержимое сайта по умолчанию. Из него:
//  - сайт показывает данные, пока сервер недоступен (например, на GitHub Pages);
//  - сервер создаёт первый файл с данными, который потом правится из /admin.
import {
    fork, boiled, poultry, sausages_boiled, sausages1, sausages2, halal, pkvk, specials, top,
} from './products.js';
import { principles, species, texts, news } from './tests.js';

const clone = (x) => JSON.parse(JSON.stringify(x));

const categories = [
    ['fork', 'Изделия из свинины', fork],
    ['boiled', 'Отварные и запечённые изделия', boiled],
    ['poultry', 'Изделия из птицы', poultry],
    ['sausages_boiled', 'Колбасы вареные', sausages_boiled],
    ['sausages1', 'Сардельки', sausages1],
    ['sausages2', 'Сосиски', sausages2],
    ['halal', 'Изделия без свинины', halal],
    ['pkvk', 'Колбасы п/к и в/к', pkvk],
    ['specials', 'Деликатесы и с/к продукция', specials],
];

export const defaultContent = clone({
    contacts: {
        phones: ['+7 (978) 529-56-07', '+7 (978) 131-40-80'],
        emails: ['antoha280201@mail.ru', 'o79788369290@yandex.ru'],
        address: 'г. Симферополь, ул. Севастопольская, 31',
        hours: 'Пн–Вс с 8:00 до 20:00',
    },
    products: {
        top,
        categories: categories.map(([id, title, items]) => ({ id, title, items })),
    },
    news,
    // Пустые «распорки» из старых данных убраны, выравнивание сохранено
    mainTexts: texts
        .filter((t) => (t.text || '').trim() || (t.title || '').trim())
        .map((t, i) => ({
            id: `t${i + 1}`,
            title: (t.title || '').trim(),
            text: (t.text || '').trim(),
            align: 'end',
        })),
    principles,
    species,
});
