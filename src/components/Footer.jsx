import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <div className="footer-column">
          <h4>Quick Link</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#help">Help</a></li>
            <li><a href="#rooms">Rooms</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Support</h4>
          <ul>
            <li><a href="#location">Our Location</a></li>
            <li><a href="#hosts">The Hosts</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#restaurant">Restaurant</a></li>
          </ul>
        </div>

        <div className="footer-column contact-info">
          <h4>Contact Info</h4>
          <p><strong>Address:</strong><br />
             98 West 21th Street, Suite 721<br />
             New York NY 10016
          </p>
          <p><strong>Phone:</strong><br />
             (+1) 435 3533
          </p>
          <p><strong>Email:</strong><br />
             info@yourdomain.com
          </p>
        </div>

        <div className="footer-column subscribe">
          <h4>Subscribe</h4>
          <p>Sign up for our newsletter</p>
          <form className="subscribe-form" onSubmit={e => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email..." 
              aria-label="Email"
              required
            />
            <button type="submit" aria-label="Subscribe">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" height="20" 
                fill="currentColor" 
                viewBox="0 0 16 16"
              >
                <path d="M15.854.146a.5.5 0 0 0-.611-.146L.54 6.292a.5.5 0 0 0 0 .916l5.111 1.874 1.874 5.11a.5.5 0 0 0 .916 0l6.292-14.703a.5.5 0 0 0-.146-.611z"/>
              </svg>
            </button>
          </form>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <p>
          Copyright © 2025 All rights reserved | This template is made with{' '}
          <span role="img" aria-label="heart">❤️</span> by Colorlib
        </p>
        <div className="footer-social">
          <a href="#facebook" aria-label="Facebook" className="social-icon facebook">f</a>
          <a href="#twitter" aria-label="Twitter" className="social-icon twitter">t</a>
          <a href="#instagram" aria-label="Instagram" className="social-icon instagram">📷</a>
          <a href="#linkedin" aria-label="LinkedIn" className="social-icon linkedin">in</a>
          <a href="#youtube" aria-label="YouTube" className="social-icon youtube">▶</a>
        </div>
      </div>
    </footer>
  );
}
