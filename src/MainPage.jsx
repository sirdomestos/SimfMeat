import Header from './Header'
import Title from "./Title"
import "./App.css"
import MainContents from './MainContents'
import mainImage from './main.png'

export default function MainPage(){
  return(
    <div>
      <div className='main' style={{backgroundImage: `url(${mainImage})`}}>
        <Header/>
        <Title text={'О нас'} subtext={'Обо всем по чуть-чуть'}/>
      </div>
      <MainContents/>
      
    </div>  
  )
}