import Seo from '../components/Seo';
import Title from '../components/Title';
import '../styles/global.css';
import ContactsContents from '../sections/ContactsContents';
import mainImage from '../assets/images/main.png';

export default function ContactsPage() {
    return (
        <div>
            <Seo title="Контакты — Симферопольский мясокомбинат, ул. Севастопольская, 31" description="Симферопольский мясокомбинат: г. Симферополь, ул. Севастопольская, 31. Телефон +7 (978) 529-56-07, ежедневно с 8:00 до 20:00. Электронная почта для вопросов и заказов." path="/contacts" />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={"Контакты"} subtext={"Как с нами связаться"} />
            </div>
            <ContactsContents />
        </div>
    )
}
