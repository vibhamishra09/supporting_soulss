import { useState } from "react";
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "aos/dist/aos.css";  
import AOS from "aos";
import "./Login.css";



const API_BASE = "https://supportingsouls.vercel.app";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email, password);
    axios.post("http://localhost:3001/login", {email, password})
    .then((res) => {
      console.log(res)
      if(res.data === "Success") {
        navigate("/home");
      } else {
        alert("Invalid email or password");
      }
    })
    .catch((err) => {
      console.log(err);
    });
  }
  useEffect(() => {
    // Initialize AOS (scroll animations)
    AOS.init({ duration: 1000, once: true });

    // Toggle Sidebar
    const toggleSidebar = () => {
      const sidebar = document.getElementById("sidebar");
      const overlay = document.getElementById("overlay");
      sidebar?.classList.toggle("active");
      overlay?.classList.toggle("active");
    };

    // Scroll Carousel
    window.scrollCarousel = (direction) => {
      const container = document.getElementById("testimonial-carousel");
      if (container) container.scrollLeft += direction * 320;
    };

    // Login toggle (mobile)
    const loginToggleBtn = document.getElementById("login-toggle-btn");
    const loginCard = document.getElementById("login-card");

    const setLoginCardVisibility = () => {
      if (window.innerWidth > 768) {
        if (loginCard) loginCard.style.display = "block";
        if (loginToggleBtn) loginToggleBtn.style.display = "none";
      } else {
        if (loginToggleBtn) loginToggleBtn.style.display = "inline-block";
        if (loginCard && !loginCard.classList.contains("show"))
          loginCard.style.display = "none";
      }
    };

    loginToggleBtn?.addEventListener("click", () => {
      const isShown = loginCard?.classList.toggle("show");
      if (loginCard) loginCard.style.display = isShown ? "block" : "none";
    });

    window.addEventListener("resize", setLoginCardVisibility);
    setLoginCardVisibility();

    // Google Sign-In Setup
    const initializeGoogle = () => {
      if (!window.google) return;
      window.google.accounts.id.initialize({
        client_id:
          "808637540011-1gh0m1obln49eu7b93hl4d3ftss6sqdh.apps.googleusercontent.com",
        callback: async (response) => {
          try {
            const id_token = response.credential;
            const res = await fetch(`${API_BASE}/auth/google`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id_token }),
            });

            const text = await res.text();
            let data;
            try {
              data = JSON.parse(text);
            } catch {
              data = { error: text };
            }

            if (!res.ok) throw new Error(data.error || "Login failed");
            localStorage.setItem("token", data.token);
            if (loginCard) loginCard.style.display = "none";
            alert("Signed in successfully");
          } catch (err) {
            console.error("Google auth error:", err);
            alert("Google login failed");
          }
        },
        ux_mode: "popup",
        auto_select: false,
      });

      const btn = document.getElementById("google-signin-button");
      if (btn) {
        window.google.accounts.id.renderButton(btn, {
          type: "standard",
          theme: "outline",
          size: "large",
          width: 320,
          text: "signin_with",
          shape: "pill",
        });
      }
    };

    window.addEventListener("load", initializeGoogle);
  }, []);






  
  return(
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
            <button className="btn" id="login-toggle-btn">LOGIN</button>
          </div>
        </div>

        <div className="login-card" id="login-card" data-aos="fade-left">
        <form onSubmit={handleSubmit}>
          <h2>Welcome!</h2>
          <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
          <input type="email" className="form-control"placeholder="email"id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e) => setEmail(e.target.value)}  />
          <label htmlFor="exampleInputPassword1" className="form-label">Password</label>

          <input type="password" placeholder="Password" className="form-control" id="exampleInputPassword1" onChange={(e) => setPassword(e.target.value)}/>
          <button type="submit" className="login-btn">LOGIN</button>
          <div id="google-signin-button" className="alt-login"></div>
          </form>
          <p className="signup">
            Don’t have an Account? <Link to="/signup"><button type="signup" className="btn btn-primary" >Sign Up</button></Link>
          </p>
         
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
  )
}
export default Login;

