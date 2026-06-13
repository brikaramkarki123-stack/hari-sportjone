import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // तपाईंले यहाँ फर्म सबमिट गर्ने र ब्याकेन्डमा डेटा पठाउने कोड राख्न सक्नुहुन्छ
    alert(`Thank you ${formData.name}! Your inquiry about sports gear has been received.`);
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
  };

  return (
    <>
      {/* Inline CSS Styling */}
      <style>{`
        .contact-container {
          font-family: sans-serif;
          color: #333333;
          background-color: #f9f9f9;
          padding: 4rem 2rem;
          min-height: 100vh;
        }

        .contact-wrapper {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* Header Section */
        .contact-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .contact-header h1 {
          font-size: 2.5rem;
          color: #1a1a1a;
          margin-bottom: 1rem;
        }

        .contact-header h1::after {
          content: '';
          display: block;
          width: 60px;
          height: 3px;
          background-color: #00adb5;
          margin: 10px auto 0 auto;
        }

        .contact-header p {
          font-size: 1.1rem;
          color: #666666;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Main Layout Grid */
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 3rem;
        }

        /* Left Side: Info Cards */
        .info-section {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .info-card {
          background-color: #ffffff;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
          display: flex;
          align-items: flex-start;
          gap: 1rem;
        }

        .info-icon {
          font-size: 1.8rem;
          background-color: #e6f7f8;
          padding: 0.5rem;
          border-radius: 50%;
          line-height: 1;
        }

        .info-details h3 {
          margin: 0 0 0.4rem 0;
          font-size: 1.1rem;
          color: #1a1a1a;
        }

        .info-details p, .info-details a {
          margin: 0;
          font-size: 0.95rem;
          color: #666666;
          text-decoration: none;
          line-height: 1.5;
        }

        .info-details a:hover {
          color: #00adb5;
        }

        /* Right Side: Contact Form */
        .form-section {
          background-color: #ffffff;
          padding: 2.5rem;
          border-radius: 8px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
        }

        .form-section h2 {
          margin: 0 0 1.5rem 0;
          font-size: 1.5rem;
          color: #1a1a1a;
        }

        .form-group {
          margin-bottom: 1.25rem;
        }

        .form-group label {
          display: block;
          font-size: 0.9rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
          color: #444444;
        }

        .form-control {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #dddddd;
          border-radius: 4px;
          font-size: 0.95rem;
          box-sizing: border-box;
          transition: border-color 0.3s ease;
        }

        .form-control:focus {
          outline: none;
          border-color: #00adb5;
        }

        select.form-control {
          background-color: #ffffff;
        }

        textarea.form-control {
          resize: vertical;
          min-height: 120px;
        }

        .submit-btn {
          background-color: #00adb5;
          color: #ffffff;
          border: none;
          padding: 0.85rem 1.5rem;
          font-size: 1rem;
          font-weight: bold;
          border-radius: 4px;
          cursor: pointer;
          width: 100%;
          transition: background-color 0.2s ease;
        }

        .submit-btn:hover {
          background-color: #008c94;
        }
      `}</style>

      {/* Contact Page Structure */}
      <div className="contact-container">
        <div className="contact-wrapper">
          
          {/* Main Title Banner */}
          <header className="contact-header">
            <h1>Contact Us</h1>
            <p>Have questions about sports gear, bulk orders, or custom team jerseys? Get in touch with Hari Shop today!</p>
          </header>

          <div className="contact-grid">
            
            {/* Left Side: Shop Information Details */}
            <div className="info-section">
              
              {/* Address */}
              <div className="info-card">
                <div className="info-icon">📍</div>
                <div className="info-details">
                  <h3>Our Location</h3>
                  <p>Belbari-03, Morang, Koshi Province, Nepal</p>
                </div>
              </div>

              {/* Phone Contacts */}
              <div className="info-card">
                <div className="info-icon">📞</div>
                <div className="info-details">
                  <h3>Call or WhatsApp Us</h3>
                  <p><a href="tel:+9779800000000">+977 980-0000000</a></p>
                  <p><a href="tel:+977021000000">+977 021-000000 (Landline)</a></p>
                </div>
              </div>

              {/* Email */}
              <div className="info-card">
                <div className="info-icon">✉️</div>
                <div className="info-details">
                  <h3>Email Support</h3>
                  <p><a href="mailto:support@harishop.com">support@harishop.com</a></p>
                </div>
              </div>

              {/* Shop Timings */}
              <div className="info-card">
                <div className="info-icon">⏰</div>
                <div className="info-details">
                  <h3>Shop Hours</h3>
                  <p>Sunday - Friday: 8:00 AM - 7:00 PM</p>
                  <p style={{ color: '#d9534f', fontWeight: 'bold' }}>Saturday: Closed</p>
                </div>
              </div>

            </div>

            {/* Right Side: Interactive Inquiry Form */}
            <div className="form-section">
              <h2>Send Us a Message</h2>
              <form onSubmit={handleSubmit}>
                
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="form-control" 
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="form-control" 
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">What are you looking for?</label>
                  <select 
                    id="subject" 
                    className="form-control"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <path d="M3,5.27V18.73L16.55,12L3,5.27M17.87,11.33L19.5,12.16L17.87,13L16.55,12L17.87,11.33Z"/>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Football/Basketball Kits">Football/Basketball Kits</option>
                    <option value="Custom Jersey Printing">Custom Jersey Printing</option>
                    <option value="Bulk Sports Equipment Order">Bulk Team/School Orders</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea 
                    id="message" 
                    className="form-control" 
                    placeholder="Write your specifications or requirements here..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
