import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar'
import Home from './Pages/Home'
import Shop from './Pages/Shop'
import Footer from './components/Footer'
import Cart from './Pages/Cart'
import Checkout from './Pages/Checkout'
import Order from './Pages/Order'
import FilterData from './Pages/FilterData'
import About from './Pages/About'
import Contact from './Pages/Contact'

const App = () => {
  const [order,setOrder] = useState()

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/checkout' element={<Checkout setOrder={setOrder}  />} />
        <Route path='/order-confirmation' element={<Order order={order}  />} />
        <Route path='/filter-data' element={<FilterData />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
