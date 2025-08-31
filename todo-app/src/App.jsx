import React, { useState } from 'react';
import './App.css';
import QuoteSection from './QuoteSection'; // Import QuoteSection

const App = () => {
  const [email, setEmail] = useState('');
  const [showQuoteSection, setShowQuoteSection] = useState(false); // New state for QuoteSection visibility

  const handleEmailSubmit = () => {
    console.log('Email submitted:', email);
    // Handle email submission logic here
    setShowQuoteSection(true); // Show QuoteSection on email submission
  };

  return (
    <div className="app">
      {showQuoteSection ? (
        <QuoteSection />
      ) : (
        <>
          {/* Header Navigation */}
          <header className="header">
            <div className="nav-container">
              <div className="logo">
                <span className="logo-text">Rocket</span>
                <span className="logo-health">Health</span>
              </div>

              <nav className="navigation">
                <div className="nav-item">
                  Mental Health
                  <svg className="dropdown-icon" width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="nav-item">Sexual Health</div>
                <div className="nav-item">
                  Women's Health
                  <svg className="dropdown-icon" width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="nav-item">For Business</div>
                <div className="nav-item">Rocket Labs</div>
                <div className="nav-item">Content Hub</div>
                <div className="nav-item">
                  About
                  <svg className="dropdown-icon" width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="nav-item cancel-stigma">
                  Cancel Stigma™
                  <span className="new-badge">New</span>
                </div>
              </nav>
            </div>
          </header>

          {/* Main Content */}
          <main className="main-content">
            <div className="content-container">
              {/* Left Side - Text Content */}
              <div className="text-section">
                <h1 className="main-heading">
                  Modern healthcare for
                  <div className="decorative-text inline-flex-ml-1"> {/* Added class here */}
                    <svg className="decorative-line" width="280" height="60" viewBox="0 0 280 60" fill="none">
                      <path d="M10 30C20 20, 40 40, 60 30C80 20, 100 40, 120 30C140 20, 160 40, 180 30C200 20, 220 40, 240 30C250 25, 260 35, 270 30" 
                            stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
                    </svg>
                    <span className="men-text">men</span>
                  </div>
                </h1>

                <p className="description">
                  Rocket Health is building a new healthcare experience for 
                  modern India. Our aim is to create a judgement-free, inclusive 
                  space where patients can discuss and seek treatment from 
                  registered doctors.
                </p>

                <div className="email-form">
                  <input
                    type="email"
                    placeholder="Enter your email ID"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="email-input"
                  />
                  <button onClick={handleEmailSubmit} className="join-button">
                    Join our community
                  </button>
                </div>
              </div>

              {/* Right Side - Image Grid */}
              <div className="image-section">
                <div className="image-grid">
                  <div className="image-card image-1">
                    <div className="placeholder-image blue-bg">
                      <div className="person-silhouette person-1"></div>
                    </div>
                  </div>
                  <div className="image-card image-2">
                    <div className="placeholder-image green-bg">
                      <div className="person-silhouette person-2"></div>
                    </div>
                  </div>
                  <div className="image-card image-3">
                    <div className="placeholder-image dark-bg">
                      <div className="person-silhouette person-3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* Featured By Section */}
          <section className="featured-section">
            <div className="featured-container">
              <h3 className="featured-title">Featured By</h3>
              <div className="featured-logos">
                <div className="logo-item">
                  <div className="logo-placeholder aaj-tak">आज तक</div>
                </div>
                <div className="logo-item">
                  <div className="logo-placeholder republic">R.</div>
                </div>
                <div className="logo-item">
                  <div className="logo-placeholder vogue">VOGUE<br/><span>INDIA</span></div>
                </div>
                <div className="logo-item">
                  <div className="logo-placeholder hindustan">हिन्दुस्तान</div>
                </div>
                <div className="logo-item">
                  <div className="logo-placeholder etv">ETV<br/><span>भारत</span></div>
                </div>
                <div className="logo-item">
                  <div className="logo-placeholder asianet">asianet<br/><span>news</span></div>
                </div>
              </div>
            </div>
          </section>

          {/* Health Categories Section */}
          <section className="categories-section">
            <div className="categories-container">
              <h2 className="categories-title">Your health in your control</h2>
              
              <div className="categories-grid">
                <div className="category-card">
                  <div className="category-image mental-health">
                    <div className="category-overlay">
                      <svg className="arrow-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  <h3 className="category-title">Mental Health</h3>
                </div>

                <div className="category-card">
                  <div className="category-image sexual-health">
                    <div className="category-overlay">
                      <svg className="arrow-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  <h3 className="category-title">Sexual Health</h3>
                </div>

                <div className="category-card">
                  <div className="category-image womens-health">
                    <div className="category-overlay">
                      <svg className="arrow-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  <h3 className="category-title">Women's Health</h3>
                </div>

                <div className="category-card">
                  <div className="category-image community">
                    <div className="category-overlay">
                      <svg className="arrow-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  <h3 className="category-title">Community</h3>
                </div>
              </div>
            </div>
          </section>

          {/* Giving Back Section */}
          <section className="giving-back-section">
            <div className="giving-back-container">
              <h2 className="giving-back-title">Giving Back | Rocket Health</h2>
              <p className="giving-back-description">
                We are committed and passionate about giving back to India in times of need.
              </p>
              <button className="learn-more-button">Learn More</button>
            </div>
          </section>

          {/* Footer */}
          <footer className="footer">
            <div className="footer-container">
              {/* Footer Top */}
              <div className="footer-top">
                <div className="footer-brand">
                  <div className="footer-logo">
                    <span className="logo-text">Rocket</span>
                    <span className="logo-health">Health</span>
                  </div>
                </div>
                
                <div className="footer-cta">
                  <h3 className="footer-cta-title">I'm excited. Tell me more.</h3>
                  <div className="footer-email-form">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="footer-email-input"
                    />
                    <button className="footer-submit-button">Submit</button>
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="footer-links">
                <div className="footer-column">
                  <h4 className="footer-column-title">Popular</h4>
                  <ul className="footer-list">
                    <li><a href="#" className="footer-link">Mental Health</a></li>
                    <li><a href="#" className="footer-link">Men's Performance</a></li>
                    <li><a href="#" className="footer-link">Women's Health</a></li>
                    <li><a href="#" className="footer-link">For Business</a></li>
                    <li><a href="#" className="footer-link">Content Hub</a></li>
                  </ul>
                </div>

                <div className="footer-column">
                  <h4 className="footer-column-title">Learn</h4>
                  <ul className="footer-list">
                    <li><a href="#" className="footer-link">How It Works</a></li>
                    <li><a href="#" className="footer-link">About Us</a></li>
                    <li><a href="#" className="footer-link">Testimonials</a></li>
                    <li><a href="#" className="footer-link">Cancel Stigma</a></li>
                    <li><a href="#" className="footer-link">Our Medical Team</a></li>
                  </ul>
                </div>

                <div className="footer-column">
                  <h4 className="footer-column-title">Connect</h4>
                  <ul className="footer-list">
                    <li><a href="#" className="footer-link">WhatsApp</a></li>
                    <li><a href="#" className="footer-link">Instagram</a></li>
                    <li><a href="#" className="footer-link">Facebook</a></li>
                    <li><a href="#" className="footer-link">Twitter</a></li>
                    <li><a href="#" className="footer-link">LinkedIn</a></li>
                  </ul>
                </div>

                <div className="footer-column">
                  <h4 className="footer-column-title">Careers</h4>
                  <ul className="footer-list">
                    <li><a href="#" className="footer-link">For Psychologists</a></li>
                    <li><a href="#" className="footer-link">For Doctors</a></li>
                    <li><a href="#" className="footer-link">Others</a></li>
                  </ul>
                </div>
              </div>

              {/* Footer Bottom */}
              <div className="footer-bottom">
                <div className="contact-info">
                  <h4 className="contact-title">Have a question?</h4>
                  <p className="contact-email">Email us anytime: <a href="mailto:care@rockethealth.app">care@rockethealth.app</a></p>
                </div>

                <div className="social-icons">
                  <a href="#" className="social-link">📱</a>
                  <a href="#" className="social-link">💼</a>
                  <a href="#" className="social-link">📺</a>
                  <a href="#" className="social-link">🐦</a>
                  <a href="#" className="social-link">M</a>
                  <a href="#" className="social-link">📘</a>
                </div>

                <div className="cancel-stigma-footer">
                  <div className="cancel-stigma-card">
                    <div className="avatars">
                      <div className="avatar avatar-1"></div>
                      <div className="avatar avatar-2"></div>
                    </div>
                    <div className="cancel-stigma-text">
                      <h4>Cancel Stigma</h4>
                      <p>Join our community</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default App;
