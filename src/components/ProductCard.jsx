import { useRef, useState } from 'react'
import '../styles/components.css'
import ProductModal from './ProductModal'
import { useContent } from '../content/ContentContext'
import { resolveProduct, withBase } from '../content/productUtils'

// product — запись товара, category — название категории, в которой он лежит
// (у товаров из «Топа продаж» категории нет, её подтянет resolveProduct).
export default function ProductCard({ product, category }) {
    const { name, image } = product
    const cardRef = useRef(null)
    const [open, setOpen] = useState(false)
    // Товар, показанный в окне: сначала сам, потом тот, на который перешли из «Похожих»
    const [shown, setShown] = useState(null)
    const { products } = useContent()

    const handleMouseMove = (e) => {
        if (!cardRef.current) return
        const rect = cardRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        const maxTilt = 15
        const rotateX = (y / (rect.height / 2)) * maxTilt
        const rotateY = (x / (rect.width / 2)) * maxTilt
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${-rotateY}deg)`
    }

    const handleMouseLeave = () => {
        if (cardRef.current) cardRef.current.style.transform = ''
    }

    const view = shown ?? { product, category }
    const resolved = open ? resolveProduct(view.product, view.category, products.categories) : null

    return (
        <>
            <button
                type="button"
                className="product-card"
                aria-haspopup="dialog"
                onClick={() => { setShown({ product, category }); setOpen(true) }}
            >
                <span
                    className="product-image-box"
                    ref={cardRef}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                >
                    <img src={withBase(image)} alt={name} className="product-image" loading="lazy" decoding="async" />
                </span>
                <span className="product-name" title={name}><span>{name}</span></span>
            </button>

            {open && (
                <ProductModal
                    product={resolved}
                    onClose={() => setOpen(false)}
                    // у похожего товара категория та же, что у текущего
                    onSelect={(item) => setShown({ product: item, category: resolved.category })}
                />
            )}
        </>
    )
}
