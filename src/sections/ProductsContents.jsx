import { Fragment } from 'react';
import '../styles/global.css';
import '../styles/components.css';
import Slider from '../components/Slider';
import Content from '../components/Content';
import Principles from '../components/Principles';
import { useContent } from '../content/ContentContext';

export default function ProductsContents() {
    const { products, species } = useContent();

    return (
        <div className="maincontents">
            {species.length > 0 && <Principles title={'У нас вы можете приобрести:'} items={species} />}

            {products.categories
                .filter((category) => category.items.length > 0)
                .map((category) => (
                    <Fragment key={category.id}>
                        <Content align={'start'} header={category.title} />
                        <Slider best={category.items} />
                    </Fragment>
                ))}
        </div>
    );
}
