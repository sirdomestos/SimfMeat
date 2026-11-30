// Общие функции для карточек товаров и окна с подробностями

// Пути вида /images/... нужно привязать к base сайта (на GitHub Pages это /SimfMeat/)
export const withBase = (src) =>
    src && src.startsWith('/') ? import.meta.env.BASE_URL + src.slice(1) : src;

// Поля, которые заполняются в админке и показываются в окне товара
export const DETAIL_FIELDS = ['weight', 'composition', 'kcal', 'protein', 'fat', 'carbs', 'cooking', 'price', 'description'];

// Описание в окне товара не показывается, поэтому в проверке не участвует
export const hasDetails = (product) =>
    DETAIL_FIELDS.some((key) => key !== 'description' && product[key]);

const norm = (s) => String(s || '').trim().toLowerCase();

// Товар в «Топе продаж» — отдельная запись. Чтобы не вводить всё дважды, подтягиваем
// недостающие данные и категорию у товара с тем же названием из каталога.
export function resolveProduct(product, categoryTitle, categories) {
    let match = null;
    if (!categoryTitle) {
        for (const category of categories) {
            const found = category.items.find((item) => norm(item.name) === norm(product.name));
            if (found) { match = { item: found, title: category.title }; break; }
        }
    }

    const own = Object.fromEntries(Object.entries(product).filter(([, value]) => value));
    const category = product.category || categoryTitle || match?.title || '';

    // Описание и способ приготовления по умолчанию берутся у категории
    const fromCategory = categories.find((c) => c.title === (categoryTitle || match?.title));

    return {
        cooking: fromCategory?.cooking,
        description: fromCategory?.description,
        ...match?.item,
        ...own,
        category,
    };
}

// «450» → «450 ₽»; если написано что-то своё («450 ₽/кг») — оставляем как есть
export const formatPrice = (price) =>
    /^\d+([.,]\d+)?$/.test(String(price).trim()) ? `${String(price).trim()} ₽` : price;

// «245» → «245 ккал»; нечисловое значение показываем без изменений
export const withUnit = (value, unit) =>
    /^[\d.,\s]+$/.test(String(value)) ? `${String(value).trim()} ${unit}` : value;
