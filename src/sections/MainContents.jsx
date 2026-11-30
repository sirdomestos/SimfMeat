import { Fragment } from 'react';
import '../styles/global.css';
import '../styles/components.css';
import Slider from '../components/Slider';
import Content from '../components/Content';
import Principles from '../components/Principles';
import { specials } from '../data/products';
import { texts, principles } from '../data/tests';

export default function MainContents() {
    return (
        <div className="maincontents">
            <Content align={'end'} header={'топ продаж'} />
            <Slider best={specials} />
            {texts.map((item, i) => (
                <Fragment key={item.id}>
                    <Content
                        align={i % 2 === 0 ? 'start' : 'end'}
                        header={item.title}
                        text={item.text}
                    />

                    {i === 0 && <Principles items={principles} />}
                </Fragment>
            ))}
            
        </div>
    );
}
