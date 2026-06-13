import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      {/* Inline CSS Styling */}
      <style>{`
        .footer-container {
          background-color: #1a1a1a;
          color: #ffffff;
          font-family: sans-serif;
          padding: 4rem 2rem 1.5rem 2rem;
          margin-top: auto;
        }

        .footer-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2.5rem;
          border-bottom: 1px solid #333333;
          padding-bottom: 3rem;
        }

        .footer-section h3 {
          color: #00adb5;
          font-size: 1.2rem;
          margin-bottom: 1.2rem;
          font-weight: bold;
        }

        .footer-section p {
          color: #cccccc;
          font-size: 0.9rem;
          line-height: 1.6;
          margin: 0 0 1rem 0;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 0.7rem;
        }

        .footer-links a {
          color: #cccccc;
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s ease, padding-left: 0.3s ease;
        }

        .footer-links a:hover {
          color: #00adb5;
          padding-left: 5px;
        }

        .newsletter-form {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .newsletter-input {
          background: #2a2a2a;
          border: 1px solid #444444;
          padding: 0.6rem;
          color: #ffffff;
          border-radius: 4px;
          flex: 1;
          font-size: 0.85rem;
        }

        .newsletter-input:focus {
          outline: none;
          border-color: #00adb5;
        }

        .newsletter-btn {
          background-color: #00adb5;
          color: #ffffff;
          border: none;
          padding: 0.6rem 1rem;
          border-radius: 4px;
          cursor: pointer;
          font-weight: bold;
          font-size: 0.85rem;
          transition: background-color 0.2s ease;
        }

        .newsletter-btn:hover {
          background-color: #008c94;
        }

        .app-links-container {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          margin-top: 1rem;
        }

        .app-btn {
          display: inline-flex;
          align-items: center;
          background-color: #2a2a2a;
          color: #ffffff;
          text-decoration: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          border: 1px solid #444444;
          transition: background-color 0.3s ease, border-color 0.3s ease;
        }

        .app-btn:hover {
          background-color: #333333;
          border-color: #00adb5;
        }

        .app-btn-text {
          display: flex;
          flex-direction: column;
          margin-left: 10px;
          text-align: left;
        }

        .app-btn-text span:first-child {
          font-size: 0.7rem;
          color: #aaaaaa;
          text-transform: uppercase;
        }

        .app-btn-text span:last-child {
          font-size: 0.95rem;
          font-weight: bold;
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 1.5rem auto 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.85rem;
          color: #888888;
        }

        .social-icons a {
          color: #888888;
          text-decoration: none;
          margin-left: 1rem;
          transition: color 0.3s ease;
        }

        .social-icons a:hover {
          color: #00adb5;
        }
      `}</style>

      {/* Footer Structure */}
      <footer className="footer-container">
        <div className="footer-grid">
          
          <div className="footer-section">
            <h1>Hari Spotjone</h1>
            <p>
              Your trusted online storefront providing high-quality consumer goods, 
              unmatched rates, and a seamless shopping transaction journey from checkout to delivery.
            </p>
          </div>

          {/* Connected Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/Aboutus">About Us</Link></li>
              <li><Link to="/Services">Services</Link></li>
              <li><Link to="/Contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Stay Updated</h3>
            <p>Subscribe to our newsletter to receive updates on sales and new product drops.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" className="newsletter-input" required />
              <button type="submit" className="newsletter-btn">Join</button>
            </form>
          </div>

          <div className="footer-section">
            <h3>Download Our App</h3>
            <p>Shop on the go! Scan or click below to install the Hari Shop mobile application.</p>
            <div className="app-links-container">
              <a href="https://google.com" target="_blank" rel="noreferrer" className="app-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#00adb5"><path d="M3,5.27V18.73L16.55,12L3,5.27M17.87,11.33L19.5,12.16L17.87,13L16.55,12L17.87,11.33Z"/></svg>
                <div className="app-btn-text"><span>Get it on</span><span>Google Play</span></div>
              </a>
              <a href="https://apple.com" target="_blank" rel="noreferrer" className="app-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#00adb5"><path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z"/></svg>
                <div className="app-btn-text"><span>Download on the</span><span>App Store</span></div>
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <div>&copy; {new Date().getFullYear()} Hari Shop. All rights reserved.</div>
          <div className="social-icons">
            <a href="#facebook">Facebook</a>
            <a href="#instagram">Instagram</a>
            <a href="#twitter">Twitter</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
