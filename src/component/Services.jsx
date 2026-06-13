import React from 'react';

const Services = () => {
  // Array holding distinct storefront services and amenities
  const shopServices = [
    {
      id: 1,
      title: 'Free Delivery to Belbari',
      icon: '🚚',
      description: 'Enjoy 100% free home shipping anywhere within Belbari with zero minimum purchase required.'
    },
    {
      id: 2,
      title: 'Pan-Nepal Shopping',
      icon: '✈️',
      description: 'Fast, secure, and reliable doorstep courier delivery to major towns and cities across Nepal.'
    },
    {
      id: 3,
      title: 'Premium Quality Check',
      icon: '⭐',
      description: 'Every sports kit, football, and basketball undergoes strict inspections before being dispatched.'
    },
    {
      id: 4,
      title: 'Secure Payments',
      icon: '💳',
      description: 'Convenient shopping using Cash on Delivery (COD), eSewa, Khalti, or direct mobile banking transfers.'
    },
    {
      id: 5,
      title: '7-Day Easy Exchange',
      icon: '🔄',
      description: 'Wrong uniform size? Return or replace your product within seven days for a worry-free fit.'
    },
    {
      id: 6,
      title: 'Custom Team Prints',
      icon: '👕',
      description: 'Get personalized names, custom squad numbers, and sponsor logos printed on your training kits.'
    }
  ];

  return (
    <>
      {/* Inline CSS Styling */}
      <style>{`
        .services-container {
          font-family: sans-serif;
          color: #333333;
          background-color: #f9f9f9;
          padding: 4rem 2rem;
          min-height: 100vh;
        }

        .services-wrapper {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Section Heading */
        .services-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .services-header h1 {
          font-size: 2.5rem;
          color: #1a1a1a;
          margin-bottom: 1rem;
        }

        .services-header h1::after {
          content: '';
          display: block;
          width: 60px;
          height: 3px;
          background-color: #00adb5;
          margin: 10px auto 0 auto;
        }

        .services-intro {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #666666;
          max-width: 700px;
          margin: 0 auto;
        }

        /* Responsive Layout Grid */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        /* Interactive Service Cards */
        .service-card {
          background-color: #ffffff;
          padding: 2.5rem 2rem;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border-top: 4px solid transparent;
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          border-top-color: #00adb5;
        }

        /* Icon Container styling */
        .service-icon {
          font-size: 3rem;
          margin-bottom: 1.2rem;
          display: inline-block;
        }

        .service-card h3 {
          font-size: 1.4rem;
          color: #1a1a1a;
          margin: 0 0 0.8rem 0;
        }

        .service-card p {
          font-size: 0.95rem;
          color: #666666;
          line-height: 1.6;
          margin: 0;
        }
      `}</style>

      {/* Services Component View */}
      <div className="services-container">
        <div className="services-wrapper">
          
          {/* Main Introduction Headers */}
          <header className="services-header">
            <h1>Our Services</h1>
            <p className="services-intro">
              At Hari Shop, we go beyond retail by offering top-tier customer services, flexible localized fulfillment setups, and high-quality utility standards.
            </p>
          </header>

          {/* Grid of Storefront Services */}
          <main className="services-grid">
            {shopServices.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon" aria-hidden="true">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </main>

        </div>
      </div>
    </>
  );
};

export default Services;
