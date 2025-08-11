import React, { useState, useEffect, useRef } from "react";
import "./BlogPost.css";
/*
  Usage:
  <BlogPost />
*/
const sampleCards = [
  {
    id: 1,
    title: "45 Best Places To Unwind",
    excerpt:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 2,
    title: "45 Best Places To Unwind",
    excerpt:
      "For far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 3,
    title: "45 Best Places To Unwind",
    excerpt:
      "For far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    image:
      "https://images.unsplash.com/photo-1754465164919-ea935adfb7db?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5fHx8ZW58MHx8fHx8"
  },
];

const carouselImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1500&q=60",
    alt: "city street backpacker",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1500&q=60",
    alt: "bridge view",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1500&q=60",
    alt: "living room interior",
  },
];

export default function BlogPost() {
  // carousel state
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);
  const delay = 4500;

  useEffect(() => {
    resetAutoPlay();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };

  }, [index]);

  function resetAutoPlay() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % carouselImages.length);
    }, delay);
  }

  function goTo(i) {
    setIndex(i);
  }

  function prev() {
    setIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  }

  function next() {
    setIndex((prev) => (prev + 1) % carouselImages.length);
  }

  return (
    <div className="bp-root">
      {/* International Tour Management (white) */}
      <section className="bp-white-section">
        <div className="bp-container bp-center">
          <h2 className="bp-hero-title">International Tour Management.</h2>
          <p className="bp-hero-sub">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
            there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the
            Semantics, a large language ocean.
          </p>

          <div className="bp-carousel-wrapper">
            {/* left angled teal shape */}
            <div className="bp-angled-left" />

            <div className="bp-carousel">
              <button className="bp-arrow bp-arrow-left" onClick={prev} aria-label="previous">
                ‹
              </button>

              <div className="bp-carousel-stage">
                {carouselImages.map((item, i) => (
                  <div
                    key={item.id}
                    className={`bp-slide ${i === index ? "active" : ""}`}
                    style={{ transform: `translateX(${(i - index) * 100}%)` }}
                  >
                    <img src={item.image} alt={item.alt} />
                  </div>
                ))}
              </div>

              <button className="bp-arrow bp-arrow-right" onClick={next} aria-label="next">
                ›
              </button>

              <div className="bp-dots">
                {carouselImages.map((_, i) => (
                  <button
                    key={i}
                    className={`bp-dot ${i === index ? "active" : ""}`}
                    onClick={() => goTo(i)}
                    aria-label={`go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* right angled teal shape */}
            <div className="bp-angled-right" />
          </div>
        </div>
      </section>

      {/* Recent Blog Post teal section */}
      <section className="bp-teal-section">
        <div className="bp-container">
          <h2 className="bp-section-title">Recent Blog Post</h2>
          <p className="bp-section-sub">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
            there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the
            Semantics, a large language ocean.
          </p>

          <div className="bp-cards">
            {sampleCards.map((card) => (
              <article key={card.id} className="bp-card">
                <div className="bp-card-media">
                  <img src={card.image} alt={card.title} />
                </div>
                <div className="bp-card-body">
                  <span className="bp-meta">January 9, 2025</span>
                  <h3 className="bp-card-title">{card.title}</h3>
                  <p className="bp-card-excerpt">{card.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
