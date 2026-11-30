import '../styles/global.css';
import '../styles/components.css';
import { MapPin, Phone, Clock, Mail, MessageCircle, Car } from 'lucide-react';

const blocks = [
    {
        id: 2,
        header: 'Телефон',
        items: [
            { icon: <Phone size={20} strokeWidth={1.5} />, text: '+7 (978) 529-56-07', href: 'tel:+79785295607' },
            { icon: <Clock size={20} strokeWidth={1.5} />, text: 'Пн–Вс с 8:00 до 20:00' },
            { icon: <MessageCircle size={20} strokeWidth={1.5} />, text: 'Звоните, мы будем рады вам ответить!' },
        ],
    },
    {
        id: 3,
        header: 'Электронная почта',
        items: [
            { icon: <Mail size={20} strokeWidth={1.5} />, text: 'antoha280201@mail.ru', href: 'mailto:antoha280201@mail.ru' },
            { icon: <MessageCircle size={20} strokeWidth={1.5} />, text: 'Задавайте любые вопросы, мы оперативно ответим!' },
        ],
    },
        {
        id: 1,
        header: 'Адрес',
        items: [
            { icon: <MapPin size={20} strokeWidth={1.5} />, text: 'г. Симферополь, ул. Севастопольская, 31' },
        ],
    }
];

export default function ContactsContents() {
    return (
        <div className="contacts-contents">
            {blocks.map((block) => (
                <div key={block.id} className="contacts-block">
                    <div className="headliner contacts-header">{block.header}</div>
                    <div className="contacts-list">
                        {block.items.map((item, i) => (
                            <div key={i} className="contacts-item">
                                <span className="contacts-icon">{item.icon}</span>
                                {item.href
                                    ? <a href={item.href} className="contacts-text contacts-link">{item.text}</a>
                                    : <span className="contacts-text">{item.text}</span>
                                }
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
