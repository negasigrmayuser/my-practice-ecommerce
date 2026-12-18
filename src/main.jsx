import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import ShopContextProvider from './context/ShopContext' // ✅ import

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
    <ShopContextProvider>   {/* ✅ CONFIRMED */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ShopContextProvider>
  // </React.StrictMode>
)

