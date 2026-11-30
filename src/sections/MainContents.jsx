import { Fragment } from 'react';
import '../styles/global.css';
import '../styles/components.css';
import Slider from '../components/Slider';
import Content from '../components/Content';
import Principles from '../components/Principles';
import { useContent } from '../content/ContentContext';

export default function MainContents() {
    const { products, mainTexts, principles } = useContent();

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
        </div>
    );
}
