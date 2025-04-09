import React from 'react';
import './Footer.scss';
import {
  FaLinkedin,
  FaGithub,
  FaYoutube,
  FaFacebook,
  FaInstagram,
  FaEnvelope
} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-text">Connect with me</p>
      <div className="social-icons">
        <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href="#" aria-label="GitHub"><FaGithub /></a>
        <a href="#" aria-label="YouTube"><FaYoutube /></a>
        <a href="#" aria-label="Facebook"><FaFacebook /></a>
        <a href="#" aria-label="Instagram"><FaInstagram /></a>
        <a href="#" aria-label="Email"><FaEnvelope /></a>
      </div>
      <p className="copyright">
        &copy; {new Date().getFullYear()} Khaleelullah Sheriff. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
