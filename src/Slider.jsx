import React, { useState, useRef, useEffect } from 'react';
import ProductCard from './ProductCard';
import "./App.css";
import "./Contents.css";

// 💡 КОНСТАНТЫ
const CARDS_PER_VIEW = 6;
const SLIDE_WIDTH_PERCENTAGE = 100 / CARDS_PER_VIEW;
const MOBILE_INITIAL_COUNT = 5; // Количество карточек, отображаемых по умолчанию на мобильных

export default function ProductList({ best }){
    // Состояние для десктопного слайдера
    const [currentIndex, setCurrentIndex] = useState(0);
    const trackRef = useRef(null);
    const maxIndex = best.length - CARDS_PER_VIEW;

    // 💡 НОВОЕ СОСТОЯНИЕ ДЛЯ МОБИЛЬНЫХ
    const [showAll, setShowAll] = useState(false);
    
    // Определяем, являемся ли мы на мобильном (простая проверка ширины)
    // В продакшене лучше использовать кастомный хук или библиотеку
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            // Считаем мобильным, если ширина меньше или равна 768px
            setIsMobile(window.innerWidth <= 768); 
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // --- Логика сдвига слайдера (только для десктопа) ---
    useEffect(() => {
        if (!isMobile && trackRef.current) {
            const transformValue = -currentIndex * SLIDE_WIDTH_PERCENTAGE;
            trackRef.current.style.transform = `translateX(${transformValue}%)`;
        } else if (trackRef.current) {
            // Сбрасываем transform на мобильных, чтобы карточки отображались вертикально
            trackRef.current.style.transform = 'none'; 
        }
    }, [currentIndex, isMobile]); // Запускается при изменении currentIndex ИЛИ isMobile

    // --- Обработчики кнопок (только для десктопа) ---
    const handleNext = () => {
        // Убеждаемся, что мы не превысим maxIndex
        const newIndex = Math.min(currentIndex + 4, maxIndex); 
        setCurrentIndex(newIndex);
    };
    
    const handlePrev = () => {
        // Убеждаемся, что мы не опустимся ниже 0
        const newIndex = Math.max(currentIndex - 4, 0); 
        setCurrentIndex(newIndex);
    };

    // --- Логика для мобильного отображения ---
    // Карточки, которые нужно отобразить
    const cardsToShow = isMobile && !showAll 
        ? best.slice(0, MOBILE_INITIAL_COUNT) // Показываем только первые 5, если не нажато "Показать больше"
        : best; // Показываем все
    
    // Нужна ли кнопка "Показать больше"?
    const needsShowMoreButton = isMobile && !showAll && best.length > MOBILE_INITIAL_COUNT;
    
    // Обработчик для кнопки "Показать больше"
    const handleShowMore = () => {
        setShowAll(true);
    };

    return(
        <div className="product-slider-container">
            <div className="slider-wrapper">
                {/* 💡 КЛЮЧЕВОЕ ИЗМЕНЕНИЕ: Класс 'mobile-vertical' для мобильного стиля */}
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

            {/* 💡 КНОПКИ НАВИГАЦИИ СЛАЙДЕРА (скрыты на мобильных с помощью CSS) */}
            {!isMobile && (
                <>
                    <button  
                        className="nav-button prev-button"  
                        aria-label="Предыдущий"  
                        onClick={handlePrev}  
                        disabled={currentIndex === 0}  
                    >
                        &lt;
                    </button>
                    <button  
                        className="nav-button next-button"  
                        aria-label="Следующий"  
                        onClick={handleNext}  
                        disabled={currentIndex >= maxIndex}  
                    >
                        &gt;
                    </button>
                </>
            )}

            {/* 💡 КНОПКА "ПОКАЗАТЬ БОЛЬШЕ" (только на мобильных) */}
            {needsShowMoreButton && (
                <button 
                    className="show-more-button"
                    onClick={handleShowMore}
                >
                    Показать больше
                </button>
            )}
        </div>
    )
}