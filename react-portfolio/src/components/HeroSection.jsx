import './HeroSection.scss';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import myProfilePhoto from '../assets/ks-2.png'; 
import { useTranslation } from 'react-i18next';

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-image">
        <div className="blob-bg">
          <img src={myProfilePhoto} alt="Khaleelullah Sheriff" className="myProfile" />
        </div>
      </div>

      <div className="hero-text">
        <h3>Hello! 👋</h3>
        <h1>
          I'm <span className="highlight">Khaleelullah Sheriff</span>,
          <br /> React Developer & Frontend Enthusiast
        </h1>
        <p>
          Passionate about building modern UI experiences with 1.5+ years in React, React Native,
          Node.js, SCSS, and more.
        </p>

        <div className="hero-buttons">
          <a href="https://github.com/KHALEEL-21" target="_blank" className="btn-primary" rel="noopener noreferrer">
            <FaGithub /> GitHub
          </a>
          <a
            href="https://in.linkedin.com/in/khaleelullah-sheriff-k-947b62245"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
