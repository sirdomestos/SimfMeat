// Проверка и очистка данных, которые приходят из админки.
// Из запроса берутся только известные поля, длины ограничены,
// пути к картинкам — только /images/... и /uploads/...

export const ICONS = ['pig', 'flask', 'scales', 'flame', 'beef', 'ham', 'check', 'leaf', 'shield', 'knife', 'box'];

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const arr = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
const imagePath = (v) => {
    const s = str(v, 200);
    return /^\/(images|uploads)\/[\w.-]+$/.test(s) ? s : '';
};

// id должны быть уникальными внутри списка — на них держатся React-ключи
function withIds(list) {
    const seen = new Set();
    return list.map((item, i) => {
        let id = str(String(item.id ?? ''), 40) || `i${i}`;
        while (seen.has(id)) id = `${id}_${i}`;
        seen.add(id);
        return { ...item, id };
    });
}

const product = (p) => ({ id: p?.id, name: str(p?.name, 200), image: imagePath(p?.image) });

export function normalizeContent(input) {
    if (!input || typeof input !== 'object') throw new Error('Ожидался объект');

    const c = input.contacts || {};
    const p = input.products || {};

    return {
        contacts: {
            phones: arr(c.phones, 6).map((s) => str(s, 40)).filter(Boolean),
            emails: arr(c.emails, 6).map((s) => str(s, 120)).filter(Boolean),
            address: str(c.address, 300),
            hours: str(c.hours, 100),
        },
        products: {
            top: withIds(arr(p.top, 100).map(product)).filter((x) => x.name || x.image),
            categories: withIds(
                arr(p.categories, 30).map((cat) => ({
                    id: cat?.id,
                    title: str(cat?.title, 150),
                    items: withIds(arr(cat?.items, 500).map(product)).filter((x) => x.name || x.image),
                })),
            ),
        },
        news: withIds(arr(input.news, 200).map((n) => ({
            id: n?.id, title: str(n?.title, 200), text: str(n?.text, 5000),
        }))),
        mainTexts: withIds(arr(input.mainTexts, 50).map((t) => ({
            id: t?.id,
            title: str(t?.title, 200),
            text: str(t?.text, 5000),
            align: t?.align === 'start' ? 'start' : 'end',
        }))),
        principles: withIds(arr(input.principles, 30).map((x) => ({
            id: x?.id,
            title: str(x?.title, 300),
            text: str(x?.text, 2000),
            icon: ICONS.includes(x?.icon) ? x.icon : 'check',
        }))),
        species: withIds(arr(input.species, 30).map((x) => ({
            id: x?.id,
            title: str(x?.title, 300),
            icon: ICONS.includes(x?.icon) ? x.icon : 'check',
        }))),
    };
}
