import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import './About.css';

const About = () => {
  const openPreSeminarForm = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSfkAUoRitcYmOKEwoXXKZ64oWcGZZ9IyFAzcBj2Hp6-DFX3PQ/viewform', '_blank');
  };
  return (
    <div className="about-page">
      <Navbar />
      <div className="hero-section">
        <div className="container">
          <h1>Revolutionizing Storage & Commerce</h1>
          <p>Your one-stop solution for multi-vendor commerce and collective storage management</p>
        </div>
      </div>

      <div className="container py-5">
        <div className="features-grid">
          <div className="feature-card">
            <div className="icon-wrapper">
              <i className="fas fa-store"></i>
            </div>
            <h3>Multi-Vendor Platform</h3>
            <p>Connect with multiple vendors and access a diverse range of products all in one place.</p>
          </div>

          <div className="feature-card">
            <div className="icon-wrapper">
              <i className="fas fa-warehouse"></i>
            </div>
            <h3>Collective Storage</h3>
            <p>Efficient storage solutions with real-time tracking and management capabilities.</p>
          </div>

          <div className="feature-card">
            <div className="icon-wrapper">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3>Secure Transactions</h3>
            <p>End-to-end encrypted transactions and secure payment gateways for peace of mind.</p>
          </div>

          <div className="feature-card">
            <div className="icon-wrapper">
              <i className="fas fa-chart-line"></i>
            </div>
            <h3>Analytics & Insights</h3>
            <p>Comprehensive analytics tools to track performance and make informed decisions.</p>
          </div>
        </div>

        <div className="info-section">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="info-content">
                <h2>Why Choose Us?</h2>
                <div className="benefit-item">
                  <i className="fas fa-check-circle"></i>
                  <span>Streamlined inventory management</span>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-check-circle"></i>
                  <span>Real-time tracking and notifications</span>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-check-circle"></i>
                  <span>Integrated payment solutions</span>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-check-circle"></i>
                  <span>24/7 customer support</span>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="stats-container">
                <div className="stat-item">
                  <h3>500+</h3>
                  <p>Active Vendors</p>
                </div>
                <div className="stat-item">
                  <h3>10K+</h3>
                  <p>Products Listed</p>
                </div>
                <div className="stat-item">
                  <h3>99.9%</h3>
                  <p>Uptime</p>
                </div>
                <div className="stat-item">
                  <h3>24/7</h3>
                  <p>Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cta-section">
          <h2>Ready to Get Started?</h2>
          <p>Join our growing community of vendors and customers</p>
          <div className="cta-section">
          <h2>Ready to Get Started?</h2>
          <p>Join our growing community of vendors and customers</p>
          <div className="cta-buttons">
            <button 
              className="btn btn-primary btn-lg"
              onClick={openPreSeminarForm}
            >
              Register for Pre-Seminar
            </button>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default About;