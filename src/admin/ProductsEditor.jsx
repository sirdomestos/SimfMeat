import { useRef, useState } from 'react';
import { api, resizeImage, imageUrl, uid, moveItem } from './api';
import { Field, RowButtons, Section } from './Controls';
import { DETAIL_FIELDS } from '../content/productUtils';

const TOP = 'top';

const COOKING_OPTIONS = ['Варёная', 'Копчёная', 'Варёно-копчёная', 'Сырокопчёная', 'Сыровяленая', 'Запечённая', 'Жареная', 'Свежая (сырая)'];

function Details({ item, onChange, showCategory }) {
    const text = (key, label, props = {}) => (
        <Field label={label}>
            <input className="adm-input" value={item[key] || ''} onChange={(e) => onChange({ [key]: e.target.value })} {...props} />
        </Field>
    );

    return (
        <div className="adm-details">
            {showCategory && text('category', 'Категория (необязательно: подтянется у товара с таким же названием в каталоге)')}
            {text('price', 'Цена (число или текст, например «450 ₽/кг»)', { placeholder: '450' })}
            {text('weight', 'Вес', { placeholder: '350 г' })}
            {text('cooking', 'Способ приготовления', { list: 'adm-cooking-list', placeholder: 'Варёная, копчёная…' })}
            <div className="adm-details-nutrition">
                {text('kcal', 'Калории, ккал', { inputMode: 'decimal' })}
                {text('protein', 'Белки, г', { inputMode: 'decimal' })}
                {text('fat', 'Жиры, г', { inputMode: 'decimal' })}
                {text('carbs', 'Углеводы, г', { inputMode: 'decimal' })}
            </div>
            <p className="adm-hint">КБЖУ указывается на 100 г продукта.</p>
            <Field label="Состав">
                <textarea className="adm-input" rows={3} value={item.composition || ''}
                    onChange={(e) => onChange({ composition: e.target.value })} />
            </Field>
            <Field label="Описание">
                <textarea className="adm-input" rows={3} value={item.description || ''}
                    onChange={(e) => onChange({ description: e.target.value })} />
            </Field>
            <label className="adm-check">
                <input type="checkbox" checked={Boolean(item.demo)}
                    onChange={(e) => onChange({ demo: e.target.checked })} />
                <span>Демонстрационные данные — в окне товара показывается пометка. Снимите галочку, когда введёте настоящие значения.</span>
            </label>
        </div>
    );
}

function ProductCard({ item, index, length, onChange, onMove, onRemove, showCategory }) {
    const fileRef = useRef(null);
    const [expanded, setExpanded] = useState(false);
    const filled = DETAIL_FIELDS.filter((key) => item[key]).length;
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const upload = async (file) => {
        if (!file) return;
        setBusy(true);
        setError('');
        try {
            const blob = await resizeImage(file);
            const { path } = await api.upload(blob);
            onChange({ image: path });
        } catch (e) {
            setError(e.message);
        } finally {
            setBusy(false);
            if (fileRef.current) fileRef.current.value = '';
        }
    };

    return (
        <div className={`adm-product${expanded ? ' adm-product-open' : ''}`}>
            <button type="button" className="adm-thumb" onClick={() => fileRef.current?.click()}
                title="Нажмите, чтобы заменить фото" disabled={busy}>
                {item.image
                    ? <img src={imageUrl(item.image)} alt={item.name} />
                    : <span>Нет фото</span>}
                <em>{busy ? 'Загрузка…' : 'Заменить'}</em>
            </button>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" hidden
                onChange={(e) => upload(e.target.files?.[0])} />
            <input className="adm-input" value={item.name} placeholder="Название товара"
                onChange={(e) => onChange({ name: e.target.value })} />
            {error && <p className="adm-error">{error}</p>}
            <button type="button" className="adm-btn adm-btn-ghost adm-details-toggle"
                aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
                {expanded ? 'Скрыть подробности' : `Подробности (${filled}/${DETAIL_FIELDS.length})`}
            </button>
            {expanded && <Details item={item} onChange={onChange} showCategory={showCategory} />}
            <RowButtons index={index} length={length} onMove={onMove} onRemove={onRemove} />
        </div>
    );
}

export default function ProductsEditor({ draft, change }) {
    const [selected, setSelected] = useState(TOP);
    const { categories, top } = draft.products;

    const category = categories.find((c) => c.id === selected);
    const items = selected === TOP ? top : category?.items || [];

    // mutate получает массив товаров выбранной категории и возвращает новый
    const updateItems = (mutate) => change((d) => {
        if (selected === TOP) d.products.top = mutate(d.products.top);
        else {
            const c = d.products.categories.find((x) => x.id === selected);
            if (c) c.items = mutate(c.items);
        }
    });

    const addCategory = () => {
        const id = uid();
        change((d) => { d.products.categories.push({ id, title: 'Новая категория', items: [] }); });
        setSelected(id);
    };

    const removeCategory = () => {
        if (!category) return;
        if (!window.confirm(`Удалить категорию «${category.title}» со всеми товарами (${category.items.length})?`)) return;
        change((d) => { d.products.categories = d.products.categories.filter((c) => c.id !== selected); });
        setSelected(TOP);
    };

    const moveCategory = (delta) => change((d) => {
        const i = d.products.categories.findIndex((c) => c.id === selected);
        d.products.categories = moveItem(d.products.categories, i, delta);
    });

    const index = categories.findIndex((c) => c.id === selected);

    return (
        <div className="adm-products">
            <aside className="adm-categories">
                <button type="button" className={`adm-cat${selected === TOP ? ' active' : ''}`}
                    onClick={() => setSelected(TOP)}>
                    ★ Топ продаж <span>{top.length}</span>
                </button>
                {categories.map((c) => (
                    <button key={c.id} type="button" className={`adm-cat${selected === c.id ? ' active' : ''}`}
                        onClick={() => setSelected(c.id)}>
                        {c.title || 'Без названия'} <span>{c.items.length}</span>
                    </button>
                ))}
                <button type="button" className="adm-btn adm-btn-ghost" onClick={addCategory}>+ Категория</button>
            </aside>

            <div className="adm-products-main">
                <Section
                    title={selected === TOP ? 'Топ продаж' : 'Товары категории'}
                    hint={selected === TOP ? 'Слайдер на главной странице.' : 'Порядок здесь — порядок на сайте.'}
                    action={
                        <button type="button" className="adm-btn"
                            onClick={() => updateItems((list) => [{ id: uid(), name: '', image: '' }, ...list])}>
                            + Товар
                        </button>
                    }
                >
                    {category && (
                        <div className="adm-category-bar">
                            <Field label="Название категории (заголовок на странице «Продукция»)">
                                <input className="adm-input" value={category.title}
                                    onChange={(e) => change((d) => {
                                        d.products.categories.find((c) => c.id === selected).title = e.target.value;
                                    })} />
                            </Field>
                            <RowButtons index={index} length={categories.length} onMove={moveCategory}
                                onRemove={removeCategory} removeLabel="Удалить категорию" />
                        </div>
                    )}
                    {category && (
                        <div className="adm-category-defaults">
                            <p className="adm-hint">
                                Эти значения показываются в окне каждого товара категории, если у самого товара своё не заполнено.
                            </p>
                            <Field label="Способ приготовления по умолчанию">
                                <input className="adm-input" list="adm-cooking-list" value={category.cooking || ''}
                                    placeholder="Например: Варёная"
                                    onChange={(e) => change((d) => {
                                        d.products.categories.find((c) => c.id === selected).cooking = e.target.value;
                                    })} />
                            </Field>
                            <Field label="Описание по умолчанию">
                                <textarea className="adm-input" rows={3} value={category.description || ''}
                                    onChange={(e) => change((d) => {
                                        d.products.categories.find((c) => c.id === selected).description = e.target.value;
                                    })} />
                            </Field>
                        </div>
                    )}

                    {items.length === 0 && <p className="adm-empty">Здесь пока нет товаров. Нажмите «+ Товар».</p>}

                    <datalist id="adm-cooking-list">
                        {COOKING_OPTIONS.map((option) => <option key={option} value={option} />)}
                    </datalist>

                    <div className="adm-product-list">
                        {items.map((item, i) => (
                            <ProductCard key={item.id} item={item} index={i} length={items.length}
                                showCategory={selected === TOP}
                                onChange={(patch) => updateItems((list) => list.map((x) => (x.id === item.id ? { ...x, ...patch } : x)))}
                                onMove={(delta) => updateItems((list) => moveItem(list, i, delta))}
                                onRemove={() => updateItems((list) => list.filter((x) => x.id !== item.id))} />
                        ))}
                    </div>
                </Section>
            </div>
        </div>
    );
}
