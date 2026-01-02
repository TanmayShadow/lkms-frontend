// src/components/Hero.tsx
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/pages/LandingPage/LandingPage.css';

import style from '@/pages/LandingPage/LandingPage.module.css';

const Hero: React.FC = () => {
    const navigate = useNavigate();
  React.useEffect(() => {
          // Smooth scroll for anchor links
          const handleAnchorClick = (e: Event) => {
              e.preventDefault();
              const targetId = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
              if (targetId) {
                  const target = document.querySelector(targetId);
                  if (target) {
                      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
              }
          };
  
          const anchors = document.querySelectorAll('a[href^="#"]');
          anchors.forEach(anchor => {
              anchor.addEventListener('click', handleAnchorClick);
          });
  
          // Navbar background change on scroll
          const handleScroll = () => {
              const navbar = document.querySelector(`.${style.navbar}`) as HTMLElement;
              if (navbar) {
                  if (window.scrollY > 50) {
                      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                  } else {
                      navbar.style.background = 'rgba(255, 255, 255, 0.1)';
                      navbar.style.boxShadow = 'none';
                  }
              }
          };
  
          window.addEventListener('scroll', handleScroll);
  
          // Animation on scroll for navbar
          const observerOptions = {
              threshold: 0.1,
              rootMargin: '0px 0px -50px 0px'
          };
  
          const navbar = document.querySelector(`.${style.navbar}`);
          const observer = new IntersectionObserver(entries => {
              entries.forEach(entry => {
                  if (entry.isIntersecting) {
                      entry.target.classList.add('animate-fade-in');
                  }
              });
          }, observerOptions);
  
          if (navbar) {
              observer.observe(navbar);
          }
  
          return () => {
              anchors.forEach(anchor => {
                  anchor.removeEventListener('click', handleAnchorClick);
              });
              window.removeEventListener('scroll', handleScroll);
              if (navbar) {
                  observer.unobserve(navbar);
              }
          };
      }, []);

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content animate-fade-in">
          <h1>Transform Education with <span className="highlight">AI-Powered</span> Learning</h1>
          <p>Khitikj LKMS - The complete learning management solution with AI-driven features for modern education</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={()=>{navigate("/register")}}>
              <i className="fas fa-play"></i>
              Start Free Trial
            </button>
            {/* <button className="btn-secondary">Watch Demo</button> */}
          </div>
        </div>
        {/* <div className="hero-stats animate-fade-in">
          <i className="fas fa-graduation-cap"></i>
          <h3>50,000+</h3>
          <p>Students Already Learning</p>
        </div> */}
        <div className="hero-stats animate-fade-in">
          <i className="fas fa-graduation-cap"></i>
          <h3>Join Us to Evolve the Future</h3>
          {/* <p>Empowering students and educators through AI-driven learning, feedback, and growth.</p> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;