import Seo from '../components/Seo';
import { PAGES } from '../seo-data';
import Title from '../components/Title';
import '../styles/global.css';
import ContactsContents from '../sections/ContactsContents';
import mainImage from '../assets/images/main.png';

export default function ContactsPage() {
    return (
        <div>
            <Seo {...PAGES.contacts} />
            <div className='main' style={{ backgroundImage: `url(${mainImage})` }}>
                <Title text={"Контакты"} subtext={"Как с нами связаться"} />
            </div>
            <ContactsContents />
        </div>
    )
}
