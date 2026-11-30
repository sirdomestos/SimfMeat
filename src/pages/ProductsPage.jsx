import Seo from '../components/Seo';
import Title from '../components/Title';
import '../styles/global.css';
import ProductsContents from '../sections/ProductsContents';
import mainImage from '../assets/images/second.png';

export default function ProductsPage() {
    return (
        <div>
            <Seo title="Продукция — колбасы, сосиски, сардельки, деликатесы | Симферопольский мясокомбинат" description="Каталог продукции Симферопольского мясокомбината: изделия из свинины и птицы, варёные колбасы, сардельки, сосиски, полукопчёные и сырокопчёные колбасы, халяль, полуфабрикаты." path="/products" />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={"Продукция"} subtext={'что мы можем предложить'} />
            </div>
            
            <ProductsContents />
        </div>
    )
}
