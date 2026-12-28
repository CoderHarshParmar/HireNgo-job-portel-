import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getNGOById, SDG_OPTIONS } from "../services/apiService";
import {
  IconArrowLeft,
  IconArrowUpRight,
  IconCheck,
  IconGlobe,
  IconMail,
  IconMapPin,
  IconPhone,
  IconRefresh,
} from "../components/Icons";
import "../style/NGOProfile.css";

function NGOProfile() {
  const { id } = useParams();
  const [ngo, setNgo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNGO = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getNGOById(id);
        setNgo(data);
      } catch (err) {
        console.error("Error fetching NGO:", err);
        setError("Unable to load NGO profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchNGO();
  }, [id]);

  if (loading) {
    return (
      <div className="hn-page">
        <Navbar />
        <main className="details-state-wrap">
          <div className="job-skeleton">
            <div className="skel-line w-40" />
            <div className="skel-line w-70" />
            <div className="skel-line w-100" />
            <div className="skel-line w-55" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !ngo) {
    return (
      <div className="hn-page">
        <Navbar />
        <main className="details-state-wrap">
          <div className="empty-state">
            <div className="empty-state-icon empty-state-icon--error">
              <IconRefresh size={24} />
            </div>
            <h3>NGO Not Found</h3>
            <p>
              {error || "The NGO profile you are looking for does not exist."}
            </p>
            <Link to="/ngos" className="hn-btn hn-btn-primary hn-press">
              <IconArrowLeft size={16} />
              <span>Back to NGO Directory</span>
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
        <section className="profile-hero">
          <div className="hn-hero-grid" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--teal" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--coral" aria-hidden="true" />

          <div className="profile-hero-inner">
            <div className="profile-logo">
              <IconGlobe size={38} />
            </div>
            <p className="profile-category">{ngo.category}</p>
            <h1>{ngo.name}</h1>
            <p className="profile-hero-loc">
              <IconMapPin size={16} />
              <span>{ngo.location}</span>
            </p>
            <div className="profile-hero-actions">
              <Link to="/ngos" className="back-directory hn-ripple hn-press">
                <IconArrowLeft size={15} />
                <span>Back to NGO Directory</span>
              </Link>
            </div>
          </div>
        </section>

        <div className="profile-content">
          <section className="profile-section">
            <h2>About Organization</h2>
            <p>{ngo.about || ngo.description}</p>
          </section>

          <div className="mission-grid">
            <section className="profile-section">
              <h2>Our Mission</h2>
              <p>{ngo.mission || "Working toward measurable community impact."}</p>
            </section>

            <section className="profile-section">
              <h2>Our Vision</h2>
              <p>{ngo.vision || "Building a sustainable and inclusive future."}</p>
            </section>
          </div>

          <section className="profile-section">
            <h2>Our SDG Goals</h2>
            <div className="profile-sdgs">
              {(ngo.sdgs || []).map((number) => (
                <span key={number}>
                  SDG {number}:{" "}
                  {SDG_OPTIONS[number - 1] || "Sustainable Development"}
                </span>
              ))}
            </div>
          </section>

          {ngo.programs?.length > 0 && (
            <section className="profile-section">
              <h2>Our Programs &amp; Activities</h2>
              <div className="program-grid">
                {ngo.programs.map((program, index) => (
                  <div className="program-card" key={index}>
                    <span className="program-check">
                      <IconCheck size={15} />
                    </span>
                    <p>{program}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="profile-section">
            <h2>Contact Information</h2>
            <div className="profile-contact-grid">
              <div className="profile-contact-item">
                <div className="profile-contact-icon">
                  <IconMapPin size={18} />
                </div>
                <div>
                  <small>Location</small>
                  <strong>{ngo.location}</strong>
                </div>
              </div>

              <div className="profile-contact-item">
                <div className="profile-contact-icon">
                  <IconMail size={18} />
                </div>
                <div>
                  <small>Email</small>
                  <a href={`mailto:${ngo.email}`}>{ngo.email}</a>
                </div>
              </div>

              {ngo.phone && (
                <div className="profile-contact-item">
                  <div className="profile-contact-icon">
                    <IconPhone size={18} />
                  </div>
                  <div>
                    <small>Phone</small>
                    <a href={`tel:${ngo.phone}`}>{ngo.phone}</a>
                  </div>
                </div>
              )}

              {ngo.website && (
                <div className="profile-contact-item">
                  <div className="profile-contact-icon">
                    <IconArrowUpRight size={18} />
                  </div>
                  <div>
                    <small>Official Website</small>
                    <a href={ngo.website} target="_blank" rel="noreferrer">
                      {ngo.website.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default NGOProfile;
