import { Link } from 'react-router-dom';
import '../styles/components.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">

                <div className="footer-brand">
                    <div className="footer-logo">
                        <div className="footer-circle" />
                        <span className="footer-brand-name">СМК</span>
                    </div>
                    <p className="footer-desc">Симферопольский мясокомбинат — натуральные продукты из Крыма без химии и консервантов.</p>
                </div>

                <nav className="footer-nav">
                    <Link className="footer-link" to="/">О нас</Link>
                    <Link className="footer-link" to="/products">Продукция</Link>
                    <Link className="footer-link" to="/contacts">Контакты</Link>
                    <Link className="footer-link" to="/news">Новости</Link>
                </nav>

                <div className="footer-contacts">
                    <a className="footer-contact-item" href="tel:+79785295607">+7 (978) 529-56-07</a>
                    <a className="footer-contact-item" href="tel:+79787183062">+7 (978) 718-30-62</a>
                    <a className="footer-contact-item" href="mailto:antoha280201@mail.ru">antoha280201@mail.ru</a>
                    <a className="footer-contact-item" href="mailto:o79788369290@yandex.ru">o79788369290@yandex.ru</a>
                    <p className="footer-contact-item">г. Симферополь, ул. Севастопольская, 31</p>
                </div>

            </div>
            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Симферопольский мясокомбинат</span>
            </div>
        </footer>
    );
}
