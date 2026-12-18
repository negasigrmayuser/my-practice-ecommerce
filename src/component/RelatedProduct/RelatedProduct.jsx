import React from 'react'
import './Related.css'
import data_product from '../assets/data'
import Item from '../item1/Item'



const RelatedProduct = () => {
  return (
    <div className='RelatedProduct'>
      <div className='card'>
        <div className='card-ditaile'>
           {data_product.map((item,index)=>{
    return <Item
      key={index}
      id={item.id}
      img={item.img}
          name={item.name}
          new_price={item.new_price}
          old_price={item.old_price}/>
   
   })}
        </div>
       
      </div>
      <div className='description'>
        <div className='button'>
           <button>More-detaile</button>
           <button>Basci-Infeormation</button>
        </div>
   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae rerum tempore ullam minima, non iusto cum exercitationem, aliquid eveniet rem culpa, sapiente atque in consectetur alias enim. Quae, mollitia repellat?</p>
   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae rerum tempore ullam minima, non iusto cum exercitationem, aliquid eveniet rem culpa, sapiente atque in consectetur alias enim. Quae, mollitia repellat?</p>
      </div>
   
    </div>
  )
}

export default RelatedProduct
