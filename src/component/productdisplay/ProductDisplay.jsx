import React, { useContext, useState } from "react";
import "./ProductDisplay.css";
import { ShopContext } from "../../context/ShopContext";

const ProductDisplay = ({ product }) => {


  const {addToCart}=useContext(ShopContext)
  return (
    <div className="productdisplay">
      
      {/* LEFT SIDE */}
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.img} alt="" />
          <img src={product.img} alt="" />
          <img src={product.img} alt="" />
          <img src={product.img} alt="" />
        </div>

        <div className="productdisplay-main-img">
          <img src={product.img} alt="" />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="productdisplay-right">
        <h1>{product.name}</h1>

        <div className="productdisplay-rating">
          ⭐⭐⭐⭐⭐ <span>(122)</span>
        </div>

        <div className="productdisplay-prices">
          <div className="productdisplay-old-price">
            ${product.old_price}
          </div>
          <div className="productdisplay-new-price">
            ${product.new_price}
          </div>
        </div>

        <p className="productdisplay-description">
          A lightweight, usually knitted, pullover shirt, close-fitting and
          with a round neckline.
        </p>

        <div className="productdisplay-size">
          <h2>Select Size</h2>
          <div className="productdisplay-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>

        <button className="addtocart-btn" onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>

        <p className="productdisplay-category">
          <span>Category :</span> Women, T-Shirt, Crop Top
        </p>
        <p className="productdisplay-tags">
          <span>Tags :</span> Modern, Latest
        </p>
      </div>

    </div>
  );
};

export default ProductDisplay;




