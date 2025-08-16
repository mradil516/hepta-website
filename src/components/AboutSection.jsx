import React, { useRef, useEffect } from 'react';
import './AboutSection.css';

const AboutSection = () => {
  const textRef = useRef(null);
  const imageRef = useRef(null);

  const handleWatchVideo = () => {
    window.open('https://www.youtube.com/watch?v=Scxs7L0vhZ4&autoplay=1', '_blank');
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-pop');
          }
        });
      },
      { threshold: 0.3 }
    );

    if (textRef.current) observer.observe(textRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about-section">
      <div className="about-image" ref={imageRef}>
        <img
          src="https://preview.colorlib.com/theme/hepta/images/slider-2.jpg"
          alt="Paris"
        />
      </div>

      <div
        className="about-text"
        ref={textRef}
      >
        <h2>Welcome To Our Website</h2>
        <p>
          Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
          there live the blind texts. Separated they live in Bookmarksgrove right at the coast of
          the Semantics, a large language ocean.
        </p>
        <p>
          A small river named Duden flows by their place and supplies it with the necessary
          regelialia.
        </p>

        <div
          className="video-link"
          onClick={handleWatchVideo}
          role="button"
          tabIndex={0}
          onKeyPress={(e) => { if (e.key === 'Enter') handleWatchVideo(); }}
        >
          <span className="play-icon">&#9658;</span>
          <span className="video-text">WATCH THE VIDEO</span>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
