import '../styles/global.css';
import '../styles/components.css';
import Content from '../components/Content';
import Principles from '../components/Principles';
import { news } from '../data/tests';

export default function NewsContents() {
    return (
        <div className="maincontents">
            {news.map((item, i) => (
                <Content
                    key={item.id}
                    align={i % 2 === 0 ? 'start' : 'end'}
                    header={item.title}
                    text={item.text}
                />
            ))}
        </div>
    );
}
