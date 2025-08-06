import React, { useState, useEffect, useRef } from 'react';
import './BlogPost.css';

const sliderImages = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80'
];

const blogPosts = [
  {
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    date: 'FEBRUARY 26, 2018',
    title: '15 Best Places To Unwind',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
  },
  {
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    date: 'FEBRUARY 26, 2018',
    title: '15 Best Places To Unwind',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
  },
  {
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    date: 'FEBRUARY 26, 2018',
    title: '15 Best Places To Unwind',
    desc: 'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
  },
];

export default function Blog() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const blogCardRefs = useRef([]);
  const blogHeaderRef = useRef(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  // Scroll pop-up animation logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-pop');
          }
        });
      },
      { threshold: 0.3 }
    );

    if (blogHeaderRef.current) observer.observe(blogHeaderRef.current);
    blogCardRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="main-container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1>International Tour Management.</h1>
        <p className="hero-desc">
          Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
          there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.
        </p>

        <div className="slider-container">
          <img
            src={sliderImages[currentSlide]}
            alt="Main Slider"
            className="slider-img"
          />
          <button className="slider-arrow left" onClick={prevSlide}>&#8592;</button>
          <button className="slider-arrow right" onClick={nextSlide}>&#8594;</button>
          <div className="slider-dots">
            {sliderImages.map((_, idx) => (
              <span
                key={idx}
                className={`slider-dot ${idx === currentSlide ? 'active' : ''}`}
              ></span>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog-section" ref={blogHeaderRef}>
        <h2>Recent Blog Post</h2>
        <p className="blog-desc">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia, there live the blind texts. Separated they
          live in Bookmarksgrove right at the coast of the Semantics, a
          large language ocean.
        </p>
        <div className="blog-cards">
          {blogPosts.map((post, i) => (
            <div
              className="blog-card"
              key={i}
              ref={el => blogCardRefs.current[i] = el}
            >
              <img src={post.image} alt="Blog" className="blog-card-img" />
              <div className="blog-card-content">
                <div className="blog-card-date">{post.date}</div>
                <div className="blog-card-title">{post.title}</div>
                <div className="blog-card-desc">{post.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
