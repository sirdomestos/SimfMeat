import "./App.css"
import "./MainTitle.css"

export default function Title({text, subtext}){
    return(
    <div className="contentArea">
        <div className="content-container">
            <div className='headliner'>{text}</div>
            <div className='subheadliner'>{subtext}</div>
        </div>
    </div>
)
}