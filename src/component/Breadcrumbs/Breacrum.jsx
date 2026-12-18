import React from 'react'
import './Breacrum.css'
import arrow from '../assets/images/arrow.png'

const Breacrum = (props) => {
  const { product } = props;

  return (
    <div className="breacrum">
      <span>Home</span> <img src={arrow} alt="" />
      <span>Shop</span> <img src={arrow} alt="" />
      <span>{product.category}</span> <img src={arrow} alt="" />
      <span>{product.name}</span>
    </div>
  )
}

export default Breacrum;
