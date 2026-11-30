import { useEffect, useRef } from 'react';
import { withBase } from '../content/productUtils';

// «Похожие» внутри окна товара: те же товары категории. На компьютере вертикальный список
// справа, на телефоне горизонтальная лента внизу (задаётся в CSS). Листается колесом мыши,
// свайпом и стрелками клавиатуры.
export default function SimilarProducts({ items, onSelect, resetKey }) {
    const trackRef = useRef(null);

    // При переходе на другой товар список возвращается в начало
    useEffect(() => {
        const el = trackRef.current;
        if (el) { el.scrollLeft = 0; el.scrollTop = 0; }
    }, [resetKey]);

    return (
        <section className="pm-similar" aria-label="Похожие товары">
            <div className="pm-similar-head">
                <h3>Похожие</h3>
            </div>

            <div className="pm-similar-track" ref={trackRef} tabIndex={0}>
                {items.map((item) => (
                    <button key={item.id} type="button" className="pm-similar-card" onClick={() => onSelect(item)}>
                        <span className="pm-similar-image">
                            {item.image && <img src={withBase(item.image)} alt="" loading="lazy" decoding="async" />}
                        </span>
                        <span className="pm-similar-name">{item.name}</span>
                    </button>
                ))}
            </div>
        </section>
    );
}
