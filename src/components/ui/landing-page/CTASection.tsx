// src/components/CTASection.tsx
import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/pages/LandingPage/LandingPage.css';
import { useNavigate } from 'react-router-dom';

const CTASection: React.FC = () => {
  const navigate = useNavigate();
  const navigateToRegister = ()=>{
    navigate("/register");
  }
  return (
    <section className="cta-section">
      <div className="container">
        <h2>Ready to Transform Your Teaching?</h2>
        <p>Join thousands of educators who are already using Khitikj LKMS to enhance their teaching experience</p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={()=>navigateToRegister()}>
            <i className="fas fa-arrow-right"></i>
            Start Your Free Trial
          </button>
            <button
            className="btn-secondary"
            onClick={() => window.location.href = "mailto:noreply@khitikjedu.com"}
            >
            Contact Sales
            </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;