import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Download } from "lucide-react";
import fainaLogo from "../assets/faina-transparent.png";
import { footerLinks } from "../data/homeContent";
import { downloadAllBrochures } from "../utils/downloadBrochures";
import { IconLinkedIn, IconInstagram, IconWhatsApp, IconYouTube } from "./SocialIcons";

const PHONE = "9320005152";
const PHONE_DISPLAY = "+91 93200 05152";
const MAP_ADDRESS = "Vijaya Bhavan, Santacruz (E), Mumbai – 400055";
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_ADDRESS)}`;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand-col">
          <img src={fainaLogo} alt="Faina Universal Co." className="site-footer__logo" />
          <p className="site-footer__tagline">
            Connecting Indian agriculture to global markets with premium quality, certified processes
            and reliable supply chains.
          </p>
          <div className="site-footer__social">
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <IconLinkedIn />
            </a>
            <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
              <IconInstagram />
            </a>
            <a href={`https://wa.me/91${PHONE}`} aria-label="WhatsApp" target="_blank" rel="noreferrer">
              <IconWhatsApp />
            </a>
            <a href="https://youtu.be/pioRc1Dipjs?si=X3G45Dvgasu2nO80" aria-label="YouTube" target="_blank" rel="noreferrer">
              <IconYouTube />
            </a>
          </div>
        </div>

        <div className="site-footer__links">
          <div>
            <h3 className="site-footer__col-title">About Us</h3>
            <ul>
              {footerLinks.about.map((l) => (
                <li key={l.label}>
                  <Link to={l.path}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="site-footer__col-title">Products</h3>
            <ul>
              {footerLinks.products.map((l) => (
                <li key={l.label}>
                  <Link to={l.path}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="site-footer__col-title">Infrastructure</h3>
            <ul>
              {footerLinks.infrastructure.map((l) => (
                <li key={l.label}>
                  <Link to={l.path}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="site-footer__col-title">Resources</h3>
            <ul>
              {footerLinks.resources.map((l) =>
                l.external ? (
                  <li key={l.label}>
                    <button type="button" className="site-footer__link-btn" onClick={downloadAllBrochures}>
                      {l.label}
                    </button>
                  </li>
                ) : (
                  <li key={l.label}>
                    <Link to={l.path}>{l.label}</Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="site-footer__contact">
          <h3 className="site-footer__col-title">Contact Us</h3>
          <a href={`tel:+91${PHONE}`} className="site-footer__contact-item">
            <Phone size={16} />
            {PHONE_DISPLAY}
          </a>
          <a href="mailto:info@faina.in" className="site-footer__contact-item">
            <Mail size={16} />
            info@faina.in
          </a>
          <a
            href={MAP_URL}
            className="site-footer__contact-item"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={16} />
            {MAP_ADDRESS}
          </a>
          <div className="site-footer__brochure-group">
            <button
              type="button"
              className="site-footer__brochure-btn"
              onClick={downloadAllBrochures}
              aria-label="Download Grapes and Corn brochures"
            >
              <Download size={16} />
              Download Brochure
            </button>

          </div>
        </div>
      </div>

      <div className="site-footer__bar">
        <p>© {new Date().getFullYear()} Faina Universal Co. All rights reserved.</p>
        <div className="site-footer__legal">
          <a href="#privacy">Privacy Policy</a>
          <span aria-hidden="true">|</span>
          <a href="#terms">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
