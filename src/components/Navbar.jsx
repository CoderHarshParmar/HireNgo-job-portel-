import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { BrandMark, IconMenu, IconClose, IconArrowRight, IconSparkles } from "./Icons";
import "./Navbar.css";

const navItems = [
  { to: "/", label: "Jobs", match: (p) => p === "/" || p.startsWith("/jobs") },
  { to: "/internships", label: "Internships", match: (p) => p.startsWith("/internships") },
  { to: "/fellowships", label: "Fellowships", match: (p) => p.startsWith("/fellowships") },
  { to: "/ngos", label: "NGOs", match: (p) => p.startsWith("/ngos") },
  { to: "/about", label: "About", match: (p) => p.startsWith("/about") },
  { to: "/faq", label: "FAQ", match: (p) => p.startsWith("/faq") },
  { to: "/contact", label: "Contact", match: (p) => p.startsWith("/contact") },
];

function Navbar() {
  const { pathname } = useLocation();
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);

  const menuOpen = menuOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`hn-navbar ${scrolled ? "is-scrolled" : ""}`}>
        <div className="hn-navbar-inner">
          <Link to="/" className="hn-brand">
            <span className="hn-brand-icon">
              <BrandMark size={30} />
            </span>
            <span className="hn-brand-text">
              Hire<span>Ngo</span>
              <i>.</i>
            </span>
          </Link>

          <nav className="hn-nav-links" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`hn-nav-link ${active ? "is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hn-nav-actions">
            <button
              type="button"
              className="hn-nav-cta hn-press"
              onClick={() => setShowPostModal(true)}
            >
              <span>Post a Job</span>
              <IconArrowRight size={15} />
            </button>

            <button
              type="button"
              className="hn-menu-toggle hn-ripple-dark"
              onClick={() => setMenuOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`hn-mobile-drawer ${menuOpen ? "is-open" : ""}`}>
          <div className="hn-mobile-links">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`hn-mobile-link ${active ? "is-active" : ""}`}
                >
                  <span>{item.label}</span>
                  <IconArrowRight size={15} />
                </Link>
              );
            })}
            <button
              type="button"
              className="hn-mobile-cta hn-press"
              onClick={() => {
                setMenuOpenPath(null);
                setShowPostModal(true);
              }}
            >
              Post a Job
              <IconArrowRight size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Post a Job Info Modal (Frontend-only) */}
      {showPostModal && (
        <div
          className="hn-modal-backdrop"
          onClick={() => setShowPostModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-job-title"
        >
          <div
            className="hn-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="hn-modal-close hn-ripple-dark"
              onClick={() => setShowPostModal(false)}
              aria-label="Close modal"
            >
              <IconClose size={18} />
            </button>
            <div className="hn-modal-badge">
              <IconSparkles size={15} />
              <span>For NGOs & Organizations</span>
            </div>
            <h3 id="post-job-title">Share an Impact Opportunity</h3>
            <p>
              Want to list a job, internship, or fellowship on HireNgo? Reach out
              through our Contact page and our team will help publish your role to
              thousands of purpose-driven candidates.
            </p>
            <div className="hn-modal-actions">
              <Link
                to="/contact"
                className="hn-btn hn-btn-primary hn-press"
                onClick={() => setShowPostModal(false)}
              >
                Go to Contact Page
                <IconArrowRight size={16} />
              </Link>
              <button
                type="button"
                className="hn-btn hn-btn-ghost hn-ripple-dark hn-press"
                onClick={() => setShowPostModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
