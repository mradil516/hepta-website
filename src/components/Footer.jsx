import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiSend } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Quick Link */}
        <div className="footer-column">
          <h3>Quick Link</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Help</a></li>
            <li><a href="#">Rooms</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-column">
          <h3>Support</h3>
          <ul>
            <li><a href="#">Our Location</a></li>
            <li><a href="#">The Hosts</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Restaurant</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-column">
          <h3>Contact Info</h3>
          <p><em>Address:</em><br />98 West 21th Street, Suite 721<br />New York NY 10016</p>
          <p><em>Phone:</em><br />(+1) 435 3533</p>
          <p><em>Email:</em><br />info@yourdomain.com</p>
        </div>

        {/* Subscribe */}
        <div className="footer-column">
          <h3>Subscribe</h3>
          <p>Sign up for our newsletter</p>
          <div className="subscribe-box">
            <input type="email" placeholder="Your email..." />
            <button><FiSend /></button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr />

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>
          Copyright © 2025 All rights reserved | This template is made with <span className="heart">❤</span> by <a href="https://colorlib.com">Colorlib</a>
        </p>
        <div className="social-icons">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaYoutube /></a>
        </div>
      </div>
    </footer>
  );
}
