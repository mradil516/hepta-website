import React, { useEffect } from "react";
import "./News.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube
} from "react-icons/fa";
import { FiSend } from "react-icons/fi";

const blogPosts = [
  {
    date: "February 26, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_1.jpg"
  },
  {
    date: "February 26, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_2.jpg"
  },
  {
    date: "February 26, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_1.jpg"
  },
  {
    date: "February 26, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_2.jpg"
  },
  {
    date: "February 26, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_1.jpg"
  },
  {
    date: "February 26, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_2.jpg"
  }
];

const popularPosts = [
  {
    date: "February 27, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_1.jpg"
  },
  {
    date: "February 27, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_2.jpg"
  },
  {
    date: "February 27, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_1.jpg"
  },
  {
    date: "February 27, 2018",
    title: "Free Template by Colorlib",
    img: "https://preview.colorlib.com/theme/hepta/images/img_2.jpg"
  }
];

export default function News() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="news-page">
      {/* Hero Section */}
      <section
        className="hero reveal"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1500&q=80')`
        }}
      >
        <div className="hero-overlay">
          <h1>Blog</h1>
          <p>
            A free template by{" "}
            <a
              href="https://colorlib.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Colorlib
            </a>
            . Download and share!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="news-container">
        <div className="news-grid">
          {blogPosts.map((post, index) => (
            <div key={index} className="news-card reveal">
              <img src={post.img} alt={post.title} />
              <div className="news-info">
                <span>{post.date}</span>
                <h3>{post.title}</h3>
              </div>
            </div>
          ))}

          {/* Pagination */}
          <div className="pagination reveal">
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="sidebar reveal">
          {/* Search */}
          <div className="search-box">
            <input type="text" placeholder="Search..." />
          </div>

          {/* Popular Posts */}
          <div className="popular-posts">
            <h4>Popular Post</h4>
            {popularPosts.map((post, idx) => (
              <div key={idx} className="popular-item reveal">
                <img src={post.img} alt={post.title} />
                <div>
                  <span>{post.date}</span>
                  <p>{post.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Categories */}
          <div className="categories reveal">
            <h4>Categories</h4>
            <ul>
              <li>Events (12)</li>
              <li>Resto Bar (4)</li>
              <li>Celebration (23)</li>
              <li>Promos (8)</li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Footer Section */}
      <footer className="footer reveal">
        <div className="footer-container">
          {/* Quick Link */}
          <div className="footer-column">
            <h3>Quick Link</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Terms &amp; Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Help</a></li>
              <li><a href="#">Rooms</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-column">
            <h3>Support</h3>
            <ul>
              <li><a href="#">Our Location</a></li>
              <li><a href="#">The Hosts</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Restaurant</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-column">
            <h3>Contact Info</h3>
            <p><em>Address:</em><br />98 West 21th Street, Suite 721<br />New York NY 10016</p>
            <p><em>Phone:</em><br />(+1) 435 3533</p>
            <p><em>Email:</em><br />info@yourdomain.com</p>
          </div>

          {/* Subscribe */}
          <div className="footer-column">
            <h3>Subscribe</h3>
            <p>Sign up for our newsletter</p>
            <div className="subscribe-box">
              <input type="email" placeholder="Your email..." />
              <button><FiSend /></button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr />

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            Copyright © 2025 All rights reserved | This template is made with{" "}
            <span className="heart">❤</span> by{" "}
            <a href="https://colorlib.com">Colorlib</a>
          </p>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
