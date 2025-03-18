import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
import profileImage from "../../assets/images/profile.jpg";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <img src={profileImage} alt="Anjan Narla" className="profile-image" />
        <div className="hero-text">
          <h1>Anjan Narla</h1>
          <div className="skills">
            C# | Java | Golang | Python | Typescript | AWS | GCP | Kafka |
            Flutter | Kubernetes | Docker | React | Jenkins | Angular | Ansible
            | Splunk | JMeter | Javascript | Linux
          </div>
          <p className="description">
            I'm a Software Engineer with expertise in Cloud, Web and Mobile
            Application Development.
          </p>
          <Link to="/about" className="cta-button">
            More about me →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
