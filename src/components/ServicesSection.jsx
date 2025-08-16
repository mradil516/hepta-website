import React from "react";
import "./ServicesSection.css";

const services = [
  {
    id: 1,
    title: "Good Foods",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // plate with fork & spoon inside circle
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <circle cx="32" cy="32" r="22" className="icon-ring" />
        <g className="icon-strokes" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 26c2.5 2.5 7.5 2.5 10 0" fill="none" />
          <path d="M27.5 20v18" fill="none" /> {/* fork */}
          <path d="M36.5 22c2.2 1.8 3 4.6 1.6 7.2-1 1.9-3 3-5.1 3.6" fill="none" /> {/* spoon curve */}
        </g>
        <circle cx="32" cy="32" r="4" className="icon-accent" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Travel Anywhere",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // simple globe with location pin
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <circle cx="32" cy="32" r="18" className="icon-ring" />
        <g className="icon-strokes">
          <path d="M14 32h36" fill="none" />
          <path d="M32 14v36" fill="none" />
          <path d="M22 20c6 4 14 4 20 0" fill="none" />
          <path d="M22 44c6-4 14-4 20 0" fill="none" />
        </g>
        <g transform="translate(32,22)">
          <path d="M0 0c2.7 0 4.8 2.2 4.8 4.8C4.8 9.2 0 14 0 14s-4.8-4.8-4.8-9.2C-4.8 2.2 -2.7 0 0 0z" className="icon-accent" />
          <circle cx="0" cy="3" r="1.4" fill="#fff" />
        </g>
      </svg>
    ),
  },
  {
    id: 3,
    title: "Airplane",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // stylized airplane with contrail
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <g className="icon-strokes">
          <path d="M8 36 L44 22 L56 18 L52 24 L44 28 L56 34 L44 36 L28 30 L20 44 L24 46 L8 36 Z" fill="none"/>
          <path d="M12 46c6-6 18-8 28-6" fill="none" strokeDasharray="3 4" />
        </g>
        <circle cx="50" cy="16" r="3" className="icon-accent" />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Beach Resort",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // beach umbrella over a small shore/wave
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <g className="icon-strokes">
          <path d="M32 12c10 0 18 6 18 6s-6 4-18 4-18-4-18-4 8-6 18-6z" fill="none" />
          <path d="M32 20v18" fill="none" />
        </g>
        <g className="icon-accent-fill">
          <path d="M12 48c6-4 18-6 28-2" fill="none" stroke="#8bd6cf" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 52c6-3 14-3 24 0" fill="none" stroke="#8bd6cf" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    ),
  },
  {
    id: 5,
    title: "Mountain Climbing",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // layered mountains with a flag accent
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <g className="icon-strokes" fill="none">
          <path d="M8 44 L24 18 L36 34 L48 20 L56 44 Z" />
          <path d="M22 34 L28 24 L32 30" />
        </g>
        <path d="M40 18 L46 22 L44 26" className="icon-accent" /> {/* tiny flag accent */}
      </svg>
    ),
  },
  {
    id: 6,
    title: "Hot Air Balloon",
    desc:
      "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
    icon: (
      // balloon with basket and highlight
      <svg viewBox="0 0 64 64" className="svc-icon" aria-hidden="true">
        <ellipse cx="32" cy="22" rx="12" ry="14" className="icon-ring" />
        <g className="icon-strokes">
          <path d="M24 38c2.2 4 7 6 8 6s5.8-2 8-6" fill="none" />
          <rect x="28" y="42" width="8" height="6" rx="1" />
        </g>
        <ellipse cx="38" cy="18" rx="4" ry="3" className="icon-accent" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section" aria-labelledby="services-heading">
      <div className="container">
        <header className="services-header">
          <h2 id="services-heading" className="services-title">
            Experience Once In Your Life Time
          </h2>
          <p className="services-subtitle">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.
          </p>
        </header>

        <div className="services-grid" role="list">
          {services.map((s) => (
            <article key={s.id} className="service-card" role="listitem">
              <div className="service-icon-wrap">{s.icon}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}