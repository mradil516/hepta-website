// Hero.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  const navigate = useNavigate();

  const handleColorlibClick = () => {
    window.open('https://colorlib.com', '_blank');
  };

  return (
    <header className="hero" id="home">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Travel & Tours</h1>
          <p>
            A free template by{" "}
            <span
              onClick={handleColorlibClick}
              style={{ cursor: "pointer", textDecoration: "underline" }}
            >
              Colorlib
            </span>. Download and share!
          </p>
          <div className="hero-actions">
            <button onClick={() => window.open('https://colorlib.com', '_blank')}>
              Visit Colorlib
            </button>
          </div>
        </div>
        {<button className="scroll-down" onClick={() => navigate('/about')}>SCROLL DOWN</button>}
      </div>
    </header>
  );
}
