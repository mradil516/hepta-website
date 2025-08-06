import React, { useEffect, useRef } from 'react';
import './ServicesSection.css';
import {
  FaPlane,
  FaUtensils,
  FaMapMarkedAlt,
  FaMountain,
  FaHotTub,
  FaHotel
} from 'react-icons/fa';

const services = [
  {
    title: 'Good Foods',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
    icon: <FaUtensils />
  },
  {
    title: 'Travel Anywhere',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
    icon: <FaMapMarkedAlt />
  },
  {
    title: 'Airplane',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
    icon: <FaPlane />
  },
  {
    title: 'Beach Resort',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
    icon: <FaHotel />
  },
  {
    title: 'Mountain Climbing',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
    icon: <FaMountain />
  },
  {
    title: 'Hot Air Balloon',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
    icon: <FaHotTub />
  }
];

const ServicesSection = () => {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-pop');
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services-section" id="services">
      <h2 className="services-title">Experience Once In Your Life Time</h2>
      <p className="services-intro">
        Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.
        Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div
            key={index}
            className="service-box"
            ref={el => (cardRefs.current[index] = el)}
          >
            <div className="service-icon">{service.icon}</div>
            <div className="service-info">
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
