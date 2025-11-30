import "./App.css";
import "./Contents.css";
import Slider from "./Slider";
import Content from "./Content";
import { best, smoked, boiled, dried, exotic, xz } from './data'; 


export default function ProductsContents() {
    return(
        <div className="maincontents">
            <Content align={'end'} header={'ТОП ПРОДАЖ'}/>
            <Slider best={best}/>
            <Content align={'start'} header={'Копченая'}/>
            <Slider best={smoked}/>
            <Content align={'end'} header={'Вареная'}/>
            <Slider best={boiled}/>
            <Content align={'start'} header={'Вяленая'}/>
            <Slider best={dried}/>
            <Content align={'end'} header={'Особая'}/>
            <Slider best={exotic}/>
            <Content align={'start'} header={'хз'}/>
            <Slider best={xz}/>
        </div>
    );
}