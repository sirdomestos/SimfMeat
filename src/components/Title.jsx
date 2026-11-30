import '../styles/global.css'

export default function Title({ text, subtext }) {
    return (
        <div className="contentArea">
            <div className="content-container">
                <h1 className='titleheadliner'>{text}</h1>
                <div className='subheadliner'>{subtext}</div>
            </div>
        </div>
    )
}
