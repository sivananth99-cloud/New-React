import React from 'react'
import Form from 'react-bootstrap/Form'
import { useNavigate } from 'react-router-dom'

import save from '../assets/save.png'
import buy from '../assets/buy.png'

const Navbar = ({ cart }) => {

  const navigate = useNavigate();

  const handleSearch = () => {
    navigate("/search");
  };

  const goCart = () => {
    navigate("/cart");
  };

  return (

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
  )
}

export default Navbar