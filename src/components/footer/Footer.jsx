import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <nav className="footer-nav">
          <Link to="/" className="footer-link">Hem</Link>
          <Link to="/Erbjudanden" className="footer-link">Om oss</Link>
          <Link to="/Kontakt" className="footer-link">Kontakt</Link>
          <a href="mailto:support@matab.se" className="footer-link">Kontakta oss</a>
        </nav>
        <p className="footer-text">© 2025 Matab. Alla rättigheter förbehållna.</p>
      </div>
    </footer>
  );
};

export default Footer;
