
import React, { useContext, useState } from 'react'
import logo from '../assets/images/logo.png'
import cart from '../assets/images/cart.png'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../context/ShopContext'

function Navbar() {
  const [menu, setMenu] = useState("Shop")
  const [open, setOpen] = useState(false)   // 👈 new
  const { getTotalCartItems } = useContext(ShopContext)

  return (
    <div className='Navbar'>
      <div className='nav-log'>
        <img src={logo} alt="" />
        <p>SHOPPER</p>
      </div>

      {/* Hamburger */}
      

      <ul className={`nav-menu ${open ? "active" : ""}`}>
        <li onClick={() => { setMenu("Shop"); setOpen(false) }}>
          <Link to="/">Shop</Link>{menu==="Shop" && <hr />}
        </li>
        <li onClick={() => { setMenu("mens"); setOpen(false) }}>
          <Link to="/mens">Men</Link>{menu==="mens" && <hr />}
        </li>
        <li onClick={() => { setMenu("women"); setOpen(false) }}>
          <Link to="/womens">Women</Link>{menu==="women" && <hr />}
        </li>
        <li onClick={() => { setMenu("kids"); setOpen(false) }}>
          <Link to="/kid">Kids</Link>{menu==="kids" && <hr />}
        </li>
      </ul>

      <div className='nav-login-cart'>
        <Link to='/login'><button>Login</button></Link>
        <Link to='/cart'><img src={cart} alt="" /></Link>
        <div className='nav-bar-count'>{getTotalCartItems()}</div>
      </div>
      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </div>
  )
}

export default Navbar
