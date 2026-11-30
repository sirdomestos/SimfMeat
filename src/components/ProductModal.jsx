import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import '../styles/modal.css';
import { useContent } from '../content/ContentContext';
import SimilarProducts from './SimilarProducts';
import { withBase, hasDetails, formatPrice, withUnit } from '../content/productUtils';

// Окно с подробностями о товаре. Использует встроенный <dialog>: браузер сам
// закрывает его по Esc, не пускает фокус за пределы окна и затемняет страницу.
export default function ProductModal({ product, onClose, onSelect }) {
    const dialogRef = useRef(null);
    const bodyRef = useRef(null);
    const { products } = useContent();
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog.open) dialog.showModal();

        // Пока окно открыто, страница под ним не должна прокручиваться
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = previous; };
    }, []);

    // При переходе на похожий товар окно прокручивается к началу
    useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = 0; }, [product.name]);

    // Похожие — остальные товары той же категории (сравниваем по названию:
    // номера у товаров «Топа продаж» и каталога могут совпадать)
    const category = products.categories.find((c) => c.title === product.category);
    const similar = category
        ? category.items.filter((item) => item.name.trim().toLowerCase() !== product.name.trim().toLowerCase())
        : [];

    const nutrition = [
        ['Калории', withUnit(product.kcal, 'ккал'), product.kcal],
        ['Белки', withUnit(product.protein, 'г'), product.protein],
        ['Жиры', withUnit(product.fat, 'г'), product.fat],
        ['Углеводы', withUnit(product.carbs, 'г'), product.carbs],
    ].filter(([, , raw]) => raw);

    const specs = [
        ['Вес', product.weight],
        ['Способ приготовления', product.cooking],
        ['Состав', product.composition],
    ].filter(([, value]) => value);

    // Окно выносится в <body>: иначе оно остаётся внутри слайдера страницы, а тот гасит колесо мыши
    return createPortal(
        <dialog
            ref={dialogRef}
            className="pm"
            aria-labelledby={titleId}
            onClose={onClose}
            // Клик по затемнённому фону: целью клика становится сам <dialog>
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className="pm-body" ref={bodyRef}>
                <button type="button" className="pm-close" onClick={onClose} aria-label="Закрыть">✕</button>

                <div className="pm-media">
                    {product.image && <img src={withBase(product.image)} alt={product.name} />}
                </div>

                <div className="pm-info">
                    {product.category && <p className="pm-category">{product.category}</p>}
                    <h2 id={titleId} className="pm-title">{product.name}</h2>
                    {product.price && <p className="pm-price">{formatPrice(product.price)}</p>}

                    {specs.length > 0 && (
                        <dl className="pm-specs">
                            {specs.map(([label, value]) => (
                                <div key={label} className="pm-spec">
                                    <dt>{label}</dt>
                                    <dd>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    )}

                    {nutrition.length > 0 && (
                        <div className="pm-nutrition">
                            <p className="pm-nutrition-title">Пищевая ценность на 100 г</p>
                            <div className="pm-nutrition-grid">
                                {nutrition.map(([label, value]) => (
                                    <div key={label} className="pm-nutrient">
                                        <strong>{value}</strong>
                                        <span>{label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {product.demo && (
                        <p className="pm-demo">Демонстрационные данные: значения приведены для примера.</p>
                    )}

                    {!hasDetails(product) && (
                        <p className="pm-empty">Подробности об этом товаре уточняйте по телефону.</p>
                    )}
                </div>

                {similar.length > 0 && (
                    <SimilarProducts items={similar} onSelect={onSelect} resetKey={product.name} />
                )}
            </div>
        </dialog>,
        document.body,
    );
}
