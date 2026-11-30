import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.svg';
import '../styles/components.css';
import { useContent, telHref } from '../content/ContentContext';

export default function Footer() {
    const { contacts } = useContent();

    return (
        <footer className="footer">
            <div className="footer-inner">

                <div className="footer-brand">
                    <div className="footer-logo">
                        <img className="footer-logo-img" src={logo} alt="СМК" />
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
                    {contacts.phones.map((p) => (
                        <a key={p} className="footer-contact-item" href={telHref(p)}>{p}</a>
                    ))}
                    {contacts.emails.map((e) => (
                        <a key={e} className="footer-contact-item" href={`mailto:${e}`}>{e}</a>
                    ))}
                    {contacts.address && <p className="footer-contact-item">{contacts.address}</p>}
                </div>

            </div>
            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Симферопольский мясокомбинат</span>
            </div>
        </footer>
    );
}
