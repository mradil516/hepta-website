import React, { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import BlogPost from '../components/BlogPost';
import Testimonial from '../components/Testimonial';
import TopDestination from '../components/TopDestination';
import Footer from '../components/Footer';

export default function Home() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-pop');
            observer.unobserve(entry.target); 
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <>
      <div ref={addToRefs}>
        <Hero />
      </div>
      <div ref={addToRefs}>
        <AboutSection />
      </div>
      <div ref={addToRefs}>
        <ServicesSection />
      </div>
      <div ref={addToRefs}>
        <BlogPost />
      </div>
      <div ref={addToRefs}>
        <Testimonial />
      </div>
      <div ref={addToRefs}>
        <TopDestination />
      </div>
      <div ref={addToRefs}>
        <Footer />
      </div>
    </>
  );
}
