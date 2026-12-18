
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Item from '../component/item1/Item';
import "./ShopCategory.css";



const ShopCategory = (props) => {
  const {all_Product} = useContext(ShopContext);

  return (
    <div className='category'>
     <div className="category-banner">
  <img src={props.banner} alt="Category Banner" />
  <div className="banner-overlay">
    <h1>{props.category.toUpperCase()} COLLECTION</h1>
    <p>Discover the latest styles made just for you</p>
  </div>
</div>

   <div className='abc'>
    
     {all_Product.map((product,i)=>{
      if(props.category===product.category){
        return<Item 
         key={i}
          id={product.id}
          img={product.img}
          name={product.name}
          new_price={product.new_price}
          old_price={product.old_price}/>
      }
      else{
        return null;
      }
    })}
    </div> 
  </div>
  )
}

export default ShopCategory

