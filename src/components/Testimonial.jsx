import React, { useEffect, useRef } from 'react';
import './Testimonial.css';

const testimonials = [
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/person_1.jpg',
    name: 'Clare Gupta',
    text: `“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”`,
  },
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/person_2.jpg',
    name: 'Rogie Slater',
    text: `“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”`,
  },
  {
    img: 'https://preview.colorlib.com/theme/hepta/images/person_1.jpg',
    name: 'John Doe',
    text: `“Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.”`,
  },
];

export default function Testimonial() {
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-pop');
          }
        });
      },
      { threshold: 0.2 }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">Happy Customers</h2>
      <div className="testimonial-list">
        {testimonials.map(({ img, name, text }, idx) => (
          <div
            className="testimonial-item"
            key={idx}
            ref={(el) => (itemRefs.current[idx] = el)}
          >
            <img src={img} alt={`${name} avatar`} className="testimonial-avatar" />
            <p className="testimonial-text"><em>{text}</em></p>
            <p className="testimonial-name">— {name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}