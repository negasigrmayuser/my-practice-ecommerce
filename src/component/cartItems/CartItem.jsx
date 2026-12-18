
import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import remove_arrow from '../assets/images/remove_arrow.png';
import './CartItem.css';

const CartItem = () => {
  const { getTotalCartAmount,all_Product, cartItems, removeFromCart } = useContext(ShopContext);

  return (
    <div className='CartItem'>
      <div className='cartItem-From-main'>
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_Product.map((e) => {
        if (cartItems && cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className='cartItems-format'>
                <img src={e.img} alt={e.name} className='carticon-production' />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className='cartItem-Quntity'>{cartItems[e.id]}</button>
                <p>${e.new_price * cartItems[e.id]}</p>
                <img
                  src={remove_arrow}
                  alt="remove"
                  onClick={() => removeFromCart(e.id)}
                />
              </div>
              <hr />
            </div>
          );
        }
        return null;
      })}


<div className="cart-summary-container">
        
        {/* Left Section: Totals */}
        <div className="cart-totals-section">
          <h2 className="cart-title">cart Totals</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${getTotalCartAmount()}</span>
          </div>
          <div className="summary-row border-top">
            <span>Shipping Fee</span>
            <span>Free</span>
          </div>
          <div className="summary-row border-top total-amount">
            <span>Total</span>
            <span>${getTotalCartAmount()}</span>
          </div>
          <button className="btn-checkout">PROCEED TO CHECKOUT</button>
        </div> 

        {/* Right Section: Promo */}
        <div className="promo-code-section">
          <p className="promo-text">If you have a promo code, Enter it here</p>
          <div className="promo-input-wrapper">
            <input type="text" placeholder="promo code" className="promo-input" />
            <button className="btn-submit">Submit</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartItem;
