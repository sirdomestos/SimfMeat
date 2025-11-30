import Header from './Header'
import Title from "./Title"
import "./App.css"
import BusinessContents from './BusinessContents.jsx'
import mainImage from './third.png'

export default function MainPage(){
  return(
    <div>
      <div className='main' style={{backgroundImage: `url(${mainImage})`}}>
        <Header/>
        <Title text={"Бизнесу"}  subtext={'почему работать с нами - хорошо'}/>
    </div>
      <BusinessContents/>
      
    </div>  
  )
}