import React from 'react'

const Footer = () => {
  return (
    <footer className='footer'>

      <div className='footer-container'>

        {/* Logo Section */}
        <div className='footer-box'>
          <h2 className='footer-logo'>MiniStore.</h2>

          <p className='footer-text'>
            Premium gadgets and smart accessories with
            best quality and affordable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div className='footer-box'>
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Shop</li>
            <li>Blogs</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Help */}
        <div className='footer-box'>
          <h3>Help & Support</h3>

          <ul>
            <li>Track Your Order</li>
            <li>Return Policy</li>
            <li>Shipping Details</li>
            <li>Privacy Policy</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* Contact */}
        <div className='footer-box'>
          <h3>Contact Us</h3>

          <p className='footer-text'>
            Have questions or need support?
          </p>

          <p className='contact-info'>
            yourinfo@gmail.com
          </p>

          <p className='contact-info'>
            +55 111 222 333 44
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className='footer-bottom'>
        <p>
          © 2026 MiniStore. All Rights Reserved.
        </p>
      </div>

    </footer>
  )
}

export default Footer