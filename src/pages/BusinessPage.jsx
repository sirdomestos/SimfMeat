import Seo from '../components/Seo';
import { PAGES } from '../seo-data';
import Title from '../components/Title';
import '../styles/global.css';
import BusinessContents from '../sections/BusinessContents';
import mainImage from '../assets/images/third.png';

export default function BusinessPage() {
    return (
        <div>
            <Seo {...PAGES.business} />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={"Бизнесу"} subtext={'почему работать с нами - хорошо'} />
            </div>
            <BusinessContents />
        </div>
    )
}
