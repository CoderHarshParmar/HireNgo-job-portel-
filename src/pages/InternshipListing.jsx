import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getInternships, SDG_OPTIONS } from "../services/apiService";
import {
  IconClock,
  IconFilter,
  IconMapPin,
  IconRefresh,
  IconSearch,
} from "../components/Icons";
import "../style/InternshipListing.css";

function InternshipListing() {
  const [internships, setInternships] = useState([]);
  const [search, setSearch] = useState("");
  const [creditFilter, setCreditFilter] = useState("all");
  const [stipendFilter, setStipendFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const [sdgFilter, setSdgFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getInternships({
          search,
          credits: creditFilter,
          stipend: stipendFilter,
          duration: durationFilter,
          sdg: sdgFilter === "all" ? "" : sdgFilter,
        });
        setInternships(data.internships || []);
      } catch (err) {
        console.error("Error fetching internships:", err);
        setError("Unable to load internships. Please make sure the backend server is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, [search, creditFilter, stipendFilter, durationFilter, sdgFilter]);

  const clearFilters = () => {
    setSearch("");
    setCreditFilter("all");
    setStipendFilter("all");
    setDurationFilter("all");
    setSdgFilter("all");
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
              <span>Build your future with purpose</span>
            </div>

            <h1>
              Find Internships That{" "}
              <span className="hn-gradient-text">Make an Impact</span>
            </h1>

            <p className="hn-hero-sub">
              Explore meaningful internship opportunities, gain practical
              experience, earn credits, and create positive change in society.
            </p>

            <div className="internship-search">
              <span className="internship-search-icon">
                <IconSearch size={20} />
              </span>
              <input
                type="text"
                placeholder="Search by role, organization or city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </section>

        <div className="internship-container">
          <div className="internship-heading">
            <div>
              <h2>Explore Internships</h2>
              <p>Discover opportunities that match your interests and SDG focus.</p>
            </div>
            <span className="result-count">
              {loading ? "..." : `${internships.length} Opportunities`}
            </span>
          </div>

          <section className="internship-filter-panel">
            <div className="filter-title">
              <h3>
                <IconFilter size={17} />
                <span>Filter Internships</span>
              </h3>
              <button
                type="button"
                className="hn-ripple-dark hn-press"
                onClick={clearFilters}
              >
                <IconRefresh size={14} />
                <span>Clear All</span>
              </button>
            </div>

            <div className="filter-grid filter-grid--4">
              <div className="filter-group">
                <label htmlFor="intern-credits">Academic Credits</label>
                <select
                  id="intern-credits"
                  value={creditFilter}
                  onChange={(e) => setCreditFilter(e.target.value)}
                >
                  <option value="all">All Credits</option>
                  <option value="with">With Credits</option>
                  <option value="without">Without Credits</option>
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="intern-stipend">Stipend</label>
                <select
                  id="intern-stipend"
                  value={stipendFilter}
                  onChange={(e) => setStipendFilter(e.target.value)}
                >
                  <option value="all">All Stipends</option>
                  <option value="paid">Paid</option>
                  <option value="unpaid">Unpaid</option>
                  <option value="under5000">Below ₹5,000</option>
                  <option value="above5000">₹5,000 &amp; Above</option>
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="intern-duration">Duration</label>
                <select
                  id="intern-duration"
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value)}
                >
                  <option value="all">All Durations</option>
                  <option value="short">Up to 3 Months</option>
                  <option value="medium">4–6 Months</option>
                  <option value="long">Above 6 Months</option>
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="intern-sdg">SDG Goal</label>
                <select
                  id="intern-sdg"
                  value={sdgFilter}
                  onChange={(e) => setSdgFilter(e.target.value)}
                >
                  <option value="all">All SDGs</option>
                  {SDG_OPTIONS.map((label, idx) => (
                    <option key={idx} value={idx + 1}>
                      SDG {idx + 1} - {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="internship-grid">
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
              <div className="empty-state no-internships">
                <div className="empty-state-icon empty-state-icon--error">
                  <IconRefresh size={24} />
                </div>
                <h3>Unable to Load Internships</h3>
                <p>{error}</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </button>
              </div>
            ) : internships.length > 0 ? (
              internships.map((internship, idx) => (
                <article
                  className="internship-card"
                  key={internship._id}
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className="intern-card-top">
                    <div className="organization-icon">
                      {internship.organization?.charAt(0)}
                    </div>
                    <span
                      className={`internship-type ${
                        internship.type === "Remote"
                          ? "internship-type--remote"
                          : internship.type === "Hybrid"
                          ? "internship-type--hybrid"
                          : ""
                      }`}
                    >
                      {internship.type}
                    </span>
                  </div>

                  <h3>{internship.title}</h3>
                  <p className="organization-name">{internship.organization}</p>
                  <p className="internship-description">
                    {internship.description}
                  </p>

                  {internship.sdgs?.length > 0 && (
                    <div className="ngo-sdgs" style={{ margin: "12px 0 0" }}>
                      {internship.sdgs.map((num) => (
                        <span key={num}>SDG {num}</span>
                      ))}
                    </div>
                  )}

                  <div className="internship-meta">
                    <span className="meta-chip">
                      <IconMapPin size={14} />
                      {internship.location}
                    </span>
                    <span className="meta-chip">
                      <IconClock size={14} />
                      {internship.duration} Months
                    </span>
                  </div>

                  <div className="card-bottom">
                    <div className="card-stats-pair">
                      <div>
                        <strong>
                          {internship.stipend > 0
                            ? `₹${internship.stipend.toLocaleString("en-IN")}`
                            : "Unpaid"}
                        </strong>
                        <small>Monthly Stipend</small>
                      </div>
                      <div>
                        <strong>{internship.credits}</strong>
                        <small>Credits</small>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state no-internships">
                <div className="empty-state-icon">
                  <IconSearch size={24} />
                </div>
                <h3>No Internships Found</h3>
                <p>Try changing your search or filters.</p>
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

      <Footer />
    </div>
  );
}

export default InternshipListing;
