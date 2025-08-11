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
} from "react-icons/fa";

export default function Hotels() {
  const services = [
    { title: "Good Foods", desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.", icon: <FaUtensils /> },
    { title: "Travel Anywhere", desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.", icon: <FaMapMarkedAlt /> },
    { title: "Airplane", desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.", icon: <FaPlane /> },
    { title: "Beach Resort", desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.", icon: <FaHotel /> },
    { title: "Mountain Climbing", desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.", icon: <FaMountain /> },
    { title: "Hot Air Balloon", desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.", icon: <FaHotTub /> },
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

  // Presidential Room animation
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

  // Full page section animations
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

  //  Auto-play slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === galleryImages.length - 1 ? 0 : prev + 1
      );
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, [galleryImages.length]);

  return (
    <div className="hotels-container">
      
      {/* Hero Section */}
      <section className="hero scroll-animate"
        style={{ backgroundImage: 'url("https://preview.colorlib.com/theme/hepta/images/hero_1.jpg")' }}>
        <div className="overlay no-background">
          <h1>Our Hotel</h1>
          <p>A free template by <a href="https://colorlib.com" target="_blank" rel="noopener noreferrer" className="colorlib-link">Colorlib</a>. Download and share!</p>
        </div>
      </section>

      {/* Services Section */}
      <section className="services scroll-animate">
        {services.map((service, index) => (
          <div className="service-item" key={index}>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </section>

      {/* Family Room Section */}
      <section className="family-room scroll-animate">
        <img src="https://plus.unsplash.com/premium_photo-1674035036549-67b8ad6d0be3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0" alt="Family Room" />
        <div className="family-text">
          <h2>Family Room</h2>
          <p>Far far away, behind the word mountains...</p>
          <p>A small river named Duden flows by...</p>
          <button>Learn More</button>
        </div>

        <div className={`presidential-room ${showPresidentialAnimation ? "animate-pop" : ""}`} ref={presidentialRef}>
          <img src="https://images.unsplash.com/photo-1578009864790-cd77c774f75c?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.1.0" alt="Presidential Room" className="presidential-image" />
          <div className="presidential-text">
            <h2>Presidential Room</h2>
            <p>Far far away, behind the word mountains...</p>
            <p>A small river named Duden flows by...</p>
            <a href="#" className="learn-more-link">Learn More</a>
          </div>
        </div>
      </section>

      {/* Hotel Gallery */}
      <section className="hotel-gallery scroll-animate">
        <h2>Hotel Gallery</h2>
        <p>Lorem ipsum dolor sit amet...</p>
        <div className="carousel">
          <button className="carousel-btn left" onClick={prevImage}><FaChevronLeft /></button>
          <img src={galleryImages[currentIndex]} alt={`Gallery ${currentIndex + 1}`} className="carousel-image" />
          <button className="carousel-btn right" onClick={nextImage}><FaChevronRight /></button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer page-section scroll-animate">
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
            <p><strong>Address:</strong><br/>98 West 21th Street, Suite 721<br/>New York NY 10016</p>
            <p><strong>Phone:</strong><br/>(+1) 435 3533</p>
            <p><strong>Email:</strong><br/>info@yourdomain.com</p>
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
          <p>Copyright © 2025 All rights reserved | This template is made with <span role="img" aria-label="heart">❤️</span> by Colorlib</p>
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