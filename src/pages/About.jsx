import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  IconArrowRight,
  IconGlobe,
  IconHeart,
  IconLeaf,
  IconSparkles,
  IconTarget,
  IconUsers,
} from "../components/Icons";
import "../style/About.css";

const About = () => {
  return (
    <div className="hn-page">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="about-hero">
          <div className="hn-hero-grid" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--teal" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--coral" aria-hidden="true" />

          <div className="hn-container about-hero-inner">
            <div className="about-hero-content">
              <div className="hn-eyebrow">
                <span className="hn-eyebrow-dot" />
                <span>About HireNgo</span>
              </div>

              <h1>
                Connecting Talent With{" "}
                <span className="hn-gradient-text">Purpose.</span>
              </h1>

              <p className="about-hero-desc">
                We believe everyone deserves an opportunity to make a difference.
                HireNgo connects passionate people with meaningful careers in the
                NGO and social impact sector.
              </p>

              <div className="about-hero-actions">
                <Link to="/" className="about-hero-btn hn-press">
                  <span>Explore Opportunities</span>
                  <IconArrowRight size={16} />
                </Link>
                <Link to="/ngos" className="about-hero-secondary hn-ripple hn-press">
                  <span>Browse NGOs</span>
                </Link>
              </div>
            </div>

            <div className="about-hero-visual">
              <div className="about-visual-card">
                <div className="about-visual-icon">
                  <IconUsers size={34} />
                </div>
                <h3>Work With Purpose</h3>
                <p>Build a career that uplifts communities and creates real change.</p>
                <div className="about-visual-pills">
                  <span>Jobs</span>
                  <span>Internships</span>
                  <span>Fellowships</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="hn-container about-intro">
          <div>
            <span className="about-section-tag">Who We Are</span>
            <h2>
              Careers That Create <span>Change.</span>
            </h2>
          </div>

          <div className="about-intro-text">
            <p>
              HireNgo is a job discovery platform designed to connect job seekers
              with opportunities in non-profit organizations, NGOs, and social
              impact initiatives.
            </p>
            <p>
              Our goal is to make it easier for talented individuals to discover
              work that aligns with their skills, interests, and desire to
              contribute to society.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="hn-container about-purpose">
          <div className="purpose-card">
            <div className="purpose-icon">
              <IconTarget size={26} />
            </div>
            <h2>Our Mission</h2>
            <p>
              To make meaningful career opportunities more accessible by connecting
              passionate individuals with organizations working to create positive
              social change.
            </p>
          </div>

          <div className="purpose-card vision-card">
            <div className="purpose-icon">
              <IconGlobe size={26} />
            </div>
            <h2>Our Vision</h2>
            <p>
              To build a world where people can use their talents and professional
              skills to create a better future for communities and society.
            </p>
          </div>
        </section>

        {/* Core Values */}
        <section className="about-values">
          <div className="hn-container">
            <div className="values-heading">
              <span className="about-section-tag">What Drives Us</span>
              <h2>Our Core Values</h2>
              <p>The principles that guide our platform and our purpose.</p>
            </div>

            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon-box">
                  <IconHeart size={24} />
                </div>
                <h3>Social Impact</h3>
                <p>
                  Supporting work that creates meaningful change in communities.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon-box">
                  <IconUsers size={24} />
                </div>
                <h3>Connection</h3>
                <p>
                  Bringing talented people and purpose-driven organizations together.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon-box">
                  <IconLeaf size={24} />
                </div>
                <h3>Growth</h3>
                <p>
                  Encouraging learning, development, and meaningful career journeys.
                </p>
              </div>

              <div className="value-card">
                <div className="value-icon-box">
                  <IconSparkles size={24} />
                </div>
                <h3>Accessibility</h3>
                <p>
                  Making it easier for everyone to discover opportunities to contribute.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="hn-container about-cta-wrap">
          <div className="about-cta">
            <div className="hn-eyebrow">
              <span className="hn-eyebrow-dot" />
              <span>Your Next Opportunity Starts Here</span>
            </div>
            <h2>
              Make Your Career <span>Matter.</span>
            </h2>
            <p className="about-cta-sub">
              Discover opportunities where your skills can make a real difference.
            </p>
            <Link to="/" className="about-cta-btn hn-press">
              <span>Find Your Opportunity</span>
              <IconArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
