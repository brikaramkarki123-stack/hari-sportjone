import React from 'react';

const Aboutus = () => {
  // Array holding product inventory category placeholders
  const sportsCategories = [
    {
      id: 1,
      title: 'Premium Playing Kits',
      imagePlaceholder: 'src/assets/suman.jpg',
      description: 'High-quality, breathable, and sweat-wicking team jerseys, shorts, and custom sports uniforms.'
    },
    {
      id: 2,
      title: 'Match-Grade Footballs',
      imagePlaceholder: 'src/assets/hari.jpg',
      description: 'Aerodynamic and high-durability training and official match balls engineered for absolute performance.'
    },
    {
      id: 3,
      title: 'Pro Basketball Equipment',
      imagePlaceholder: 'src/assets/download11.jpg',
      description: 'Deep-channel composite leather basketballs, premium nets, rims, and training gear for all court types.'
    },
    {
      id: 4,
      title: 'All Sports Gear & Fitness Accessories',
      imagePlaceholder: 'src/assets/22.jpg',
      description: 'Cricket bats, badminton rackets, protective gym equipment, resistance bands, and athletic supports.'
    }
  ];

  return (
    <>
      {/* Inline CSS Styling */}
      <style>{`
        .about-page {
          font-family: sans-serif;
          color: #333333;
          background-color: #f9f9f9;
          padding: 4rem 2rem;
          min-height: 100vh;
        }

        .about-wrapper {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* 1. Intro Section Layout */
        .intro-section {
          display: flex;
          align-items: center;
          gap: 3rem;
          margin-bottom: 5rem;
          flex-wrap: wrap;
        }

        .intro-text {
          flex: 1;
          min-width: 320px;
        }

        .intro-text h2 {
          color: #00adb5;
          font-size: 1.2rem;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: bold;
        }

        .intro-text h1 {
          font-size: 2.8rem;
          color: #1a1a1a;
          margin: 0 0 1.5rem 0;
        }

        .intro-text p {
          font-size: 1.05rem;
          line-height: 1.8;
          color: #555555;
          margin-bottom: 1.5rem;
        }

        /* Dedicated Main Photo Box Placement */
        .intro-image-box {
          flex: 1;
          min-width: 320px;
          height: 400px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          background-color: #e0e0e0;
        }

        .intro-image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* 2. Highlights & Metric Badges */
        .stats-grid {
          background-color: #1a1a1a;
          color: #ffffff;
          padding: 3rem;
          border-radius: 12px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2rem;
          text-align: center;
          margin-bottom: 5rem;
        }

        .stat-box h3 {
          font-size: 2.5rem;
          color: #00adb5;
          margin: 0 0 0.5rem 0;
        }

        .stat-box p {
          font-size: 1.05rem;
          color: #cccccc;
          margin: 0;
        }

        /* 3. Products Categories Header */
        .grid-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .grid-header h2 {
          font-size: 2.4rem;
          color: #1a1a1a;
          margin-bottom: 0.5rem;
        }

        .grid-header h2::after {
          content: '';
          display: block;
          width: 60px;
          height: 3px;
          background-color: #00adb5;
          margin: 12px auto 0 auto;
        }

        .grid-header p {
          color: #666666;
          font-size: 1.1rem;
        }

        /* 4. Product Gallery Inventory Grid */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 2rem;
        }

        .product-card {
          background-color: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0,0,0,0.04);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
        }

        /* Individual Compulsory Photo Container Slot */
        .card-img-slot {
          width: 100%;
          height: 230px;
          overflow: hidden;
          background-color: #eeeeee;
        }

        .card-img-slot img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .card-img-slot img {
          transform: scale(1.06);
        }

        .card-content {
          padding: 1.5rem;
        }

        .card-content h3 {
          font-size: 1.3rem;
          color: #1a1a1a;
          margin: 0 0 0.6rem 0;
        }

        .card-content p {
          font-size: 0.95rem;
          color: #666666;
          line-height: 1.6;
          margin: 0;
        }
      `}</style>

      {/* About Us Component Body */}
      <div className="about-page">
        <div className="about-wrapper">
          
          {/* Section 1: Intro Story & Showcase Image */}
          <section className="intro-section">
            <div className="intro-text">
              <h2>Who We Are</h2>
              <h1>Fueling Your Athletic Passion</h1>
              <p>
                Welcome to <strong>Hari Shop</strong>, your ultimate all-in-one sports store. 
                Our mission is to empower local athletes, clubs, schools, and fitness enthusiasts by delivering 
                world-class sporting apparel, protective gear, and accessories at accessible prices.
              </p>
              <p>
                We believe that premium quality materials elevate peak performance. That is why we source strictly 
                vetted equipment—ranging from customized team playing uniforms to high-end match footballs and training items. 
                Whether you are step-training on weekends or competing in high-intensity regional tournaments, we have you covered.
              </p>
            </div>
            
            {/* Primary Main Photo Placeholder Box */}
            <div className="intro-image-box">
              <img 
                src="src/assets/download (1).jpg" 
                alt="Hari Sports Store Showcase" 
              />
            </div>
          </section>

          {/* Section 2: Storefront Value Performance Counters */}
          <section className="stats-grid">
            <div className="stat-box">
              <h3>100%</h3>
              <p>Authentic Brands</p>
            </div>
            <div className="stat-box">
              <h3>500+</h3>
              <p>Athletes Supported</p>
            </div>
            <div className="stat-box">
              <h3>Belbari</h3>
              <p>Free Local Delivery</p>
            </div>
            <div className="stat-box">
              <h3>Custom</h3>
              <p>Jersey Printing</p>
            </div>
          </section>

          {/* Section 3: Catalog Offerings Layout (With Compulsory Photo Slots) */}
          <section>
            <header className="grid-header">
              <h2>What We Specialize In</h2>
              <p>Explore our premium-tier categories crafted to help athletes lock in their targets</p>
            </header>

            <main className="products-grid">
              {sportsCategories.map((item) => (
                <div key={item.id} className="product-card">
                  
                  {/* Mandatory Category Photo Box */}
                  <div className="card-img-slot">
                    <img src={item.imagePlaceholder} alt={item.title} />
                  </div>
                  
                  {/* Category Details Text */}
                  <div className="card-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                </div>
              ))}
            </main>
          </section>

        </div>
      </div>
    </>
  );
};

export default Aboutus;
