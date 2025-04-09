import React from 'react';
import './Home.scss';

function Home() {
  return (
    <div className="home-page">
      <section className="intro-section">
        <h1>Hi, I'm <span className="highlight">Khaleelullah Sheriff</span></h1>
        <h2>React Developer</h2>
        <p>🚀 1.5 years of hands-on experience building modern frontend applications.</p>
        <p>I specialize in creating responsive, dynamic UIs using React and modern tools. I love crafting delightful user experiences and seamlessly integrating APIs.</p>
      </section>

      <section className="skills-section">
        <h3>🛠️ Tech Stack</h3>
        <ul className="skills-list">
          <li>React.js</li>
          <li>React Native</li>
          <li>Node.js (Core)</li>
          <li>JavaScript (Good understanding)</li>
          <li>HTML</li>
          <li>CSS</li>
          <li>SCSS</li>
          <li>Docker</li>
          <li>PHP (Basics)</li>
          <li>API Integration</li>
        </ul>
      </section>
    </div>
  );
}

export default Home;
