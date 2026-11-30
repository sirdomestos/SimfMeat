import Seo from '../components/Seo';
import { PAGES } from '../seo-data';
import Title from '../components/Title';
import '../styles/global.css';
import ProductsContents from '../sections/ProductsContents';
import mainImage from '../assets/images/second.png';

export default function ProductsPage() {
    return (
        <div>
            <Seo {...PAGES.products} />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={"Продукция"} subtext={'что мы можем предложить'} />
            </div>
            
            <ProductsContents />
        </div>
    )
}
