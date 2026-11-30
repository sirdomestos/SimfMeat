import React, { useState, useRef, useEffect } from 'react';
import ProductCard from './ProductCard';
import '../styles/global.css';
import '../styles/components.css';

// Должно совпадать с --per-view и --gap в .slider-track (components.css)
const CARDS_PER_VIEW = 5;
const CARD_GAP_PX = 20;
const MOBILE_INITIAL_COUNT = 6;

const ChevronLeft = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
    </svg>
);

const ChevronRight = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
    </svg>
);

export default function ProductList({ best }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const trackRef = useRef(null);
    const containerRef = useRef(null);
    const wheelThrottleRef = useRef(null);
    const maxIndex = Math.max(best.length - CARDS_PER_VIEW, 0);

    const [showAll, setShowAll] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (!isMobile && trackRef.current) {
            // шаг = ширина карточки + отступ = (100% + gap) / CARDS_PER_VIEW
            trackRef.current.style.transform =
                `translateX(calc(${-currentIndex} * (100% + ${CARD_GAP_PX}px) / ${CARDS_PER_VIEW}))`;
        } else if (trackRef.current) {
            trackRef.current.style.transform = 'none';
        }
    }, [currentIndex, isMobile]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || isMobile) return;

        const handleWheel = (e) => {
            e.preventDefault();
            if (wheelThrottleRef.current) return;

            const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            if (delta === 0) return;

            wheelThrottleRef.current = setTimeout(() => {
                wheelThrottleRef.current = null;
            }, 350);

            setCurrentIndex(prev =>
                delta > 0
                    ? Math.min(prev + 1, maxIndex)
                    : Math.max(prev - 1, 0)
            );
        };

        container.addEventListener('wheel', handleWheel, { passive: false });
        return () => container.removeEventListener('wheel', handleWheel);
    }, [isMobile, maxIndex]);

    const handleNext = () => setCurrentIndex(prev => Math.min(prev + 4, maxIndex));
    const handlePrev = () => setCurrentIndex(prev => Math.max(prev - 4, 0));

    const cardsToShow = isMobile && !showAll ? best.slice(0, MOBILE_INITIAL_COUNT) : best;
    const needsShowMoreButton = isMobile && !showAll && best.length > MOBILE_INITIAL_COUNT;

    return (
        <div className="product-slider-container" ref={containerRef}>
            <div className="slider-wrapper">
                <div className={`slider-track ${isMobile ? 'mobile-vertical' : ''}`} ref={trackRef}>
                    {cardsToShow.map(product => (
                        <ProductCard
                            key={product.id}
                            name={product.name}
                            image={product.image}
                        />
                    ))}
                </div>
            </div>

            {!isMobile && (
                <>
                    <button
                        className="nav-button prev-button"
                        aria-label="Предыдущий"
                        onClick={handlePrev}
                        disabled={currentIndex === 0}
                    >
                        <ChevronLeft />
                    </button>
                    <button
                        className="nav-button next-button"
                        aria-label="Следующий"
                        onClick={handleNext}
                        disabled={currentIndex >= maxIndex}
                    >
                        <ChevronRight />
                    </button>
                </>
            )}

            {needsShowMoreButton && (
                <button className="show-more-button" onClick={() => setShowAll(true)}>
                    Показать больше
                </button>
            )}
        </div>
    );
}
