import React from 'react';

const Home = () => {
  return (
    <>
      {/* Inline CSS Styling */}
      <style>{`
        .home-container {
          font-family: sans-serif;
          color: #242323;
          margin: 0;
          padding: 0;
          background-color: #f9f9f9;
        }

        /* Hero Banner Section */
        .hero-section {
          position: relative;
          width: 100%;
          height: 450px;
          background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
                            url('https://unsplash.com');
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: #fcf6f6;
          text-align: center;
          padding: 0 1rem;
        }

        .hero-section h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          letter-spacing: 1px;
        }

        .hero-section p {
          font-size: 1.2rem;
          max-width: 600px;
          line-height: 1.6;
        }

        /* Content Section */
        .content-section {
          max-width: 1000px;
          margin: 4rem auto;
          padding: 0 2rem;
          text-align: center;
        }

        .content-section h2 {
          font-size: 2rem;
          color: #131212;
          margin-bottom: 1.5rem;
          position: relative;
        }

        .content-section h2::after {
          content: '';
          display: block;
          width: 50px;
          height: 3px;
          background-color: #00adb5;
          margin: 10px auto 0 auto;
        }

        .shop-description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #111111;
          margin-bottom: 3rem;
        }

        /* Features Grid */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          background: #ffffff;
          padding: 2rem;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          transition: transform 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
        }

        .feature-card h3 {
          color: #00adb5;
          margin-bottom: 1rem;
        }

        .feature-card p {
          font-size: 0.95rem;
          color: #5f5d5d;
          line-height: 1.5;
        }
      `}</style>

      {/* Home Page Structure */}
      <div className="home-container">
        
        {/* Hero Image Banner */}
        <header className="hero-section">
          <h1>Welcome to Hari Shop</h1>
          <p>Your one-stop destination for premium quality products and an exceptional shopping experience tailored just for you.</p>
        </header>

        {/* Description Section */}
        <main className="content-section">
          <h2>About Our Shop</h2>
          <p className="shop-description">
            Founded with a passion for excellence, Hari Shop brings you a curated collection of top-tier goods. 
            We bridge the gap between quality and affordability, ensuring that every visit leaves you satisfied. 
            Whether you are searching for everyday essentials or something unique, our dedicated team is here 
            to help you find exactly what you need.
          </p>

          {/* Highlights Grid */}
          <div className="features-grid">
            <div className="feature-card">
              <h3>Premium Quality</h3>
              <p>We handpick every item in our inventory to guarantee maximum durability and total satisfaction.</p>
            </div>
            <div className="feature-card">
              <h3>Fast Delivery</h3>
              <p>Get your favorite products delivered safely and straight to your doorstep without any hassle.</p>
            </div>
            <div className="feature-card">
              <h3>24/7 Support</h3>
              <p>Our friendly customer support experts are always available to help answer your questions.</p>
            </div>
          </div>
        </main>

      </div>
    </>
  );
};

export default Home;
