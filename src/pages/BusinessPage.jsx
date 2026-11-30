import Seo from '../components/Seo';
import Title from '../components/Title';
import '../styles/global.css';
import BusinessContents from '../sections/BusinessContents';
import mainImage from '../assets/images/third.png';

export default function BusinessPage() {
    return (
        <div>
            <Seo title="Бизнесу — сотрудничество с Симферопольским мясокомбинатом" description="Почему выгодно работать с Симферопольским мясокомбинатом: стабильное качество, сертификация, натуральный состав. Условия сотрудничества для бизнеса." path="/business" />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={"Бизнесу"} subtext={'почему работать с нами - хорошо'} />
            </div>
            <BusinessContents />
        </div>
    )
}
