import '../styles/global.css';
import '../styles/skeleton.css';

const CARDS = 5;

// Заглушка страницы на время загрузки: повторяет структуру
// обычной страницы — баннер, заголовок, ряд карточек, текст.
export default function SkeletonPage() {
    return (
        <div className="skeleton-page" aria-busy="true" aria-label="Загрузка страницы">
            <div className="main sk-hero">
                <div className="contentArea">
                    <div className="sk-hero-text">
                        <div className="sk sk-dark sk-title" />
                        <div className="sk sk-dark sk-subtitle" />
                        <div className="sk sk-dark sk-subtitle sk-short" />
                    </div>
                </div>
            </div>

            <div className="content">
                <div className="sk sk-heading" />
            </div>

            <div className="sk-cards">
                {Array.from({ length: CARDS }, (_, i) => (
                    <div className="sk-card" key={i}>
                        <div className="sk sk-card-image" />
                        <div className="sk sk-card-name" />
                    </div>
                ))}
            </div>

            <div className="content">
                <div className="sk sk-heading" />
                <div className="sk-lines">
                    <div className="sk sk-line" />
                    <div className="sk sk-line" />
                    <div className="sk sk-line" />
                    <div className="sk sk-line sk-short" />
                </div>
            </div>
        </div>
    );
}
