import React from "react";
import logo from "./assets/Screenshot-_313_.svg";
import "./VideoIntro.css";

export default function VideoIntro() {
  return (
    <div className="intro-page">

      <header className="intro-header">
        <a href="/">
          <img src={logo} alt="Nave Logo" />
        </a>
        <span>NAVE TECHNOLOGIES</span>
      </header>

      <main className="intro-content">

        <div className="intro-video-wrapper">
          <video autoPlay muted playsInline controls preload="auto">
            <source src="/reveew-ad.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>

        <h1>
          Ideas deserve <span>great execution.</span>
        </h1>

        <p>
          Discover who we are, what we build and how we help
          businesses move forward with technology.
        </p>

        <div className="intro-actions">
          <a href="/" className="intro-primary">
            Explore Nave →
          </a>

          <a href="/#contact" className="intro-secondary">
            Start a Project
          </a>
        </div>

      </main>
    </div>
  );
}