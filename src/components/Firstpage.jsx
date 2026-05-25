import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap-icons/font/bootstrap-icons.css';
import watch from '../assets/watch.png'
import delivery from '../assets/delivery.jpg'
import guarantee from '../assets/guarantee.jpg'
import offers from '../assets/offers.png'
import secure from '../assets/secure.png'
import phone from '../assets/phone.png'
import ear from '../assets/ear.jpg'

import item1 from '../assets/item1.jpg'
import item2 from '../assets/item2.jpg'
import item3 from '../assets/item3.jpg'
import item4 from '../assets/item4.jpg'

import item6 from '../assets/item6.jpg'
import item7 from '../assets/item7.jpg'
import item8 from '../assets/item8.jpg'
import item9 from '../assets/item9.jpg'

import insta1 from '../assets/insta1.jpg'
import insta2 from '../assets/insta2.jpg'
import insta3 from '../assets/insta3.jpg'
import insta4 from '../assets/insta4.jpg'
import insta5 from '../assets/insta5.jpg'
import instagram from '../assets/instagram.png'
import { useNavigate } from 'react-router-dom';

const InstaPosts = [
  { id: '108', image: insta1 },
  { id: '109', image: insta2 },
  { id: '110', image: insta3 },
  { id: '111', image: insta4 },
  { id: '112', image: insta5 }
]


const Firstpage = ({ addToCart }) => {
    const navigate = useNavigate();
  return (
    <>
      {/* <div className='left'>
        <div className='content'>
          <h1>YOUR</h1>
          <h1>PRODUCTS ARE</h1>
          <h1>GREAT.</h1>

          <button className='button'>Shop Product</button>
        </div>

        <div className='image'>
          <img src={watch} alt='watch' height='90%' />
      
        </div>
      </div> */}
      <Carousel className="hero-carousel" data-bs-theme="dark">
        <Carousel.Item className='slide1'>
          <div className='div1'>
            <img
              src={watch}
              alt="First slide"
            />
          </div>
          <Carousel.Caption>
            <div className='slideone'>
              <h1 className='slideone'>Your Products are Great...</h1>
              <h3 className='slidone'>Best offers ongoing</h3>
            </div>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item className='slide2'>
          <div className='div2'>
            <img
              src={phone}
              alt="Second slide"
              width='50%'
            />
          </div>
          <Carousel.Caption>
            <div className='slidetwo'>
              <h1 className='slidetwo'>Best Mobile Offers</h1>
              <h3 className='slidtwo'>Buy with best offers%</h3>
            </div>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>



      <section id='section'>
        <div className='services'>
          <div className='service-item'>
            <img src={delivery} alt='delivery' />
            <h3>FREE DELIVERY</h3>
            <p>Consectetur adipi elit lorem ipsum dolor sit amet.</p>
          </div>

          <div className='service-item'>
            <img src={guarantee} alt='guarantee' />
            <h3>QUALITY GUARANTEE</h3>
            <p>Dolor sit amet lorem ipsum consectetur adipi elit.</p>
          </div>

          <div className='service-item'>
            <img src={offers} alt='offers' />
            <h3>DAILY OFFERS</h3>
            <p>Amet consectetur adipi elit lorem ipsum dolor sit.</p>
          </div>

          <div className='service-item'>
            <img src={secure} alt='secure' />
            <h3>100% SECURE PAYMENT</h3>
            <p>Lorem ipsum dolor sit amet,</p>
            <p>consectetur adipi elit.</p>
          </div>
        </div>
      </section>

      <section id='section1'>
        <div className='products'>
          <h1>MOBILE PRODUCTS</h1>

          <div className='product-list'>
            {product.map((item) => (
              <div className='card' key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}>
                <img src={item.image} alt={item.Name} />
                <h2>{item.Name}</h2>
                <p>{item.Price}</p>
                <button
                  className='button1'
                  onClick={(e) => {
                    e.stopPropagation()
                    addToCart(item)
                  }}
                >
                  Add to Cart
                </button>              </div>
            ))}
          </div>
        </div>
      </section>

      <section id='section2'>
        <div className='products'>
          <h1>SMART WATCHES</h1>

          <div className='product-list'>
            {watches.map((item) => (
              <div className='card' key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}>
                <img src={item.image} alt={item.Name} />
                <h2>{item.Name}</h2>
                <p>{item.Price}</p>
                <button
                  className='button1'
                  onClick={(e) => {
                    e.stopPropagation()
                    addToCart(item)
                  }}
                >
                  Add to Cart
                </button>             </div>
            ))}
          </div>
        </div>
      </section>

      <section id="section3">
  <div className="sale-banner">
    
    <div className="sale-content">
      <p className="offer">UP TO 10% OFF</p>

      <h1>
        NEW YEAR <span>SALE</span>
      </h1>

      <p className="desc">
        Discover the latest gadgets and accessories at unbeatable prices.
      </p>

      <button className="shop-btn">Shop Now</button>
    </div>

    <div className="sale-image">
      <img src={phone} alt="smartphone" />
    </div>

  </div>
</section>

      <section id="section4">
  <div className="subscribe-container">
    
    <div className="subscribe-content">
      <h1>Subscribe to Our Newsletter</h1>
      <p>
        Get the latest news, updates, and exclusive deals delivered
        directly to your inbox.
      </p>
    </div>

    <div className="subscribe-form">
      <input
        type="email"
        placeholder="Enter your email address"
      />
      <button>Subscribe</button>
    </div>

  </div>
</section>

      <section id='section5'>
  <div className="products">
    <h1>SHOP OUR INSTA</h1>

    <div className="product-list">
      {InstaPosts.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} alt="instagram post" />

          {/* Instagram Logo */}
          <div className="insta-overlay">
            <i className="bi bi-instagram"></i>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
    </>
  )
}

export default Firstpage
export const product = [
  { id: '100', Name: 'IPHONE 10', Price: '$980', image: item1 },
  { id: '101', Name: 'IPHONE 11', Price: '$1100', image: item2 },
  { id: '102', Name: 'IPHONE 8', Price: '$780', image: item3 },
  { id: '103', Name: 'IPHONE 13', Price: '$1500', image: item4 }
]
export const watches = [
  { id: '104', Name: 'PINK WATCH', Price: '$870', image: item6 },
  { id: '105', Name: 'HEAVY WATCH', Price: '$680', image: item7 },
  { id: '106', Name: 'SPOTTED WATCH', Price: '$750', image: item8 },
  { id: '107', Name: 'BLACK WATCH', Price: '$650', image: item9 }
]