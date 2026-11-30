import Seo from '../components/Seo';
import Title from '../components/Title';
import '../styles/global.css';
import NewsContents from '../sections/NewsContents';
import mainImage from '../assets/images/main.png';

export default function NewsPage() {
    return (
        <div>
            <Seo title="Новости — Симферопольский мясокомбинат" description="Последние новости и обновления Симферопольского мясокомбината." path="/news" />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={'Новости'} subtext={'Последние события и обновления'} />
            </div>
            <NewsContents />
        </div>
    )
}
