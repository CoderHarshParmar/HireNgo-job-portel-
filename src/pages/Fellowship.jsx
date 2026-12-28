import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getFellowships, SDG_OPTIONS } from "../services/apiService";
import {
  IconArrowRight,
  IconClock,
  IconClose,
  IconMapPin,
  IconRefresh,
  IconSearch,
  IconSparkles,
} from "../components/Icons";
import "../style/Fellowship.css";

const categoryOptions = [
  "All",
  "Leadership",
  "Education",
  "Environment",
  "Rural Development",
  "Women Empowerment",
  "Public Policy",
];

function Fellowship() {
  const [fellowships, setFellowships] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sdg, setSdg] = useState("All SDGs");
  const [selectedFellowship, setSelectedFellowship] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFellowships = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getFellowships({
          search,
          category,
          sdg: sdg === "All SDGs" ? "" : sdg,
        });
        setFellowships(data.fellowships || []);
      } catch (err) {
        console.error("Error fetching fellowships:", err);
        setError(
          "Unable to load fellowships. Please make sure the backend server is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFellowships();
  }, [search, category, sdg]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSdg("All SDGs");
  };

  return (
    <div className="hn-page">
      <Navbar />

      <main>
        <section className="hn-hero">
          <div className="hn-hero-grid" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--coral" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--teal" aria-hidden="true" />

          <div className="hn-hero-inner">
            <div className="hn-eyebrow">
              <span className="hn-eyebrow-dot" />
              <span>Learn · Lead · Make an Impact</span>
            </div>

            <h1>
              Discover Your{" "}
              <span className="hn-gradient-text">Fellowship</span> Journey
            </h1>

            <p className="hn-hero-sub">
              Explore meaningful fellowship programs and develop the skills to
              become a leader and drive positive change in society.
            </p>

            <div className="fellowship-search">
              <span className="fellowship-search-icon">
                <IconSearch size={20} />
              </span>
              <input
                type="text"
                placeholder="Search fellowship, organization or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </section>

        <div className="fellowship-container">
          <div className="fellowship-heading">
            <div>
              <h2>Explore Fellowships</h2>
              <p>Find structured programs that match your passion and SDGs.</p>
            </div>
            <span className="fellowship-count">
              {loading ? "..." : `${fellowships.length} Opportunities`}
            </span>
          </div>

          <div className="fellowship-controls">
            <div
              className="fellowship-chips"
              role="tablist"
              aria-label="Fellowship categories"
              style={{ marginBottom: 0 }}
            >
              {categoryOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`fellowship-chip hn-ripple-dark hn-press ${
                    category === item ? "is-active" : ""
                  }`}
                  onClick={() => setCategory(item)}
                >
                  {item === "All" ? "All Categories" : item}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter fellowships by SDG"
              className="fellowship-sdg-select"
              value={sdg}
              onChange={(e) => setSdg(e.target.value)}
            >
              <option value="All SDGs">All SDGs</option>
              {SDG_OPTIONS.map((label, idx) => (
                <option key={idx} value={idx + 1}>
                  SDG {idx + 1} - {label}
                </option>
              ))}
            </select>
          </div>

          <section className="fellowship-grid">
            {loading ? (
              [1, 2, 3, 4].map((n) => (
                <div className="job-skeleton" key={n} aria-hidden="true">
                  <div className="skel-line w-40" />
                  <div className="skel-line w-70" />
                  <div className="skel-line w-100" />
                  <div className="skel-line w-55" />
                </div>
              ))
            ) : error ? (
              <div className="empty-state fellowship-empty">
                <div className="empty-state-icon empty-state-icon--error">
                  <IconRefresh size={24} />
                </div>
                <h3>Unable to Load Fellowships</h3>
                <p>{error}</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </button>
              </div>
            ) : fellowships.length > 0 ? (
              fellowships.map((item, idx) => (
                <article
                  className="fellowship-card"
                  key={item._id}
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className="fellowship-card-top">
                    <div className="fellowship-icon">
                      {item.organization?.charAt(0)}
                    </div>
                    <span className="fellowship-category">{item.category}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p className="fellowship-organization">{item.organization}</p>
                  <p className="fellowship-description">{item.description}</p>

                  {item.sdgs?.length > 0 && (
                    <div className="ngo-sdgs" style={{ margin: "12px 0 0" }}>
                      {item.sdgs.map((num) => (
                        <span key={num}>SDG {num}</span>
                      ))}
                    </div>
                  )}

                  <div className="fellowship-details">
                    <span className="meta-chip">
                      <IconMapPin size={14} />
                      {item.location}
                    </span>
                    <span className="meta-chip">
                      <IconClock size={14} />
                      {item.duration}
                    </span>
                  </div>

                  <div className="fellowship-eligibility">
                    <strong>Eligibility</strong>
                    <p>{item.eligibility}</p>
                  </div>

                  <div className="fellowship-card-bottom">
                    <div>
                      <strong>{item.stipend}</strong>
                      <small>Financial Support</small>
                    </div>

                    <button
                      type="button"
                      className="fellowship-apply-btn hn-press"
                      onClick={() => setSelectedFellowship(item)}
                    >
                      <span>Apply Now</span>
                      <IconArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state fellowship-empty">
                <div className="empty-state-icon">
                  <IconSearch size={24} />
                </div>
                <h3>No Fellowships Found</h3>
                <p>Try another search term, category, or SDG goal.</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {selectedFellowship && (
        <div
          className="hn-modal-backdrop"
          onClick={() => setSelectedFellowship(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="hn-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="hn-modal-close hn-ripple-dark"
              onClick={() => setSelectedFellowship(null)}
              aria-label="Close modal"
            >
              <IconClose size={18} />
            </button>
            <div className="hn-modal-badge">
              <IconSparkles size={14} />
              <span>{selectedFellowship.category}</span>
            </div>
            <h3>{selectedFellowship.title}</h3>
            <p>
              Application details for{" "}
              <strong>{selectedFellowship.organization}</strong> (
              {selectedFellowship.duration} · {selectedFellowship.stipend}) are
              opening soon. Contact our team to get notified first!
            </p>
            <div className="hn-modal-actions">
              <Link
                to="/contact"
                className="hn-btn hn-btn-coral hn-press"
                onClick={() => setSelectedFellowship(null)}
              >
                Get Notified
                <IconArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="hn-btn hn-btn-ghost hn-ripple-dark hn-press"
                onClick={() => setSelectedFellowship(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Fellowship;
