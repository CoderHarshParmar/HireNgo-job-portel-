import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getJobById } from "../services/jobService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  IconBriefcase,
  IconCheck,
  IconLeaf,
  IconMapPin,
  IconRefresh,
  IconShare,
} from "../components/Icons";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [shareNote, setShareNote] = useState("");

  // Fetch single job from MongoDB (unchanged contract)
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");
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
        setShareNote("Job link copied to clipboard!");
        window.setTimeout(() => setShareNote(""), 2800);
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        setShareNote("Unable to share this job right now.");
        window.setTimeout(() => setShareNote(""), 2800);
      }
    }
  };

  if (loading) {
    return (
      <div className="hn-page">
        <Navbar />
        <main className="details-state-wrap">
          <div className="job-skeleton">
            <div className="skel-line w-40" />
            <div className="skel-line w-70" />
            <div className="skel-line w-100" />
            <div className="skel-line w-100" />
            <div className="skel-line w-55" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="hn-page">
        <Navbar />
        <main className="details-state-wrap">
          <div className="empty-state">
            <div className="empty-state-icon empty-state-icon--error">
              <IconRefresh size={24} />
            </div>
            <h3>Error Loading Job</h3>
            <p>{error}</p>
            <Link to="/" className="hn-btn hn-btn-primary hn-press">
              <IconArrowLeft size={16} />
              <span>Back to Jobs</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="hn-page">
        <Navbar />
        <main className="details-state-wrap">
          <div className="empty-state">
            <h3>Job Not Found</h3>
            <p>The opportunity you are looking for may have moved or closed.</p>
            <Link to="/" className="hn-btn hn-btn-primary hn-press">
              <IconArrowLeft size={16} />
              <span>Back to Jobs</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="hn-page">
      <Navbar />

      <main>
        <section className="details-hero">
          <div className="hn-hero-grid" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--teal" aria-hidden="true" />
          <div className="hn-container details-hero-inner">
            <Link to="/" className="back-pill hn-ripple">
              <IconArrowLeft size={15} />
              <span>Back to All Jobs</span>
            </Link>

            <p className="details-hero-kicker">Job Opportunity</p>
            <h1>{job.title}</h1>
            <p className="details-hero-org">{job.organization}</p>

            <div className="details-tags">
              <span>
                <IconMapPin size={15} />
                {job.city}
              </span>
              <span>
                <IconBriefcase size={15} />
                {job.jobType}
              </span>
              <span>
                <IconLeaf size={15} />
                {job.cause}
              </span>
            </div>
          </div>
        </section>

        <div className="hn-container details-layout">
          <div className="details-content">
            <section className="detail-card">
              <h2>About This Job</h2>
              <p>{job.description}</p>
            </section>

            <section className="detail-card">
              <h2>Responsibilities</h2>
              <ul className="detail-list">
                {(job.responsibilities || []).map((item, index) => (
                  <li key={index}>
                    <span className="detail-list-check">
                      <IconCheck size={13} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-card">
              <h2>Requirements</h2>
              <ul className="detail-list">
                {(job.requirements || []).map((item, index) => (
                  <li key={index}>
                    <span className="detail-list-check">
                      <IconCheck size={13} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-card">
              <h2>About Organization</h2>
              <p>{job.about}</p>
              <a
                href={job.website}
                target="_blank"
                rel="noreferrer"
                className="detail-website-link hn-ripple hn-ripple-dark"
              >
                <span>Visit Website</span>
                <IconArrowUpRight size={16} />
              </a>
            </section>
          </div>

          <aside className="apply-card">
            <h2>Job Overview</h2>

            <div className="overview-item">
              <span>Compensation</span>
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

            <div className="overview-item">
              <span>Cause Area</span>
              <strong>{job.cause}</strong>
            </div>

            <a
              href={job.applyLink}
              target="_blank"
              rel="noreferrer"
              className="apply-btn hn-press"
            >
              <span>Apply Now</span>
              <IconArrowRight size={16} />
            </a>

            <button
              type="button"
              className="share-btn hn-ripple-dark hn-press"
              onClick={handleShare}
            >
              <IconShare size={16} />
              <span>Share Job</span>
            </button>

            {shareNote && <div className="share-toast">{shareNote}</div>}
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default JobDetails;
