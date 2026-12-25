
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getJobs } from "../services/jobService";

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

  const jobsPerPage = 2;

  // Fetch jobs from Backend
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

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setCity("All");
    setCause("All");
    setJobType("All");
    setCurrentPage(1);
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>Hire<span>Ngo.</span></h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#jobs">Find Jobs</a>
          <Link to="/about">About Us</Link>
        </div>

        <button className="nav-btn">Post a Job</button>
      </nav>

      {/* Hero */}
      <section className="hero">
        <p className="hero-tag">
          MAKE A DIFFERENCE WITH YOUR CAREER
        </p>

        <h1>
          Find Jobs That <span>Make an Impact.</span>
        </h1>

        <p>
          Discover meaningful opportunities and build a
          career that changes lives.
        </p>

        <div className="search-box">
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
            onClick={() => setCurrentPage(1)}
          >
            Search Jobs
          </button>
        </div>
      </section>

      {/* Job Section */}
      <main className="job-section" id="jobs">

        {/* Filters */}
        <aside className="filters">
          <h3>Filters</h3>

          <label>Cause</label>
          <select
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

          <label>City</label>
          <select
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

          <label>Job Type</label>
          <select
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

          <button
            className="clear-btn"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </aside>

        {/* Job List */}
        <section className="job-list">

          <div className="job-heading">
            <div>
              <h2>Explore Opportunities</h2>
              <p>Find your next meaningful career.</p>
            </div>

            <span>{totalJobs} Jobs Found</span>
          </div>

          {loading ? (
            <p>Loading jobs...</p>
          ) : error ? (
            <p>{error}</p>
          ) : jobs.length > 0 ? (
            jobs.map((job) => (
              <div className="job-card" key={job._id}>

                <div className="card-top">
                  <div className="company-logo">
                    {job.organization?.charAt(0)}
                  </div>

                  <span className="job-type">
                    {job.jobType}
                  </span>
                </div>

                <h3>{job.title}</h3>

                <p className="company">
                  {job.organization}
                </p>

                <p className="description">
                  {job.description}
                </p>

                <div className="job-meta">
                  <span>📍 {job.city}</span>
                  <span>🌱 {job.cause}</span>
                  <span>💰 {job.salary}</span>
                </div>

                <Link
                  to={`/jobs/${job._id}`}
                  className="details-btn"
                >
                  View Details →
                </Link>

              </div>
            ))
          ) : (
            <div className="empty-state">
              <h3>No Jobs Found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          )}

          {/* Backend Pagination */}
          {!loading && !error && totalPages > 1 && (
            <div className="pagination">

              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((prev) => prev - 1)
                }
              >
                Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  className={
                    currentPage === page ? "active-page" : ""
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => prev + 1)
                }
              >
                Next
              </button>

            </div>
          )}

        </section>
      </main>

      {/* Footer */}
      <footer id="about">
        <h3>HireNgo.</h3>
        <p>Find meaningful work. Create positive change.</p>
      </footer>
    </div>
  );
}

export default JobListing;
