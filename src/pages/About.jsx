
import React from "react";
import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* Navbar */}
      <nav className="about-navbar">
        <Link to="/" className="about-brand">
          Hire<span>Ngo</span>
        </Link>

        <div className="about-nav-links">
          <Link to="/">Home</Link>
          <Link to="/">Find Jobs</Link>
          <Link to="/about" className="active">About</Link>
        </div>

        <Link to="/" className="about-nav-btn">
          Explore Jobs
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-tag">ABOUT HIRENGO</p>

          <h1>
            Connecting Talent With
            <span> Purpose.</span>
          </h1>

          <p>
            We believe everyone deserves an opportunity to make
            a difference. HireNgo connects passionate people with
            meaningful opportunities in the NGO and social impact sector.
          </p>

          <Link to="/" className="about-hero-btn">
            Explore Opportunities →
          </Link>
        </div>

        <div className="about-hero-visual">
          <div className="about-visual-card">
            <div className="about-visual-icon">🤝</div>
            <h3>Work With Purpose</h3>
            <p>Make your career meaningful.</p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="about-intro">
        <div className="about-intro-heading">
          <p className="about-section-tag">WHO WE ARE</p>
          <h2>
            Careers That Create
            <span> Change.</span>
          </h2>
        </div>

        <div className="about-intro-text">
          <p>
            HireNgo is a job discovery platform designed to connect
            job seekers with opportunities in non-profit organizations,
            NGOs and social impact initiatives.
          </p>

          <p>
            Our goal is to make it easier for talented individuals
            to discover work that aligns with their skills, interests
            and desire to contribute to society.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-purpose">
        <div className="purpose-card mission-card">
          <div className="purpose-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To make meaningful career opportunities more accessible
            by connecting passionate individuals with organizations
            working to create positive social change.
          </p>
        </div>

        <div className="purpose-card vision-card">
          <div className="purpose-icon">🌍</div>
          <h2>Our Vision</h2>
          <p>
            To build a world where people can use their talents
            and professional skills to create a better future
            for communities and society.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="values-heading">
          <p className="about-section-tag">WHAT DRIVES US</p>
          <h2>Our Core Values</h2>
          <p>
            The principles that guide our platform and our purpose.
          </p>
        </div>

        <div className="values-grid">
          <div className="value-card">
            <span>❤️</span>
            <h3>Social Impact</h3>
            <p>
              Supporting work that creates meaningful change
              in communities.
            </p>
          </div>

          <div className="value-card">
            <span>🤝</span>
            <h3>Connection</h3>
            <p>
              Bringing talented people and purpose-driven
              organizations together.
            </p>
          </div>

          <div className="value-card">
            <span>🌱</span>
            <h3>Growth</h3>
            <p>
              Encouraging learning, development and meaningful
              career opportunities.
            </p>
          </div>

          <div className="value-card">
            <span>✨</span>
            <h3>Accessibility</h3>
            <p>
              Making it easier for everyone to discover
              opportunities to contribute.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <p>YOUR NEXT OPPORTUNITY STARTS HERE</p>
        <h2>
          Make Your Career
          <span> Matter.</span>
        </h2>
        <p>
          Discover opportunities where your skills can make
          a real difference.
        </p>

        <Link to="/" className="about-cta-btn">
          Find Your Opportunity →
        </Link>
      </section>

      {/* Footer */}
      <footer className="about-footer">
        <Link to="/" className="about-brand footer-brand">
          Hire<span>Ngo</span>
        </Link>

        <p>Connecting talent with purpose.</p>
        <p className="copyright">
          © {new Date().getFullYear()} HireNgo. All rights reserved.
        </p>
      </footer>

    </div>
  );
};

export default About;
