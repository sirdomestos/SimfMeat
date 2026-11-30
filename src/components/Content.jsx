import '../styles/global.css'
import '../styles/components.css'

export default function Content({ header, text, align }) {
    return (
        <div className="content">
            <h2 className='headliner' style={{ textAlign: align }}>{header}</h2>
            {text && <div className="content-text" style={{ textAlign: 'left' }}>{text}</div>}
        </div>
    )
}
