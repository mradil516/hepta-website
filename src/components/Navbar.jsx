import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close menu on path change
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="hero-navbar">
      <div className="brand">
        <Link to="/" className="brand-link">Hepta</Link>
      </div>
      <button
        className="navbar-hamburger"
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {menuOpen && (
        <div className="navbar-menu-overlay" onClick={() => setMenuOpen(false)}>
          <nav className="navbar-menu" onClick={(e) => e.stopPropagation()}>
            <Link to="/" className="nav-menu-link">Home</Link>
            {/* Uncomment/add more links when corresponding pages exist */}
            { <Link to="/hotels" className="nav-menu-link">Hotels</Link> }
            <Link to="/about" className="nav-menu-link">About Us</Link>
            {<Link to="/gallery" className="nav-menu-link">Gallery</Link> }
            {<Link to="/news" className="nav-menu-link">News</Link> }
            { <Link to="/contact" className="nav-menu-link">Contact</Link> }
          </nav>
        </div>
      )}
    </header>
  );
}
