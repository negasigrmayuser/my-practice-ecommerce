import React from 'react'
import { ShopContext } from '../context/ShopContext'
import { useContext } from 'react'
import { useParams } from 'react-router-dom'
import Breacrum from '../component/Breadcrumbs/Breacrum'
import ProductDisplay from '../component/productdisplay/ProductDisplay'
import Descripition from '../component/description/Descripition'
import RelatedProduct from '../component/RelatedProduct/RelatedProduct'


const Product = () => {

   const {all_Product}=useContext(ShopContext)
   const {ProductId}=useParams();
   const product=all_Product.find((e)=>e.id===Number(ProductId))
  return (
    <div>
      <Breacrum product={product}/>
      <ProductDisplay product={product}/>
      <Descripition/>
      <RelatedProduct/>
    </div>
  )
}

export default Product
