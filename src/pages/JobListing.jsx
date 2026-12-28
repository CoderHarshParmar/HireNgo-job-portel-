import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getJobs } from "../services/jobService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  IconSearch,
  IconMapPin,
  IconLeaf,
  IconWallet,
  IconArrowRight,
  IconFilter,
  IconRefresh,
  IconBriefcase,
  IconAward,
  IconGlobe,
} from "../components/Icons";

const quickCauses = ["All", "Education", "Environment", "Healthcare"];

function JobListing() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [cause, setCause] = useState("All");
  const [jobType, setJobType] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalJobs, setTotalJobs] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const jobsPerPage = 5;

  const activeFilterCount =
    (city !== "All" ? 1 : 0) +
    (cause !== "All" ? 1 : 0) +
    (jobType !== "All" ? 1 : 0) +
    (search.trim() ? 1 : 0);

  // Fetch jobs from Backend (unchanged contract)
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs({
          search,
          city,
          cause,
          jobType,
          page: currentPage,
          limit: jobsPerPage,
        });

        setJobs(data.jobs);
        setTotalJobs(data.totalJobs);
        setTotalPages(data.totalPages);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Unable to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [search, city, cause, jobType, currentPage]);

  const clearFilters = () => {
    setSearch("");
    setCity("All");
    setCause("All");
    setJobType("All");
    setCurrentPage(1);
  };

  return (
    <div className="hn-page">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="hn-hero">
          <div className="hn-hero-grid" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--teal" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--coral" aria-hidden="true" />

          <div className="hn-hero-inner">
            <div className="hn-eyebrow">
              <span className="hn-eyebrow-dot" />
              <span>Make a difference with your career</span>
            </div>

            <h1>
              Find Jobs That{" "}
              <span className="hn-gradient-text">Make an Impact.</span>
            </h1>

            <p className="hn-hero-sub">
              Discover meaningful roles at NGOs, non-profits, and social
              enterprises where your skills create lasting change.
            </p>

            <div className="search-box">
              <span className="search-box-icon">
                <IconSearch size={20} />
              </span>
              <input
                type="text"
                placeholder="Search job title or organization..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <button
                type="button"
                className="hn-press"
                onClick={() => {
                  setCurrentPage(1);
                  document
                    .getElementById("jobs")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <IconSearch size={16} />
                <span>Search Jobs</span>
              </button>
            </div>

            <div className="hero-quick-chips">
              <span>Popular causes:</span>
              {quickCauses.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`quick-chip hn-press ${cause === item ? "is-active" : ""}`}
                  onClick={() => {
                    setCause(item);
                    setCurrentPage(1);
                  }}
                >
                  {item === "All" ? "All Causes" : item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stats Strip */}
        <section className="hero-stats" aria-label="Platform highlights">
          <div className="hero-stat-item">
            <strong>{loading ? "—" : `${totalJobs}+`}</strong>
            <span>Active Roles</span>
          </div>
          <div className="hero-stat-item">
            <strong>6+</strong>
            <span>Partner NGOs</span>
          </div>
          <div className="hero-stat-item">
            <strong>17</strong>
            <span>UN SDG Goals</span>
          </div>
          <div className="hero-stat-item">
            <strong>4+</strong>
            <span>Gujarat Cities</span>
          </div>
        </section>

        {/* Quick Pathways */}
        <section className="pathways-strip" aria-label="Explore opportunities">
          <Link to="/internships" className="pathway-card hn-ripple hn-ripple-dark">
            <div className="pathway-left">
              <div className="pathway-icon">
                <IconBriefcase size={20} />
              </div>
              <div>
                <h3>Internships</h3>
                <p>Paid &amp; academic credit roles</p>
              </div>
            </div>
            <IconArrowRight size={18} className="pathway-arrow" />
          </Link>

          <Link
            to="/fellowships"
            className="pathway-card pathway-card--coral hn-ripple hn-ripple-dark"
          >
            <div className="pathway-left">
              <div className="pathway-icon">
                <IconAward size={20} />
              </div>
              <div>
                <h3>Fellowships</h3>
                <p>Leadership &amp; mentorship tracks</p>
              </div>
            </div>
            <IconArrowRight size={18} className="pathway-arrow" />
          </Link>

          <Link to="/ngos" className="pathway-card hn-ripple hn-ripple-dark">
            <div className="pathway-left">
              <div className="pathway-icon">
                <IconGlobe size={20} />
              </div>
              <div>
                <h3>NGO Directory</h3>
                <p>Explore verified organizations</p>
              </div>
            </div>
            <IconArrowRight size={18} className="pathway-arrow" />
          </Link>
        </section>

        {/* Job Section */}
        <section className="job-section" id="jobs">
          {/* Filters */}
          <aside className="filters">
            <div className="filters-header">
              <h3>
                <IconFilter size={18} />
                <span>Filters</span>
              </h3>
              {activeFilterCount > 0 && (
                <span className="filters-badge">{activeFilterCount} active</span>
              )}
            </div>

            <div className="filter-field">
              <label htmlFor="filter-cause">Cause</label>
              <select
                id="filter-cause"
                value={cause}
                onChange={(e) => {
                  setCause(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">All Causes</option>
                <option value="Education">Education</option>
                <option value="Environment">Environment</option>
                <option value="Healthcare">Healthcare</option>
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-city">City</label>
              <select
                id="filter-city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">All Cities</option>
                <option value="Rajkot">Rajkot</option>
                <option value="Ahmedabad">Ahmedabad</option>
                <option value="Surat">Surat</option>
                <option value="Vadodara">Vadodara</option>
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-type">Job Type</label>
              <select
                id="filter-type"
                value={jobType}
                onChange={(e) => {
                  setJobType(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">All Types</option>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            <button
              type="button"
              className="clear-btn hn-ripple-dark hn-press"
              onClick={clearFilters}
            >
              <IconRefresh size={15} />
              <span>Clear Filters</span>
            </button>
          </aside>

          {/* Job List */}
          <div className="job-list">
            <div className="job-heading">
              <div>
                <h2>Explore Opportunities</h2>
                <p>Find your next meaningful role across social impact teams.</p>
              </div>
              <span className="job-count-pill">{totalJobs} Jobs Found</span>
            </div>

            {loading ? (
              <div>
                {[1, 2].map((n) => (
                  <div className="job-skeleton" key={n} aria-hidden="true">
                    <div className="skel-line w-40" />
                    <div className="skel-line w-70" />
                    <div className="skel-line w-100" />
                    <div className="skel-line w-55" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="empty-state">
                <div className="empty-state-icon empty-state-icon--error">
                  <IconRefresh size={24} />
                </div>
                <h3>Couldn&apos;t Load Jobs</h3>
                <p>{error}</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={() => window.location.reload()}
                >
                  <IconRefresh size={15} />
                  <span>Try Again</span>
                </button>
              </div>
            ) : jobs.length > 0 ? (
              jobs.map((job) => (
                <article className="job-card" key={job._id}>
                  <div className="job-card-top">
                    <div className="job-org-wrap">
                      <div className="company-logo">
                        {job.organization?.charAt(0)}
                      </div>
                      <div>
                        <h3>{job.title}</h3>
                        <p className="company">{job.organization}</p>
                      </div>
                    </div>
                    <span className="job-type">{job.jobType}</span>
                  </div>

                  <p className="description">{job.description}</p>

                  <div className="job-card-footer">
                    <div className="job-meta">
                      <span className="meta-chip">
                        <IconMapPin size={14} />
                        {job.city}
                      </span>
                      <span className="meta-chip">
                        <IconLeaf size={14} />
                        {job.cause}
                      </span>
                      <span className="meta-chip">
                        <IconWallet size={14} />
                        {job.salary}
                      </span>
                    </div>

                    <Link
                      to={`/jobs/${job._id}`}
                      className="details-btn hn-press"
                    >
                      <span>View Details</span>
                      <IconArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <IconSearch size={24} />
                </div>
                <h3>No Jobs Found</h3>
                <p>Try adjusting your search keywords or clearing your filters.</p>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-press"
                  onClick={clearFilters}
                >
                  Reset Filters
                </button>
              </div>
            )}

            {/* Backend Pagination */}
            {!loading && !error && totalPages > 1 && (
              <div className="pagination">
                <button
                  type="button"
                  className="hn-ripple-dark hn-press"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                  Previous
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <button
                    key={page}
                    type="button"
                    className={`hn-ripple-dark hn-press ${
                      currentPage === page ? "active-page" : ""
                    }`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  className="hn-ripple-dark hn-press"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                  Next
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

export default JobListing;
