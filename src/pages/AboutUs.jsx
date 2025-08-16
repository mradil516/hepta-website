import React, { useState, useEffect, useRef } from "react";
import "./AboutUs.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiSend } from "react-icons/fi";

const galleryImages = [
 "https://preview.colorlib.com/theme/hepta/images/slider-1.jpg",
  "https://preview.colorlib.com/theme/hepta/images/slider-2.jpg",
  "https://preview.colorlib.com/theme/hepta/images/slider-3.jpg",
  "https://preview.colorlib.com/theme/hepta/images/slider-5.jpg",
  "https://preview.colorlib.com/theme/hepta/images/slider-4.jpg",
  "https://preview.colorlib.com/theme/hepta/images/slider-6.jpg",
  
];

const teamMembers = [
  { name: "Vince Richardson", role: "CEO, CO-FOUNDER", img: "https://preview.colorlib.com/theme/hepta/images/person_3.jpg" },
  { name: "Jean Love", role: "CTO, CO-FOUNDER", img: "https://preview.colorlib.com/theme/hepta/images/person_1.jpg" },
  { name: "Jeff Stark", role: "MARKETER, CO-FOUNDER", img: "https://preview.colorlib.com/theme/hepta/images/person_2.jpg" },
  { name: "Vince Richardson", role: "CEO, CO-FOUNDER", img: "https://preview.colorlib.com/theme/hepta/images/person_3.jpg"  },
  { name: "Jean Love", role: "CTO, CO-FOUNDER", img:"https://preview.colorlib.com/theme/hepta/images/person_1.jpg"  },
  { name: "Jeff Stark", role: "MARKETER, CO-FOUNDER", img: "https://preview.colorlib.com/theme/hepta/images/person_2.jpg" },
];

export default function AboutUs() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRefs = useRef([]);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === galleryImages.length - 1 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Scroll animation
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

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <section
        className="hero-section scroll-animate"
        ref={(el) => (sectionRefs.current[0] = el)}
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1350&q=80')`,
        }}
      >
        <div className="hero-content">
          <h1>About Us</h1>
          <p>
            A free template by{" "}
            <a
              href="https://colorlib.com"
              target="_blank"
              rel="noopener noreferrer"
              className="colorlib-link"
            >
              Colorlib
            </a>
            . Download and share!
          </p>
        </div>
      </section>

      {/* Welcome Section */}
      <section
        className="welcome-section scroll-animate"
        ref={(el) => (sectionRefs.current[1] = el)}
      >
        <div className="welcome-image">
          <img
            src="https://preview.colorlib.com/theme/hepta/images/slider-1.jpg"
            alt="Welcome"
          />
        </div>
        <div className="welcome-text">
          <h2>Welcome Travel & Tours</h2>
          <p>
           Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.

A small river named Duden flows by their place and supplies it with the necessary regelialia.
          </p>
          <button>LEARN MORE</button>
        </div>
      </section>

      {/* Hotel Gallery */}
      <section
        className="hotel-gallery scroll-animate"
        ref={(el) => (sectionRefs.current[2] = el)}
      >
        <h2>Hotel Gallery</h2>
        <p>
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia, there live the blind texts. Separated they
          live in Bookmarksgrove right at the coast of the Semantics, a large
          language ocean.
        </p>
        <div className="gallery-slider">
          <FaChevronLeft className="arrow" onClick={prevSlide} />
          <img src={galleryImages[currentIndex]} alt="Gallery" />
          <FaChevronRight className="arrow" onClick={nextSlide} />
        </div>
      </section>

      {/* Team Section */}
      <section
        className="team-section scroll-animate"
        ref={(el) => (sectionRefs.current[3] = el)}
      >
        <h2>Team</h2>
        <p>
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia, there live the blind texts. Separated they
          live in Bookmarksgrove right at the coast of the Semantics, a large
          language ocean.
        </p>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <img src={member.img} alt={member.name} />
              <p className="role">{member.role}</p>
              <h4>{member.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function Footer() {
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
