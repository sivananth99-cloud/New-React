import React, { useState } from 'react'
import './App.css'
import Form from 'react-bootstrap/Form'
import 'bootstrap/dist/css/bootstrap.min.css'

import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'

import Firstpage, { product, watches } from './components/Firstpage'
import Footer from './components/Footer'
import Search from './components/Search'
import Param from './components/Param'
import Cart from './components/Cart'

import save from './assets/save.png'
import buy from './assets/buy.png'

const Home = ({ addToCart, cart }) => {

  const navigate = useNavigate();

  const handleSearch = () => {
    navigate("/search");
  };

  const goCart = () => {
    navigate("/cart");
  };

  return (
    <div>
      <nav className='heading'>

        <h1>MiniStore.</h1>

        <div className='menu'>

          <h3><a href="/">Home</a></h3>
          <h3><a href="#section">Services</a></h3>
          <h3><a href="#section1">Products</a></h3>
          <h3><a href="#section2">Watches</a></h3>
          <h3><a href="#section3">Sale</a></h3>
          <h3><a href="/">Blog</a></h3>

          <Form.Select aria-label="Default select example">
            <option>Pages</option>
            <option value="1">ABOUT</option>
            <option value="2">BLOG</option>
            <option value="3">SHOP</option>
            <option value="4">CART</option>
          </Form.Select>

          <div className='icon'>

            <img
              src={save}
              alt='save'
              className='icon-img'
              onClick={handleSearch}
            />

            <img
              src={buy}
              alt='buy'
              className='icon-img'
              onClick={goCart}
            />

            <span>{cart.length}</span>

          </div>

        </div>
      </nav>

      <Firstpage addToCart={addToCart} />
      <Footer />
    </div>
  )
}

const App = () => {

  const [cart, setCart] = useState([])

  const addToCart = (item) => {

  const existingItem = cart.find(
    (cartItem) => cartItem.id === item.id
  )

  if (existingItem) {

    const updatedCart = cart.map((cartItem) =>

      cartItem.id === item.id
        ? {
            ...cartItem,
            quantity:
              cartItem.quantity + item.quantity
          }
        : cartItem
    )

    setCart(updatedCart)

  } else {

    setCart([...cart, item])
  }
}

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              cart={cart}
            />
          }
        />

        <Route path="/search" element={<Search />} />

        <Route
          path="/product/:id"
          element={
            <Param
              product={[...product, ...watches]}
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/cart"
          element={<Cart cart={cart} />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App