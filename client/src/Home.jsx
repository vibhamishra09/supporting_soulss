import { useState } from "react";
import { useEffect } from "react";
import React from "react";
import { Link } from "react-router-dom";
import "aos/dist/aos.css";
import AOS from "aos";
import "./Login.css";

function Home() {
  useEffect(() => {
    // Initialize AOS animation on scroll
    AOS.init({ duration: 1000, once: true });

    // Sidebar toggle behavior
    const toggleSidebar = () => {
      const sidebar = document.getElementById("sidebar");
      const overlay = document.getElementById("overlay");
      sidebar?.classList.toggle("active");
      overlay?.classList.toggle("active");
    };

    window.scrollCarousel = (direction) => {
      const container = document.getElementById("testimonial-carousel");
      if (container) container.scrollLeft += direction * 320;
    };

    window.toggleSidebar = toggleSidebar;
  }, []);

  return (
    <div>
      <div className="overlay" id="overlay"></div>

      {/* Header */}
      <header>
        <div className="logo">
          <a href="#">
            <img src="logo.png" alt="Logo" />
          </a>
        </div>

        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#book">Book</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="nav-logo">
          <a href="https://wu-nu.in/">
            <img
              src="WhatsApp Image 2025-07-22 at 14.16.23_1d727757.jpg"
              alt="WUNU Logo"
            />
          </a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => {
            document.getElementById("sidebar")?.classList.toggle("active");
            document.getElementById("overlay")?.classList.toggle("active");
          }}
        >
          ☰
        </button>
      </header>

      {/* Sidebar */}
      <div className="sidebar" id="sidebar">
        <button
          className="close-btn"
          onClick={() => {
            document.getElementById("sidebar")?.classList.remove("active");
            document.getElementById("overlay")?.classList.remove("active");
          }}
        >
          ✖
        </button>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#book">Book</a></li>
          <li><a href="#reviews">Reviews</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-left" data-aos="fade-right">
          <h1>SMALL STEPS<br />EVERYDAY</h1>
          <p>“Every chart tells a story. Every soul has a script.”</p>
          <div className="hero-buttons">
            <a href="#book"><button className="btn">GET STARTED</button></a>
           
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-image" data-aos="zoom-in">
          <img src="photo logo.jpg" alt="About Us" />
        </div>
        <div className="about-text" data-aos="fade-up">
          <h1>ABOUT US</h1>
          <h3>SUPPORTING SOULS</h3>
          <p>
            Founded by Sarbojit Mishra, a seasoned corporate leader with 26
            years of CXO-level experience, Supporting Souls bridges the gap
            between ancient wisdom and modern realities. We help you align your
            life's purpose, unlock hidden potential, and thrive in personal and
            professional realms.
          </p>
          <button>KNOW MORE</button>
        </div>
      </section>

      {/* Session Section */}
      <section className="session-section" id="book">
        <div className="session-text" data-aos="fade-right">
          <h2>Ready to Begin?</h2>
          <p>
            Begin your journey with personalized insights and sessions tailored
            to your life goals. Our sessions combine astrology and life
            coaching, guiding you toward clarity and transformation.
          </p>
        </div>

        <div className="session-box" data-aos="fade-left">
          <h2>BOOK A SESSION</h2>
          <input type="email" placeholder="ENTER EMAIL ID" />
          <button onClick={() => (window.location.href = "get tickets.html")}>
            GET TICKETS
          </button>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="carousel" id="reviews">
        <h2 data-aos="fade-down">WHAT PEOPLE SAY</h2>
        <div
          className="carousel-container"
          id="testimonial-carousel"
          data-aos="fade-up"
        >
          <div className="testimonial-card">
            "Sarbojit's blend of logic and mysticism..."
            <br /><br /><strong>Priya R, Bangalore</strong><br />04 June 2023
          </div>
          <div className="testimonial-card">
            "His predictions were spot on..."
            <br /><br /><strong>Ramesh T, Mumbai</strong><br />03 June 2023
          </div>
          <div className="testimonial-card">
            "Combining ancient wisdom with modern tech..."
            <br /><br /><strong>Shubhranshu A, Bhubaneswar</strong><br />01 June 2023
          </div>
          <div className="testimonial-card">
            "Truly enlightening experience..."
            <br /><br /><strong>Anita D, Delhi</strong><br />31 May 2023
          </div>
        </div>
        <div className="carousel-controls" data-aos="fade-up">
          <button onClick={() => window.scrollCarousel(-1)}>←</button>
          <button onClick={() => window.scrollCarousel(1)}>→</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <p>© SUPPORTING SOULS LLP. ALL RIGHTS RESERVED.</p>
        <p>PAN: XXXXXXX | LLPIN: XXXXX | GST: XXXXXXX</p>
        <p>
          <a href="#">PRIVACY POLICY</a> | <a href="#">TERMS OF USE</a>
        </p>
      </footer>
    </div>
  );
}


export default Home;
