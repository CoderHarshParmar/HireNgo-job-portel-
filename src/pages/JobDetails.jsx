
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getJobById } from "../services/jobService";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch single job from MongoDB
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await getJobById(id);
        setJob(data);
      } catch (err) {
        console.error("Error fetching job:", err);
        setError("Unable to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleShare = async () => {
    const shareData = {
      title: job.title,
      text: `Check out this job at ${job.organization}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        alert("Job link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share this job.");
      }
    }
  };

  if (loading) {
    return <p>Loading job details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!job) {
    return (
      <div className="not-found">
        <h2>Job Not Found</h2>
        <Link to="/">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      <nav className="navbar">
        <Link to="/" className="brand">
          Hire<span>Ngo.</span>
        </Link>

        <Link to="/" className="back-link">
          ← Back to Jobs
        </Link>
      </nav>

      <section className="details-hero">
        <p>JOB OPPORTUNITY</p>
        <h1>{job.title}</h1>
        <h3>{job.organization}</h3>

        <div className="details-tags">
          <span>📍 {job.city}</span>
          <span>💼 {job.jobType}</span>
          <span>🌱 {job.cause}</span>
        </div>
      </section>

      <main className="details-layout">
        <div className="details-content">
          <section className="detail-card">
            <h2>About This Job</h2>
            <p>{job.description}</p>
          </section>

          <section className="detail-card">
            <h2>Responsibilities</h2>
            <ul>
              {(job.responsibilities || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="detail-card">
            <h2>Requirements</h2>
            <ul>
              {(job.requirements || []).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="detail-card">
            <h2>About Organization</h2>
            <p>{job.about}</p>

            <a href={job.website} target="_blank" rel="noreferrer">
              Visit Website ↗
            </a>
          </section>
        </div>

        <aside className="apply-card">
          <h2>Job Overview</h2>

          <div className="overview-item">
            <span>Salary</span>
            <strong>{job.salary}</strong>
          </div>

          <div className="overview-item">
            <span>Location</span>
            <strong>{job.city}</strong>
          </div>

          <div className="overview-item">
            <span>Job Type</span>
            <strong>{job.jobType}</strong>
          </div>

          <a
            href={job.applyLink}
            target="_blank"
            rel="noreferrer"
            className="apply-btn"
          >
            Apply Now →
          </a>

          <button className="share-btn" onClick={handleShare}>
            ↗ Share Job
          </button>
        </aside>
      </main>
    </div>
  );
}

export default JobDetails;
