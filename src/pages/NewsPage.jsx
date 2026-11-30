import Seo from '../components/Seo';
import { PAGES } from '../seo-data';
import Title from '../components/Title';
import '../styles/global.css';
import NewsContents from '../sections/NewsContents';
import mainImage from '../assets/images/main.png';

export default function NewsPage() {
    return (
        <div>
            <Seo {...PAGES.news} />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={'Новости'} subtext={'Последние события и обновления'} />
            </div>
            <NewsContents />
        </div>
    )
}
