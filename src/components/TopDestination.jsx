import React, { useEffect, useRef } from 'react';
import './TopDestination.css';

const destinations = [
  {
    img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80',
    title: 'Food & Wines',
    stars: 4,
    reviews: '3,239 reviews',
  },
  {
    img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    title: 'Resort & Spa',
    stars: 4,
    reviews: '4,921 reviews',
  },
  {
    img: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    title: 'Hotel Rooms',
    stars: 4,
    reviews: '2,112 reviews',
  },
  {
    img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80', // Real mountain
    title: 'Mountain',
    stars: 4,
    reviews: '6,421 reviews',
  },
];

function StarRating({ count }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={`star ${i <= count ? 'filled' : 'empty'}`}>★</span>
    );
  }
  return <div className="star-rating">{stars}</div>;
}

export default function TopDestination() {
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
      { threshold: 0.3 }
    );

    cardRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (title) => {
    alert(`You clicked: ${title}`);
  };

  return (
    <section className="top-destination-section" id="top-destination">
      <h2 className="top-destination-title">Top Destination</h2>
      <p className="top-destination-desc">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor,
        iusto doloremque quo odio repudiandae sunt eveniet? Enim facilis laborum
        voluptate id porro, culpa maiores quis, blanditiis laboriosam alias. Sed.
      </p>
      <div className="destination-cards">
        {destinations.map(({ img, title, stars, reviews }, idx) => (
          <div
            className="destination-card"
            key={idx}
            ref={el => (cardRefs.current[idx] = el)}
          >
            <img src={img} alt={title} className="destination-image" />
            <h4 className="destination-title" onClick={() => handleClick(title)}>
              {title}
            </h4>
            <StarRating count={stars} />
            <p className="destination-reviews">{reviews}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
