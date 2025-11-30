import Header from './Header'
import Title from "./Title"
import "./App.css"
import ProductsContents from './ProductsContents'
import mainImage from './second.png'

export default function MainPage(){
  return(
    <div>
      <div className='main' style={{backgroundImage: `url(${mainImage})`}}>
        <Header/>
        <Title text={"Продукция"}  subtext={'что мы можем предложить'}/>
      </div>
      <ProductsContents/>
      
    </div>  
  )
}