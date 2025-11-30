import PageButton from "./PageButton"
import "./Header.css"
import { Link } from 'react-router-dom';

export default function Header(){
    return(
        <div className="header">
        <section className="info">
            <div className="item address">
                <p>Симферопольский</p>
                <p>мясокомбинат</p></div>
            <div className="circle"></div>
            <div className="item contacts">
                <p>+79881234</p>
                <p>mail</p>
            </div>
        </section>
        <section className="pages">
            <Link className="item link" to={"/"}>
                <PageButton text={'О нас'} />
            </Link>
            <Link  className="item link" to={"/products"}>
                <PageButton text={'Продукция'} />
            </Link>
            <Link  className="item link" to={"/business"}>
                <PageButton text={'Бизнесу'} />
            </Link>
            <Link  className="item link" to={"/contacts"}>
                <PageButton text={'Контакты'} />
            </Link>
        </section>
        </div>
    )
}