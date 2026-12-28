import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getNGOs, SDG_OPTIONS } from "../services/apiService";
import {
  IconArrowRight,
  IconGlobe,
  IconMapPin,
  IconRefresh,
  IconSearch,
} from "../components/Icons";
import "../style/NGODirectory.css";

function NGODirectory() {
  const [ngos, setNgos] = useState([]);
  const [locations, setLocations] = useState(["All Locations"]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [category, setCategory] = useState("All");
  const [sdg, setSdg] = useState("All SDGs");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNGOs = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getNGOs({
          search,
          location,
          category,
          sdg,
        });
        setNgos(data.ngos || []);
        if (Array.isArray(data.locations)) {
          setLocations(["All Locations", ...data.locations]);
        }
      } catch (err) {
        console.error("Error fetching NGOs:", err);
        setError(
          "Unable to load NGOs. Please make sure the backend server is running."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNGOs();
  }, [search, location, category, sdg]);

  const resetFilters = () => {
    setSearch("");
    setLocation("All Locations");
    setCategory("All");
    setSdg("All SDGs");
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
              <span>Make a Difference</span>
            </div>

            <h1>
              Discover NGOs &amp;{" "}
              <span className="hn-gradient-text">Create Impact</span>
            </h1>

            <p className="hn-hero-sub">
              Explore purpose-driven organizations across Gujarat aligned with
              the United Nations Sustainable Development Goals.
            </p>
          </div>
        </section>

        <section className="ngo-content">
          <div className="ngo-heading-row">
            <div>
              <h2>Explore NGOs</h2>
              <p>Find organizations that match your interests and values.</p>
            </div>
            <span className="result-count">
              {loading ? "..." : `${ngos.length} Organizations`}
            </span>
          </div>

          <div className="ngo-filters">
            <div className="ngo-search-field">
              <IconSearch size={18} />
              <input
                type="text"
                placeholder="Search NGO name or mission..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Community Development">Community Development</option>
              <option value="Environment">Environment</option>
              <option value="Education">Education</option>
              <option value="Women Empowerment">Women Empowerment</option>
              <option value="Water & Sanitation">Water &amp; Sanitation</option>
              <option value="Food & Nutrition">Food &amp; Nutrition</option>
            </select>

            <select
              aria-label="Filter by location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              {locations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by SDG"
              value={sdg}
              onChange={(e) => setSdg(e.target.value)}
            >
              <option value="All SDGs">All SDGs</option>
              {SDG_OPTIONS.map((item, index) => (
                <option key={index} value={index + 1}>
                  SDG {index + 1} - {item}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="ngo-reset-btn hn-ripple-dark hn-press"
              onClick={resetFilters}
            >
              <IconRefresh size={15} />
              <span>Reset</span>
            </button>
          </div>

          <div className="ngo-grid">
            {loading ? (
              [1, 2, 3].map((n) => (
                <div className="job-skeleton" key={n} aria-hidden="true">
                  <div className="skel-line w-40" />
                  <div className="skel-line w-70" />
                  <div className="skel-line w-100" />
                  <div className="skel-line w-55" />
                </div>
              ))
            ) : error ? (
              <div className="empty-state ngo-empty">
                <div className="empty-state-icon empty-state-icon--error">
                  <IconRefresh size={24} />
                </div>
                <h3>Unable to Load NGOs</h3>
                <p>{error}</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </button>
              </div>
            ) : ngos.length > 0 ? (
              ngos.map((ngo, idx) => (
                <article
                  className="ngo-card"
                  key={ngo._id}
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className="ngo-icon">
                    <IconGlobe size={24} />
                  </div>
                  <h3>{ngo.name}</h3>
                  <p className="ngo-location">
                    <IconMapPin size={14} />
                    <span>{ngo.location}</span>
                  </p>
                  <p className="ngo-desc">{ngo.description}</p>

                  <div className="ngo-sdgs">
                    {(ngo.sdgs || []).map((number) => (
                      <span key={number}>SDG {number}</span>
                    ))}
                  </div>

                  <Link
                    to={`/ngos/${ngo._id}`}
                    className="ngo-profile-btn hn-press"
                  >
                    <span>View Profile</span>
                    <IconArrowRight size={15} />
                  </Link>
                </article>
              ))
            ) : (
              <div className="empty-state ngo-empty">
                <div className="empty-state-icon">
                  <IconSearch size={24} />
                </div>
                <h3>No NGOs Found</h3>
                <p>Try a different search keyword, city, or SDG goal.</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={resetFilters}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default NGODirectory;
