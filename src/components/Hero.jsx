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
    <header className="hero">
      <nav className="navbar">
        <div className="logo" onClick={reloadPage}>Hepta</div>
        <div className="hamburger" onClick={toggleMenu}>&#9776;</div>
      </nav>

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

      <div className="hero-content" ref={contentRef}>
        <h1>Travel & Tours</h1>
        <p>A free template by <span>Colorlib</span>. Download and share!</p>
        <button onClick={reloadPage}>Visit Colorlib</button>
      </div>

      <a href="#about" className="scroll-down">SCROLL DOWN</a>
    </header>
  );
};

export default Hero;
