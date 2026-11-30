import { Fragment } from 'react';
import '../styles/global.css';
import '../styles/components.css';
import Slider from '../components/Slider';
import Content from '../components/Content';
import Principles from '../components/Principles';
import { useContent } from '../content/ContentContext';

export default function MainContents() {
    const { products, mainTexts, principles, contacts } = useContent();
    const phone = contacts.phones[0];

    // Текст для людей и поисковиков: кто мы, что делаем и где нас найти. Собирается из контактов.
    const about = [
        'Симферопольский мясокомбинат производит колбасы, сосиски, сардельки, мясные деликатесы и полуфабрикаты из свежего мяса и натуральных специй — без химии и консервантов.',
        'Наша продукция продаётся в магазинах Крыма.',
        contacts.address && `Мы находимся по адресу: ${contacts.address}.`,
        phone && `Телефон: ${phone}.`,
    ].filter(Boolean).join(' ');

    return (
        <div className="maincontents">
            <Content align={'end'} header={'топ продаж'} />
            <Slider best={products.top} />
            {principles.length > 0 && <Principles items={principles} />}
            {mainTexts.map((item) => (
                <Fragment key={item.id}>
                    <Content align={item.align} header={item.title} text={item.text} />
                </Fragment>
            ))}
            <Content align={'start'} header={'О мясокомбинате'} text={about} />
        </div>
    );
}
