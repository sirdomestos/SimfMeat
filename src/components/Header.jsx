import { useState, useEffect } from 'react'
import './Header.css'
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.svg';
import { useContent, telHref } from '../content/ContentContext';

export default function Header() {
    const { contacts } = useContent();
    const phone = contacts.phones[0] || '';
    const [scrolled, setScrolled] = useState(false);
    const [copied, setCopied] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const handleCopyPhone = () => {
        navigator.clipboard.writeText(phone.replace(/[^\d+]/g, ''));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <header className={`header${scrolled ? ' scrolled' : ''}`}>

                {/* Десктоп */}
                <div className="header-inner">
                    <div className="header-brand">
                        <img className="logo" src={logo} alt="СМК" />
                    </div>

                    <nav className="header-nav">
                        <Link className="nav-link" to="/">О нас</Link>
                        <Link className="nav-link" to="/products">Продукция</Link>
                        <Link className="nav-link" to="/news">Новости</Link>
                        <Link className="nav-link" to="/contacts">Контакты</Link>
                    </nav>

                    <div className="header-contact">
                        <span className="phone" onClick={handleCopyPhone}>
                            {copied ? 'Скопировано!' : phone}
                        </span>
                    </div>
                </div>

                {/* Мобильная шапка */}
                <div className="mobile-bar">
                    <div className="header-brand">
                        <img className="logo" src={logo} alt="СМК" />
                        <span className="brand-name">СМК</span>
                    </div>
                    <button
                        className={`burger${menuOpen ? ' burger-open' : ''}`}
                        onClick={() => setMenuOpen(o => !o)}
                        aria-label="Меню"
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>

            </header>

            {/* Оверлей мобильного меню */}
            <div className={`mobile-nav${menuOpen ? ' mobile-nav-open' : ''}`}>
                <Link className="mobile-nav-link" to="/" onClick={closeMenu}>О нас</Link>
                <Link className="mobile-nav-link" to="/products" onClick={closeMenu}>Продукция</Link>
                <Link className="mobile-nav-link" to="/contacts" onClick={closeMenu}>Контакты</Link>
                <Link className="mobile-nav-link" to="/news" onClick={closeMenu}>Новости</Link>
                {phone && <a className="mobile-nav-phone" href={telHref(phone)}>{phone}</a>}
            </div>
        </>
    );
}
