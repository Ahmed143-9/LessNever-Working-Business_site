import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  const openPreSeminarForm = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSfkAUoRitcYmOKEwoXXKZ64oWcGZZ9IyFAzcBj2Hp6-DFX3PQ/viewform', '_blank');
  };

  return (
    <section className="about-home-section mt-sm-5" id="about">
      <div className="about-overlay"></div>
      <div className="container position-relative">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <div className="about-header">
              <h2>Transform Your Business Journey</h2>
              <div className="divider">
                <span></span>
                <i className="fas fa-star"></i>
                <span></span>
              </div>
              <p>Embrace the future with LessNever's innovative digital solutions</p>
            </div>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className="service-box">
              <div className="service-icon">
                <i className="fas fa-digital-tachograph"></i>
              </div>
              <h3>Digital Integration</h3>
              <p>Seamless transformation of your traditional business model</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="service-box ">
              <div className="service-icon">
                <i className="fas fa-warehouse"></i>
              </div>
              <h3>Smart Storage</h3>
              <p>Advanced storage solutions with real-time management</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="service-box">
              <div className="service-icon">
                <i className="fas fa-store"></i>
              </div>
              <h3>Multi-Vendor Hub</h3>
              <p>Connect and grow with our nationwide vendor network and Logistics </p>
            </div>
          </div>
        </div>

        <div className="seminar-banner">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h3>Free Business Transformation Seminar</h3>
              <p>Learn the secrets of successful digital transformation</p>
            </div>
            <div className="col-md-4 text-md-end">
              <button className="btn btn-light btn-lg" onClick={openPreSeminarForm}>
                Join Our Seminar
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-5">
          <Link to="/register" className="btn btn-primary btn-lg">
            Be One of Us 
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;