import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <>
      {/* Inline CSS Styling */}
      <style>{`
        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #611edd;
          padding: 1rem 2rem;
          font-family: sans-serif;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }

        .shop-brand {
          color: #151616;
          font-size: 1.3rem;
          font-weight: bold;
          text-decoration: none;
        }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 1.5rem;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
          color: #ffffff;
          text-decoration: none;
          font-size: 1rem;
          transition: color 0.3s ease;
        }

        .nav-links a:hover {
          color: #13dde7;
        }
      `}</style>

      {/* Navbar Structure */}
      <nav className="navbar-container">
        {/* Left Side Shop Name linked to Home */}
        <Link to="/" className="shop-brand">
          Hari sportjone
        </Link>

        {/* Right Side Links connected to App.js Routes */}
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/Aboutus">About Us</Link></li>
          <li><Link to="/Services">Services</Link></li>
          <li><Link to="/Contact">Contact Us</Link></li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
