

import React, { createContext, useState } from "react";
import all_Product from "../component/assets/all_Product";


export const ShopContext = createContext(null);

// Create default cart
const getDefaultCart = () => {
  let cart = {};
  for (let i = 0; i < all_Product.length; i++) {
    cart[all_Product[i].id] = 0;
  }
  return cart;
};

const ShopContextProvider = (props) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());

  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] + 1,
    }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: prev[itemId] - 1,
    }));
  };


const getTotalCartAmount = () => {
  let totalAmount = 0;

  for (const item in cartItems) {
    if (cartItems[item] > 0) {
      let itemInfo = all_Product.find(
        (product) => product.id === Number(item)
      );
      totalAmount += itemInfo.new_price * cartItems[item];
    }
  }

  return totalAmount;
};

// const getTotalCartItems = () => {
//   let totalItem = 0;
//   for (const item in cartItems) {
//     if (cartItems[item] > 0) {
//       totalItem += cartItems[item];
//     }
//   }
//   return totalItem;
// };

const getTotalCartItems =()=>{
  let totalItem=0;
  for(const item in cartItems){
    if(cartItems[item]>0){
      totalItem +=cartItems[item]
    }
  }
  return totalItem;
}


  const contextValue = {
    getTotalCartItems,
    getTotalCartAmount,
    all_Product,
    cartItems,
    addToCart,
    removeFromCart,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
