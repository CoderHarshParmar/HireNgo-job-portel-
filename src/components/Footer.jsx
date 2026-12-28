import { Link } from "react-router-dom";
import { BrandMark, IconArrowUpRight } from "./Icons";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="hn-footer">
      <div className="hn-footer-glow" aria-hidden="true" />
      <div className="hn-container hn-footer-grid">
        <div className="hn-footer-brand-col">
          <Link to="/" className="hn-footer-brand">
            <BrandMark size={30} />
            <span>
              Hire<b>Ngo</b>
              <i>.</i>
            </span>
          </Link>
          <p className="hn-footer-desc">
            Connecting purpose-driven talent with NGOs, social enterprises, and
            impactful careers across India.
          </p>
        </div>

        <div className="hn-footer-col">
          <h4>Opportunities</h4>
          <Link to="/">
            Find Jobs <IconArrowUpRight size={13} />
          </Link>
          <Link to="/internships">
            Internships <IconArrowUpRight size={13} />
          </Link>
          <Link to="/fellowships">
            Fellowships <IconArrowUpRight size={13} />
          </Link>
        </div>

        <div className="hn-footer-col">
          <h4>Explore</h4>
          <Link to="/ngos">
            NGO Directory <IconArrowUpRight size={13} />
          </Link>
          <Link to="/about">
            About Us <IconArrowUpRight size={13} />
          </Link>
          <Link to="/faq">
            Help & FAQ <IconArrowUpRight size={13} />
          </Link>
        </div>

        <div className="hn-footer-col">
          <h4>Connect</h4>
          <Link to="/contact">
            Contact Us <IconArrowUpRight size={13} />
          </Link>
          <a href="mailto:support@hirengo.com">support@hirengo.com</a>
          <span className="hn-footer-loc">Rajkot, Gujarat, India</span>
        </div>
      </div>

      <div className="hn-container hn-footer-bottom">
        <p>© {CURRENT_YEAR} HireNgo. Crafted for social impact.</p>
        <div className="hn-footer-badges">
          <span>Verified Sector Focus</span>
          <span>SDG Aligned</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
