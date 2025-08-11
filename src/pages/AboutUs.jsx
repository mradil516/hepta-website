import React, { useState, useEffect, useRef } from "react";
import "./AboutUs.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const galleryImages = [
  "https://plus.unsplash.com/premium_photo-1672976833398-db9d54eec057?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGdhbGxlcnklMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1534704031910-abac7ba2103f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdhbGxlcnklMjByb29tJTIwbG9vYmJ5fGVufDB8fDB8fHww",
  "https://media.istockphoto.com/id/1310193774/photo/show-room-futuristic.webp?a=1&b=1&s=612x612&w=0&k=20&c=EFp5j1SY4ACSusUs3vyA6Eh89iJreX8gugcIQ1QXFIU=",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
];

const teamMembers = [
  { name: "Vince Richardson", role: "CEO, CO-FOUNDER", img: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Jean Love", role: "CTO, CO-FOUNDER", img: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Jeff Stark", role: "MARKETER, CO-FOUNDER", img: "https://randomuser.me/api/portraits/men/46.jpg" },
  { name: "Vince Richardson", role: "CEO, CO-FOUNDER", img: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Jean Love", role: "CTO, CO-FOUNDER", img: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Jeff Stark", role: "MARKETER, CO-FOUNDER", img: "https://randomuser.me/api/portraits/men/46.jpg" },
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
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
            alt="Welcome"
          />
        </div>
        <div className="welcome-text">
          <h2>Welcome Travel & Tours</h2>
          <p>
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts. Separated they
            live in Bookmarksgrove right at the coast of the Semantics, a large
            language ocean.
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
  );
}
