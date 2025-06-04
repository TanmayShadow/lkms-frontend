// src/components/Footer.tsx
import React from 'react';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/pages/LandingPage/LandingPage.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
            <div className="footerBrand">
            <h3 className="footerBrandTitle">KshitijEdu</h3>
            <p className="footerBrandDesc"></p>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Pricing</a>
              <a href="#">API</a>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
            </div>
            <div className="footer-column">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Documentation</a>
              <a href="#">Community</a>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Security</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 KshitijEdu.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;