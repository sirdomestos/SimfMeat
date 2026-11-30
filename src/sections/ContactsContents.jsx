import '../styles/global.css';
import '../styles/components.css';
import { MapPin, Phone, Clock, Mail, MessageCircle } from 'lucide-react';
import { useContent, telHref, mapHref } from '../content/ContentContext';

const ICON = { size: 20, strokeWidth: 1.5 };

function buildBlocks({ phones, emails, address, hours }) {
    return [
        {
            id: 2,
            header: 'Телефон',
            items: [
                ...phones.map((p) => ({ icon: <Phone {...ICON} />, text: p, href: telHref(p) })),
                ...(hours ? [{ icon: <Clock {...ICON} />, text: hours }] : []),
                { icon: <MessageCircle {...ICON} />, text: 'Звоните, мы будем рады вам ответить!' },
            ],
        },
        {
            id: 3,
            header: 'Электронная почта',
            items: [
                ...emails.map((e) => ({ icon: <Mail {...ICON} />, text: e, href: `mailto:${e}` })),
                { icon: <MessageCircle {...ICON} />, text: 'Задавайте любые вопросы, мы оперативно ответим!' },
            ],
        },
        {
            id: 1,
            header: 'Адрес',
            items: address ? [{ icon: <MapPin {...ICON} />, text: address, href: mapHref(address), external: true }] : [],
        },
    ].filter((b) => b.items.length > 0);
}


export default function ContactsContents() {
    const { contacts } = useContent();
    const blocks = buildBlocks(contacts);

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
                                    ? <a href={item.href} className="contacts-text contacts-link"
                                        {...(item.external && { target: '_blank', rel: 'noopener noreferrer' })}>{item.text}</a>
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
