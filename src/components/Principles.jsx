import '../styles/components.css';
import {
    PiggyBank,
    FlaskConical,
    Scale,
    Flame,
    Beef,
    Ham,
    Check,
    Leaf,
    ShieldCheck,
    PocketKnife,
    Package,
} from 'lucide-react';

const icons = {
    pig:    <PiggyBank size={22} strokeWidth={1.5} />,
    flask:  <FlaskConical size={22} strokeWidth={1.5} />,
    scales: <Scale size={22} strokeWidth={1.5} />,
    flame:  <Flame size={22} strokeWidth={1.5} />,
    beef:   <Beef size={22} strokeWidth={1.5} />,
    ham:    <Ham size={22} strokeWidth={1.5} />,
    check:  <Check size={22} strokeWidth={1.5} />,
    leaf:   <Leaf size={22} strokeWidth={1.5} />,
    shield: <ShieldCheck size={22} strokeWidth={1.5} />,
    knife:  <PocketKnife size={22} strokeWidth={1.5} />,
    box:    <Package size={22} strokeWidth={1.5} />,
};

export default function Principles({ items, title = 'Как мы работаем'}) {
    return (
        <div className="principles-block">
            <div className="principles-title">{title}</div>
            <div className="principles-list">
                {items.map((item) => (
                    <div key={item.id} className="principle-item">
                        <div className="principle-icon">{icons[item.icon]}</div>
                        <div className="principle-body">
                            <p className="principle-name">{item.title}</p>
                            {item.text && <p className="principle-text">{item.text}</p>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
