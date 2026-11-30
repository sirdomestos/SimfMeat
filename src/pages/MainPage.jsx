import Seo from '../components/Seo';
import Title from '../components/Title';
import '../styles/global.css';
import MainContents from '../sections/MainContents';
import mainImage from '../assets/images/main.png';

export default function MainPage() {
    return (
        <div>
            <Seo title="Симферопольский мясокомбинат — колбасы, сосиски, деликатесы в Крыму" description="Симферопольский мясокомбинат: натуральные колбасы, сосиски, сардельки и мясные деликатесы без химии и консервантов. Свежее мясо и натуральные специи. Симферополь, Крым." path="/" />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={'СМК'} subtext={'Симферопольский мясокомбинат — это команда людей,которые верят в простое правило: хороший продукт не нуждается в химии. Только свежее мясо, только натуральные специи, только честный состав.'} />
            </div>
            <MainContents />
        </div>
    )
}
