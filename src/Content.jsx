import "./App.css";
import "./Contents.css";

export default function Content({header, text, align}){
    return(
        <div className="content">
            <div className='headliner' style={{ textAlign: align }}>{header}</div>
            <div>{text}</div>
        </div>
    )
}