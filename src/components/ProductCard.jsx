import { useRef } from 'react'
import '../styles/components.css'

// Пути вида /images/... нужно привязать к base сайта (на GitHub Pages это /SimfMeat/)
const withBase = (src) =>
    src && src.startsWith('/') ? import.meta.env.BASE_URL + src.slice(1) : src

export default function ProductCard({ name, image }) {
    const cardRef = useRef(null)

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
        cardRef.current.style.transform = ''
    }

    return (
        <div className="product-card">
            <div
                className="product-image-box"
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <img src={withBase(image)} alt={name} className="product-image" loading="lazy" decoding="async" />
            </div>
            <div className="product-name" title={name}><span>{name}</span></div>
        </div>
    )
}
