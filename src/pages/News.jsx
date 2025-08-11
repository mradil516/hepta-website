// News.jsx (unchanged)
import React from "react";
import "./News.css";

const posts = new Array(6).fill(0).map((_, i) => ({
  id: i,
  date: "FEBRUARY 26, 2018",
  title: "Free Template by Colorlib",
  img: `https://picsum.photos/seed/post${i}/600/400`,
}));

const popular = posts.slice(0, 4);

export default function News() {
  return (
    <div className="news-page">
      {/* HERO / HEADER */}
      <header className="news-hero">
        <div className="news-hero-overlay">
          <div className="news-hero-inner">
            <div className="logo">Hepta</div>
            <h1 className="hero-title">Blog</h1>
            <p className="hero-sub">
              A free template by{" "}
              <a
                href="https://colorlib.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "inherit", textDecoration: "underline", cursor: "pointer" }}
              >
                Colorlib
              </a>
              . Download and share!
            </p>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="news-container">
        <div className="content-left">
          <div className="posts-grid">
            {posts.map((p) => (
              <article key={p.id} className="post-card">
                <div
                  className="post-thumb"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
                <div className="post-body">
                  <div className="post-date">{p.date}</div>
                  <h3 className="post-title">{p.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="content-right">
          <div className="search-box">
            <input className="search-input" placeholder="Search..." />
          </div>

          <div className="sidebar-widget">
            <h4 className="widget-title">Popular Post</h4>
            <ul className="popular-list">
              {popular.map((p) => (
                <li key={p.id} className="popular-item">
                  <img src={p.img} alt="" />
                  <div className="popular-meta">
                    <div className="popular-date">{p.date}</div>
                    <div className="popular-title">{p.title}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-widget categories-widget">
            <h4 className="widget-title">Categories</h4>
            <ul className="categories-list">
              <li>Events <span>(12)</span></li>
              <li>Resto bar <span>(4)</span></li>
              <li>Celebration <span>(23)</span></li>
              <li>Promos <span>(8)</span></li>
            </ul>
          </div>
        </aside>
      </main>

      {/* FOOTER */}
      <footer className="news-footer">
        <div className="footer-inner">
          <div className="footer-col">
            <h5>Quick Link</h5>
            <ul>
              <li>About Us</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
              <li>Help</li>
              <li>Rooms</li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Support</h5>
            <ul>
              <li>Our Location</li>
              <li>The Hosts</li>
              <li>About</li>
              <li>Contact</li>
              <li>Restaurant</li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Contact Info</h5>
            <p className="contact-line">
              Address: 98 West 21th Street, Suite 721 New York NY 10016
            </p>
            <p className="contact-line">Phone: (+1) 435 3533</p>
            <p className="contact-line">Email: info@yourdomain.com</p>
          </div>

          <div className="footer-col subscribe-col">
            <h5>Subscribe</h5>
            <p>Sign up for our newsletter</p>
            <div className="subscribe-row">
              <input className="subscribe-input" placeholder="Your email..." />
              <button className="subscribe-btn">→</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Copyright © 2025 All rights reserved | This template is made with
            ❤️ by Colorlib
          </p>
          <div className="social-icons">f &nbsp; t &nbsp; ɪ</div>
        </div>
      </footer>
    </div>
  );
}
