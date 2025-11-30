import React, { useState, useRef, useEffect } from 'react';
import ProductCard from './ProductCard'; 
import "./App.css";
import "./Contents.css";

const CARDS_PER_VIEW = 6;
const SLIDE_WIDTH_PERCENTAGE = 100 / CARDS_PER_VIEW; 
export default function Slider({best}){
        // Состояние для отслеживания текущего сдвига
        const [currentIndex, setCurrentIndex] = useState(0);
        // Ссылка на элемент, который мы будем двигать (slider-track)
        const trackRef = useRef(null);
        
        // Вычисляем максимальный индекс сдвига
        const maxIndex = best.length - CARDS_PER_VIEW;
    
        // --- Логика сдвига слайдера ---
        useEffect(() => {
            if (trackRef.current) {
                // Применяем CSS transform для сдвига
                const transformValue = -currentIndex * SLIDE_WIDTH_PERCENTAGE;
                trackRef.current.style.transform = `translateX(${transformValue}%)`;
            }
        }, [currentIndex]); // Запускается при изменении currentIndex
    
        // --- Обработчики кнопок ---
        const handleNext = () => {
            if (currentIndex < maxIndex) {
                setCurrentIndex(prevIndex => prevIndex + 4);
            }
        };
    
        const handlePrev = () => {
    // Эта проверка должна предотвращать сдвиг за индекс 0
        if (currentIndex > 0) { 
            setCurrentIndex(prevIndex => prevIndex - 4);
        }
        };
    return(
        <div className="product-slider-container">
                        <div className="slider-wrapper">
                            <div className="slider-track" ref={trackRef}>
                                {best.map(product => (
                                    <ProductCard 
                                        key={product.id}
                                        name={product.name}
                                        image={product.image}
                                    />
                                ))}
                            </div>
                        </div>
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
                    </div>
    )
}