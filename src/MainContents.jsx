import "./App.css";
import "./Contents.css";
import Slider from "./Slider";
import Content from "./Content";
import { best } from './data'; 


export default function MainContents() {
    return(
        <div className="maincontents">
            <Content align={'end'} header={'топ продаж'}/>
            <Slider best={best}/>
            <Content align={'start'} header={'О нас'} text={'asgasgas'}/>
            <Content align={'end'} header={'О нас'} text={'asgasgas'}/>
            <Content align={'start'} header={'О нас'} text={'asgasgas'}/>
            <Content align={'end'} header={'О нас'} text={'asgasgas'}/>

        </div>
    );
}