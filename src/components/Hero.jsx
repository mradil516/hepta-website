import React, { useState, useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const contentRef = useRef(null);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const reloadPage = () => window.location.reload();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-pop');
        }
      },
      { threshold: 0.4 }
    );

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="hero">
        {/* Side menu */}
        {menuOpen && (
          <div className="side-menu">
            <ul>
              <li>Home</li>
              <li>Hotels</li>
              <li>About Us</li>
              <li>Gallery</li>
              <li>News</li>
              <li>Contact</li>
            </ul>
          </div>
        )}

        {/* Hero content */}
        <div className="hero-content" ref={contentRef}>
          <h1>Travel & Tours</h1>
          <p>
            A free template by{" "}
            <span
              style={{ cursor: "pointer", textDecoration: "underline" }}
              onClick={() => window.open("https://colorlib.com", "_blank")}
            >
              Colorlib
            </span>
            . Download and share!
          </p>
          <button onClick={reloadPage}>Visit Colorlib</button>
        </div>

        {/* Scroll Down Button */}
        <a href="#about" className="scroll-down">SCROLL DOWN</a>
      </header>

      {/* Target Section */}
      <section id="about" className="about-section">
      </section>
    </>
  );
};

export default Hero;
