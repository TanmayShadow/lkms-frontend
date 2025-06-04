// src/components/CTASection.tsx
import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/pages/LandingPage/LandingPage.css';

const CTASection: React.FC = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <h2>Ready to Transform Your Teaching?</h2>
        <p>Join thousands of educators who are already using Khitikj LKMS to enhance their teaching experience</p>
        <div className="hero-buttons">
          <button className="btn-primary">
            <i className="fas fa-arrow-right"></i>
            Start Your Free Trial
          </button>
          <button className="btn-secondary">Contact Sales</button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;