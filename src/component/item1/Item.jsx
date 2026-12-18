import React from 'react'
import './item.css'
import { Link } from 'react-router-dom'

const Item = (props) => {
  return (
    <div className='item'>
      <div className='item2'>
<div className='item1'> 
        <Link to={`/product/${props.id}`}><img src={props.img} onClick={window.scrollTo(0,0)}/></Link>
        <h3>{props.name}</h3>
        <p>New Price: ${props.new_price}</p>
        <p>Old Price: ${props.old_price}</p>
      </div>
      </div>
     
    </div>
  )
}

export default Item

