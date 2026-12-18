

import React from 'react'
import Navbar from './component/navbar/Navbar'
import {Routes, Route,  } from 'react-router-dom'
import Product from './pages/Product'
import Shop from './pages/Shop'
import ShopCategory from './pages/ShopCategory'
import Cart from './pages/Cart'
import LoginSignup from './pages/LoginSignup'
import womban from './component/assets/images/womban.jpg'
import Kidban from './component/assets/images/Kidban.jpg'
import meanBanner from './component/assets/images/meanBanner.jpg'
import Footer from './component/footer/Footer'
Footer
function App() {
  return (
    <div>
      <Navbar />
      <div className='con'>
      <Routes >
        <Route path="/" element={<Shop />} />
        <Route path="/mens" element={<ShopCategory category="men" banner={meanBanner}/>} />
        <Route path="/womens" element={<ShopCategory category="women" banner={womban}/>} />
        <Route path="/kid" element={<ShopCategory category="kid" banner={Kidban } />} />
        <Route path="/product" element={<Product />}>
           <Route path=":ProductId" element={<Product />} />
        </Route>
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginSignup />} />
      
       
      </Routes>
      </div>
 
     <Footer/>
    </div>
  )
}

export default App
