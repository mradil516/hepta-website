import React, { useState, useEffect, useRef } from "react";
import "./Hotels.css";
import {
  FaUtensils,
  FaMapMarkedAlt,
  FaPlane,
  FaHotel,
  FaMountain,
  FaHotTub,
  FaChevronLeft,
  FaChevronRight,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { FiSend } from "react-icons/fi";

export default function Hotels() {
  const services = [
  {
    id: 1,
    title: "Good Foods",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // plate with fork & spoon inside circle
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <circle cx="32" cy="32" r="22" className="icon-ring" />
        <g className="icon-strokes" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 26c2.5 2.5 7.5 2.5 10 0" fill="none" />
          <path d="M27.5 20v18" fill="none" /> {/* fork */}
          <path d="M36.5 22c2.2 1.8 3 4.6 1.6 7.2-1 1.9-3 3-5.1 3.6" fill="none" /> {/* spoon curve */}
        </g>
        <circle cx="32" cy="32" r="4" className="icon-accent" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Travel Anywhere",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // simple globe with location pin
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <circle cx="32" cy="32" r="18" className="icon-ring" />
        <g className="icon-strokes">
          <path d="M14 32h36" fill="none" />
          <path d="M32 14v36" fill="none" />
          <path d="M22 20c6 4 14 4 20 0" fill="none" />
          <path d="M22 44c6-4 14-4 20 0" fill="none" />
        </g>
        <g transform="translate(32,22)">
          <path d="M0 0c2.7 0 4.8 2.2 4.8 4.8C4.8 9.2 0 14 0 14s-4.8-4.8-4.8-9.2C-4.8 2.2 -2.7 0 0 0z" className="icon-accent" />
          <circle cx="0" cy="3" r="1.4" fill="#fff" />
        </g>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Airplane",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // stylized airplane with contrail
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <g className="icon-strokes">
          <path d="M8 36 L44 22 L56 18 L52 24 L44 28 L56 34 L44 36 L28 30 L20 44 L24 46 L8 36 Z" fill="none"/>
          <path d="M12 46c6-6 18-8 28-6" fill="none" strokeDasharray="3 4" />
        </g>
        <circle cx="50" cy="16" r="3" className="icon-accent" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Beach Resort",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // beach umbrella over a small shore/wave
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <g className="icon-strokes">
          <path d="M32 12c10 0 18 6 18 6s-6 4-18 4-18-4-18-4 8-6 18-6z" fill="none" />
          <path d="M32 20v18" fill="none" />
        </g>
        <g className="icon-accent-fill">
          <path d="M12 48c6-4 18-6 28-2" fill="none" stroke="#8bd6cf" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 52c6-3 14-3 24 0" fill="none" stroke="#8bd6cf" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    ),
  },
  {
    id: 5,
    title: "Mountain Climbing",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // layered mountains with a flag accent
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <g className="icon-strokes" fill="none">
          <path d="M8 44 L24 18 L36 34 L48 20 L56 44 Z" />
          <path d="M22 34 L28 24 L32 30" />
        </g>
        <path d="M40 18 L46 22 L44 26" className="icon-accent" /> {/* tiny flag accent */}
      </svg>
    ),
  },
  {
    id: 6,
    title: "Hot Air Balloon",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // balloon with basket and highlight
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <ellipse cx="32" cy="22" rx="12" ry="14" className="icon-ring" />
        <g className="icon-strokes">
          <path d="M24 38c2.2 4 7 6 8 6s5.8-2 8-6" fill="none" />
          <rect x="28" y="42" width="8" height="6" rx="1" />
        </g>
        <ellipse cx="38" cy="18" rx="4" ry="3" className="icon-accent" />
      </svg>
    ),
  },
];


  const galleryImages = [
    "https://preview.colorlib.com/theme/hepta/images/hero_1.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_2.jpg",
    "https://preview.colorlib.com/theme/hepta/images/img_3.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const presidentialRef = useRef(null);
  const [showPresidentialAnimation, setShowPresidentialAnimation] = useState(false);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === presidentialRef.current) {
          setShowPresidentialAnimation(entry.isIntersecting);
        }
      });
    }, { threshold: 0.3 });

    if (presidentialRef.current) observer.observe(presidentialRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll(".scroll-animate");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-section");
        }
      });
    }, { threshold: 0.2 });

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === galleryImages.length - 1 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [galleryImages.length]);

  return (
    <div className="hotels-container">
      {/* Hero Section */}
      <section
        className="hotel-hero"
        style={{
          backgroundImage: `url('https://preview.colorlib.com/theme/hepta/images/slider-4.jpg')`,
        }}
      >
        <div className="hotel-overlay">
          <h1>Our Hotel</h1>
          <p>
            A free template by{" "}
            <a
              href="https://colorlib.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Colorlib
            </a>
            . Download and share!
          </p>
        </div>
      </section>

      {/* Services Section – REPLACED */}
      <section className="services scroll-animate">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div className="service-item" key={index}>
                <div className="icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Family Room */}
      <section className="family-room scroll-animate">
        <img src="https://preview.colorlib.com/theme/hepta/images/slider-1.jpg" alt="Family Room" />
        <div className="family-text">
          <h2>Family Room</h2>
          <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.

A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
   
          <button>Learn More</button>
        </div>

        <div className={`presidential-room ${showPresidentialAnimation ? "animate-pop" : ""}`} ref={presidentialRef}>
          <img src="https://preview.colorlib.com/theme/hepta/images/slider-2.jpg" alt="Presidential Room" className="presidential-image" />
          <div className="presidential-text">
            <h2>Presidential Room</h2>
            <p>Presidential Room
Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.

A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
          
            <a href="#" className="learn-more-link">Learn More</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="hotel-gallery scroll-animate">
        <h2>Hotel Gallery</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor, iusto doloremque quo odio repudiandae sunt eveniet? Enim facilis laborum voluptate id porro, culpa maiores quis, blanditiis laboriosam alias. Sed.</p>
        <div className="carousel">
          <button className="carousel-btn left" onClick={prevImage}><FaChevronLeft /></button>
          <img src={galleryImages[currentIndex]} alt={`Gallery ${currentIndex + 1}`} className="carousel-image" />
          <button className="carousel-btn right" onClick={nextImage}><FaChevronRight /></button>
        </div>
      </section>

      {/* More Hotel Features */}
      <section className="features">
        <h2>More Hotel Features</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor,
          iusto doloremque quo odio repudiandae sunt eveniet? Rem facilis
          laborum voluptate id porro, culpa maiores quis, blanditiis laboriosam alias. Sed.
        </p>
        <div className="feature-list">
          <div className="feature-card">
            <img
              src="https://preview.colorlib.com/theme/hepta/images/img_1.jpg"
              alt="Feature 1"
            />
            <h4>Five Reasons to Stay at Villa Resort</h4>
          </div>
          <div className="feature-card">
            <img
              src="https://preview.colorlib.com/theme/hepta/images/img_2.jpg"
              alt="Feature 2"
            />
            <h4>Five Reasons to Stay at Villa Resort</h4>
          </div>
          <div className="feature-card">
            <img
              src="https://preview.colorlib.com/theme/hepta/images/img_3.jpg"
              alt="Feature 3"
            />
            <h4>Five Reasons to Stay at Villa Resort</h4>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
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

          <div className="footer-column">
            <h3>Contact Info</h3>
            <p><em>Address:</em><br />98 West 21th Street, Suite 721<br />New York NY 10016</p>
            <p><em>Phone:</em><br />(+1) 435 3533</p>
            <p><em>Email:</em><br />info@yourdomain.com</p>
          </div>

          <div className="footer-column">
            <h3>Subscribe</h3>
            <p>Sign up for our newsletter</p>
            <div className="subscribe-box">
              <input type="email" placeholder="Your email..." />
              <button><FiSend /></button>
            </div>
          </div>
        </div>

        <hr />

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
    </div>
  );
}
