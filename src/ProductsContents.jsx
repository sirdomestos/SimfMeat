import "./App.css";
import "./Contents.css";
import Slider from "./Slider";
import Content from "./Content";
import { best, smoked, boiled, dried, exotic, xz } from './data'; 


export default function ProductsContents() {
    return(
        <div className="maincontents">
            <div className='headliner' style={{ textAlign: "end", padding: '10vh 20vw 0vh'}}>ТОП продаж</div>
            <Slider best={best}/>
            <div className='headliner' style={{ textAlign: "start", padding: '10vh 20vw 0vh'}}>Копченая</div>
            <Slider best={smoked}/>
            <div className='headliner' style={{ textAlign: "end", padding: '10vh 20vw 0vh'}}>Вареная</div>
            <Slider best={boiled}/>
            <div className='headliner' style={{ textAlign: "start", padding: '10vh 20vw 0vh'}}>Вяленая</div>
            <Slider best={dried}/>
            <div className='headliner' style={{ textAlign: "end", padding: '10vh 20vw 0vh'}}>Для гурманов</div>
            <Slider best={exotic}/>
            <div className='headliner' style={{ textAlign: "start", padding: '10vh 20vw 0vh'}}>xz</div>
            <Slider best={xz}/>
        </div>
    );
}