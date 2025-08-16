import React, { useEffect, useRef } from "react";
import "./Gallery.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { FiSend } from "react-icons/fi";

export default function Gallery() {
  const images = [
    "https://preview.colorlib.com/theme/hepta/images/img_2.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_1.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_3.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_5.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_1.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_2.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_5.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_3.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_1.jpg", // 9th (index 8) - will be big
    "https://preview.colorlib.com/theme/hepta/images/img_2.jpg", //10th (index 9) - will be big
    "https://preview.colorlib.com/theme/hepta/images/img_3.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_5.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_1.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_3.jpg",
  ];

  const galleryRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-pop");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    galleryRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section
        className="gallery-hero"
        style={{
          backgroundImage:
            "url('https://preview.colorlib.com/theme/hepta/images/slider-2.jpg')",
        }}
      >
        <div className="gallery-hero-overlay">
          <h1>Gallery</h1>
          <p>
            A free template by{" "}
            <a
              href="https://colorlib.com"
              target="_blank"
              rel="noopener noreferrer"
              className="colorlib"
            >
              Colorlib
            </a>
            . Download and share!
          </p>
        </div>
      </section>

      {/* Images */}
      <section className="gallery-grid">
        {images.map((src, index) => (
          <div
            key={index}
            className={`gallery-item scroll-animate ${
              index === 8 || index === 9 ? "big" : ""
            }`}
            ref={(el) => (galleryRefs.current[index] = el)}
          >
            <img src={src} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          {/* Quick Link */}
          <div className="footer-column">
            <h3>Quick Link</h3>
            <ul>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Terms &amp; Conditions</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Help</a>
              </li>
              <li>
                <a href="#">Rooms</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-column">
            <h3>Support</h3>
            <ul>
              <li>
                <a href="#">Our Location</a>
              </li>
              <li>
                <a href="#">The Hosts</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Restaurant</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-column">
            <h3>Contact Info</h3>
            <p>
              <em>Address:</em>
              <br />
              98 West 21th Street, Suite 721
              <br />
              New York NY 10016
            </p>
            <p>
              <em>Phone:</em>
              <br />
              (+1) 435 3533
            </p>
            <p>
              <em>Email:</em>
              <br />
              info@yourdomain.com
            </p>
          </div>

          {/* Subscribe */}
          <div className="footer-column">
            <h3>Subscribe</h3>
            <p>Sign up for our newsletter</p>
            <div className="subscribe-box">
              <input type="email" placeholder="Your email..." />
              <button>
                <FiSend />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr />

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            Copyright © 2025 All rights reserved | This template is made with{" "}
            <span className="heart">❤</span> by <a href="https://colorlib.com">Colorlib</a>
          </p>
          <div className="social-icons">
            <a href="#" aria-label="facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="twitter">
              <FaTwitter />
            </a>
            <a href="#" aria-label="instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="linkedin">
              <FaLinkedinIn />
            </a>
            <a href="#" aria-label="youtube">
              <FaYoutube />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
