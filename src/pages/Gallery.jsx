import React, { useEffect, useRef } from "react";
import "./Gallery.css";

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80", // juice
    "https://images.unsplash.com/photo-1656275544060-1c0515d192b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z2FsbGVyeSUyMHBob3RvfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80", // living room
    "https://images.unsplash.com/photo-1509475826633-fed577a2c71b?auto=format&fit=crop&w=800&q=80", // climbing
    "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80", // juice repeat
    "https://images.unsplash.com/photo-1513104361122-8200eb486a94?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Uk9PTSUyMFBSRVNJREVOVElBTHxlbnwwfHwwfHx8MA%3D%3D",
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
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1350&q=80')",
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
            className="gallery-item scroll-animate"
            ref={(el) => (galleryRefs.current[index] = el)}
          >
            <img src={src} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer page-section">
        <div className="container footer-links">
          <div className="footer-column">
            <h4>Quick Link</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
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
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="#restaurant">Restaurant</a></li>
            </ul>
          </div>
          <div className="footer-column contact-info">
            <h4>Contact Info</h4>
            <p><strong>Address:</strong><br />98 West 21th Street, Suite 721<br />New York NY 10016</p>
            <p><strong>Phone:</strong><br />(+1) 435 3533</p>
            <p><strong>Email:</strong><br />info@yourdomain.com</p>
          </div>
          <div className="footer-column subscribe">
            <h4>Subscribe</h4>
            <p>Sign up for our newsletter</p>
            <form className="subscribe-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Your email..." required />
              <button type="submit" aria-label="Subscribe">→</button>
            </form>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="container footer-bottom">
          <p>
            Copyright © 2025 All rights reserved | This template is made with{" "}
            <span role="img" aria-label="heart">❤️</span> by Colorlib
          </p>
          <div className="footer-social">
            <a href="#facebook" aria-label="Facebook" className="social-icon facebook">f</a>
            <a href="#twitter" aria-label="Twitter" className="social-icon twitter">t</a>
            <a href="#instagram" aria-label="Instagram" className="social-icon instagram">📷</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
