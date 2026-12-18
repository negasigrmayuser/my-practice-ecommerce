
import React from 'react'
import Item from '../item1/Item'
import data_product from '../assets/data'
import './Popular.css'
const Popular = () => {
  return (
    <div className='pupular'>
      <h1>Choose whatever you want</h1>
      <hr />
     <div className='product'>
      {data_product.map((product,i) => (
        <Item
          key={i}
          id={product.id}
          img={product.img}
          name={product.name}
          new_price={product.new_price}
          old_price={product.old_price}
        />
      ))}
    </div>
     </div>
      
  )
}

export default Popular
