import React from "react";
import { Link } from "react-router-dom";
import { DiGithubBadge } from "react-icons/di";
import { IoIosMail } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="social-links">
        <a
          href="https://github.com/anjan713"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <DiGithubBadge size="40" />
        </a>
        <a href="mailto:anjan.us2023@gmail.com" aria-label="Email">
          <IoIosMail size="40" />
        </a>
        <a
          href="https://www.linkedin.com/in/anjan-narla/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin size="40" />
        </a>
      </div>
      <p className="copyright">© Anjan Narla {new Date().getFullYear()}</p>
    </footer>
  );
}

export default Footer;
