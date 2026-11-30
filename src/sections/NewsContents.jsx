import '../styles/global.css';
import '../styles/components.css';
import Content from '../components/Content';
import { useContent } from '../content/ContentContext';

export default function NewsContents() {
    const { news } = useContent();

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
