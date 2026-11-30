import { Fragment } from 'react';
import '../styles/global.css';
import '../styles/components.css';
import Slider from '../components/Slider';
import Content from '../components/Content';
import Principles from '../components/Principles';
import { useContent } from '../content/ContentContext';

export default function ProductsContents() {
    const { products, species } = useContent();

    const catalog = products.categories
        .filter((c) => c.items.length > 0)
        .map((c) => c.title.toLowerCase())
        .join(', ');

    return (
        <div className="maincontents">
            {species.length > 0 && <Principles title={'У нас вы можете приобрести:'} items={species} />}

            {catalog && (
                <Content
                    align={'start'}
                    header={'Каталог'}
                    text={`В каталоге Симферопольского мясокомбината: ${catalog}. Вся продукция произведена в Симферополе из натурального сырья.`}
                />
            )}

            {products.categories
                .filter((category) => category.items.length > 0)
                .map((category) => (
                    <Fragment key={category.id}>
                        <Content align={'start'} header={category.title} />
                        <Slider best={category.items} category={category.title} />
                    </Fragment>
                ))}
        </div>
    );
}
