import '../styles/global.css';
import '../styles/components.css';
import Slider from '../components/Slider';
import Content from '../components/Content';
import Principles from '../components/Principles';
import { fork, boiled, poultry, sausages_boiled, sausages1, sausages2, halal, pkvk, specials } from '../data/products';
import { species } from '../data/tests';

export default function ProductsContents() {
    return (
        <div className="maincontents">
            <Principles title={'У нас вы можете приобрести:'}items={species} />

            <Content align={'start'} header={'Изделия из свинины'} />
            <Slider best={fork} />
            <Content align={'start'} header={'Отварные и запечённые изделия'} />
            <Slider best={boiled} />
            <Content align={'start'} header={'Изделия из птицы'} />
            <Slider best={poultry} />
            <Content align={'start'} header={'Колбасы вареные'} />
            <Slider best={sausages_boiled} />
            <Content align={'start'} header={'Сардельки'} />
            <Slider best={sausages1} />
            <Content align={'start'} header={'Сосиски'} />
            <Slider best={sausages2} />
            <Content align={'start'} header={'Изделия без свинины'} />
            <Slider best={halal} />
            <Content align={'start'} header={'Колбасы п/к и в/к'} />
            <Slider best={pkvk} />
            <Content align={'start'} header={'Деликатесы и с/к продукция'} />
            <Slider best={specials} />
        </div>
    );
}
