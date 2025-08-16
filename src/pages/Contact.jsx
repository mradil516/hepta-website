import React, { useEffect, useRef } from 'react';
import './Contact.css';
import Footer from '../components/Footer';

const testimonials = [
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/person_1.jpg',
    name: 'Clare Gupta',
    text: `“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia...”`,
  },
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/person_2.jpg',
    name: 'Rogie Slater',
    text: `“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia...”`,
  },
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/person_3.jpg',
    name: 'John Doe',
    text: `“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia...”`,
  },
];

export default function Contact() {
  const animatedRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-pop');
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="contact-page page-section">

        {/* Hero Section */}
        <div
          className="hero-section scroll-animate"
          ref={(el) => (animatedRefs.current[0] = el)}
        >
          <img
            src="https://preview.colorlib.com/theme/hepta/images/slider-3.jpg"
            alt="Hero"
            className="hero-image"
          />
          <div className="hero-text">
            <h1>Contact</h1>
            <p>
              A free template by{" "}
              <span
                onClick={() => window.open('https://colorlib.com', '_blank')}
                style={{ cursor: 'pointer', textDecoration: 'underline' }}
              >
                Colorlib
              </span>. Download and share!
            </p>
          </div>
        </div>

        {/* Contact Form + Info */}
        <div
          className="contact-container container scroll-animate"
          ref={(el) => (animatedRefs.current[1] = el)}
        >
          <div className="form-section">
            <input type="text" placeholder="Name" />
            <input type="text" placeholder="Phone" />
            <input type="email" placeholder="Email" />
            <textarea placeholder="Write Message" rows="5"></textarea>
            <button>Send Message</button>
          </div>

          <div className="info-section">
            <h4>ADDRESS:</h4>
            <p>
              98 West 21th Street, Suite 721<br />
              New York NY 10016
            </p>
            <h4>PHONE:</h4>
            <p>(+1) 435 3533</p>
            <h4>EMAIL:</h4>
            <p>info@yourdomain.com</p>
          </div>
        </div>

        {/* Testimonials */}
        <section
          className="testimonial-section scroll-animate"
          ref={(el) => (animatedRefs.current[2] = el)}
        >
          <h2 className="testimonial-title">Happy Customers</h2>
          <div className="testimonial-list">
            {testimonials.map(({ img, name, text }, idx) => (
              <div
                className="testimonial-item scroll-animate"
                key={idx}
                ref={(el) => (animatedRefs.current[idx + 3] = el)}
              >
                <img src={img} alt={`${name} avatar`} className="testimonial-avatar" />
                <p className="testimonial-text"><em>{text}</em></p>
                <p className="testimonial-name">— {name}</p>
              </div>
            ))}
          </div>
        </section>

      </div>

      <Footer />
    </>
  );
}
