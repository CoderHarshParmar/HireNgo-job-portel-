import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getFAQs } from "../services/apiService";
import {
  IconArrowRight,
  IconPlus,
  IconRefresh,
  IconSearch,
} from "../components/Icons";
import "../style/FAQ.css";

function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getFAQs({ search, category });
        setFaqs(data.faqs || []);
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setCategories(["All", ...data.categories]);
        }
      } catch (err) {
        console.error("Error fetching FAQs:", err);
        setError(
          "Unable to load FAQs. Please make sure the backend server is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, [search, category]);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="hn-page">
      <Navbar />

      <main>
        <section className="hn-hero">
          <div className="hn-hero-grid" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--teal" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--coral" aria-hidden="true" />

          <div className="hn-hero-inner">
            <div className="hn-eyebrow">
              <span className="hn-eyebrow-dot" />
              <span>Help Center</span>
            </div>

            <h1>
              Frequently Asked{" "}
              <span className="hn-gradient-text">Questions</span>
            </h1>

            <p className="hn-hero-sub">
              Quick answers to common questions about jobs, internships,
              fellowships, and NGOs on HireNgo.
            </p>
          </div>
        </section>

        <section className="faq-container">
          <div className="faq-heading">
            <h2>How can we help you?</h2>
            <p>Search for a question or browse by category below.</p>
          </div>

          <div className="faq-search">
            <IconSearch size={19} />
            <input
              type="text"
              placeholder="Search your questions..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveIndex(null);
              }}
            />
          </div>

          <div className="faq-categories">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`hn-ripple-dark hn-press ${
                  category === item ? "active" : ""
                }`}
                onClick={() => {
                  setCategory(item);
                  setActiveIndex(null);
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {loading ? (
              [1, 2, 3].map((n) => (
                <div className="job-skeleton" key={n} aria-hidden="true">
                  <div className="skel-line w-70" />
                  <div className="skel-line w-55" />
                </div>
              ))
            ) : error ? (
              <div className="empty-state">
                <div className="empty-state-icon empty-state-icon--error">
                  <IconRefresh size={24} />
                </div>
                <h3>Unable to Load FAQs</h3>
                <p>{error}</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </button>
              </div>
            ) : faqs.length > 0 ? (
              faqs.map((faq, index) => {
                const isOpen = activeIndex === index;
                return (
                  <div
                    className={`faq-item ${isOpen ? "is-open" : ""}`}
                    key={faq._id}
                  >
                    <button
                      type="button"
                      className="faq-question hn-ripple-dark"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-q-left">
                        <span className="faq-cat-pill">{faq.category}</span>
                        <span>{faq.question}</span>
                      </span>
                      <span className="faq-arrow">
                        <IconPlus size={18} />
                      </span>
                    </button>

                    <div className="faq-answer-wrap">
                      <div className="faq-answer-inner">
                        <div className="faq-answer">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <IconSearch size={24} />
                </div>
                <h3>No Questions Found</h3>
                <p>Try another keyword or switch to All categories.</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Show All FAQs
                </button>
              </div>
            )}
          </div>

          <div className="faq-contact">
            <h2>Still have questions?</h2>
            <p>Our team is always happy to help you out.</p>
            <Link to="/contact" className="faq-contact-btn hn-press">
              <span>Contact Us</span>
              <IconArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default FAQ;
