import React from 'react';
import './Contact.css';
const Contact = () => {
  return (
    <section className="contact-us" id="contact">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 align-self-center">
            <div className="row">
              <div className="col-lg-12">
                <form id="contact" action="" method="post">
                  <div className="row">
                    <div className="col-lg-12">
                      <h2>Let's get in touch</h2>
                    </div>
                    <div className="col-lg-4">
                      <fieldset>
                        <input
                          name="name"
                          type="text"
                          id="name"
                          placeholder="YOURNAME...*"
                          required
                        />
                      </fieldset>
                    </div>
                    <div className="col-lg-4">
                      <fieldset>
                        <input
                          name="email"
                          type="text"
                          id="email"
                          pattern="[^ @]*@[^ @]*"
                          placeholder="YOUR EMAIL..."
                          required
                        />
                      </fieldset>
                    </div>
                    <div className="col-lg-4">
                      <fieldset>
                        <input
                          name="subject"
                          type="text"
                          id="subject"
                          placeholder="SUBJECT...*"
                          required
                        />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <textarea
                          name="message"
                          className="form-control"
                          id="message"
                          placeholder="YOUR MESSAGE..."
                          required
                        ></textarea>
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <button type="submit" id="form-submit" className="button">
                          SEND MESSAGE NOW
                        </button>
                      </fieldset>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="right-info">
              <ul className="contact-list">
                <li>
                  <a href="https://www.linkedin.com/in/kawser-ahmed-47453918b/" target="_blank" rel="noopener noreferrer" className="contact-link">
                    <i className="fab fa-linkedin"></i>
                    <div className="contact-text">
                      <h6>LinkedIn</h6>
                      <span>Connect with me on LinkedIn</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="mailto:kawserahmed.gub191@gmail.com" className="contact-link">
                    <i className="fas fa-envelope"></i>
                    <div className="contact-text">
                      <h6>Email Address</h6>
                      <span>kawserahmed.gub191@gmail.com</span>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="contact-link">
                    <i className="fas fa-map-marker-alt"></i>
                    <div className="contact-text">
                      <h6>Street Address</h6>
                      <span>931/A, West Shewrapara, Kafrul, Dhaka</span>
                    </div>
                  </div>
                </li>
           
                <li>
                  <a href="https://www.facebook.com/kawserahmed.sajal" target="_blank" rel="noopener noreferrer" className="contact-link">
                    <i className="fab fa-facebook"></i>
                    <div className="contact-text">
                      <h6>Facebook</h6>
                      <span>Connect on Facebook</span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="footer text-dark">
        <p>
          Copyright © 2025 LessNever. All Rights Reserved.
          <br />
          Designed & Developed by{' '}
          <a
            href="https://www.linkedin.com/in/asaduzzaman1437/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Asaduzzaman Asad
          </a>
          {' '}with{' '}
          <a
            href="https://zynovasoftwares.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Zynovia Softwares
          </a>
        </p>
      </div>
    </section>
  );
};

export default Contact;
