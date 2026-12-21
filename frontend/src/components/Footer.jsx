
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Camera,
  Users,
  Play,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';

import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-mark">F</span>

              <span>
                <strong>FITZONE</strong>
                <small>STRONGER EVERYDAY</small>
              </span>
            </Link>

            <p>
              Built for those who believe in progress.
              Train with purpose, stay consistent and
              become stronger every day.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Camera size={18} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <Users size={18} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <Play size={18} />
              </a>
            </div>
          </div>

          {/* EXPLORE */}
          <div className="footer-links">
            <h3>EXPLORE</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/programs">Programs</Link>
            <Link to="/trainers">Our Trainers</Link>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">
            <h3>QUICK LINKS</h3>

            <Link to="/membership">Membership</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>GET IN TOUCH</h3>

            <p>
              <MapPin size={16} />
              Mumbai, Maharashtra, India
            </p>

            <p>
              <Phone size={16} />
              +91 98765 43210
            </p>

            <p>
              <Mail size={16} />
              hello@fitzone.example
            </p>

            <Link
              to="/contact"
              className="footer-contact-link"
            >
              Contact Us <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} FITZONE.
            All rights reserved.
          </p>

          <p>Designed with purpose. Built for progress.</p>
        </div>

        {/* PROTOTYPE DISCLAIMER */}
        <p className="footer-disclaimer">
          FITZONE is an interactive frontend website prototype.
          Contact details and business information are illustrative.
        </p>

      </div>
    </footer>
  );
}
