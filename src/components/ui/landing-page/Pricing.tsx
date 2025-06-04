// src/components/Pricing.tsx
import React, { useEffect } from 'react';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/pages/LandingPage/LandingPage.css';

interface Plan {
  name: string;
  price: string;
  period: string;
  features: { included: boolean; text: string }[];
  popular?: boolean;
  button: { text: string; primary: boolean };
}

const Pricing: React.FC = () => {
  const plans: Plan[] = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        { included: true, text: 'Basic Classroom Features' },
        { included: false, text: 'Auto MCQ Generator' },
        { included: false, text: 'Online Test Management' },
        { included: false, text: 'Research Hub' },
        { included: false, text: 'Learning Path Generation' },
      ],
      button: { text: 'Get Started Free', primary: false }
    },
    {
      name: 'Standard',
      price: '$25',
      period: 'per month',
      features: [
        { included: true, text: 'Basic Classroom Features' },
        { included: true, text: 'Auto MCQ Generator' },
        { included: true, text: 'Online Test Management' },
        { included: false, text: 'Research Hub' },
        { included: false, text: 'Learning Path Generation' },
      ],
      button: { text: 'Start Standard Plan', primary: false }
    },
    {
      name: 'Premium',
      price: '$49',
      period: 'per month',
      features: [
        { included: true, text: 'Basic Classroom Features' },
        { included: true, text: 'Auto MCQ Generator' },
        { included: true, text: 'Online Test Management' },
        { included: true, text: 'Research Hub' },
        { included: true, text: 'Learning Path Generation' },
      ],
      popular: true,
      button: { text: 'Go Premium', primary: true }
    }
  ];

  useEffect(() => {
    // Animation observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.pricing-card').forEach(card => {
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-header">
          <h2>Choose Your Plan</h2>
          <p>Start free and scale as you grow</p>
        </div>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div 
              className={`pricing-card ${plan.popular ? 'popular' : ''}`} 
              key={index}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <div className="pricing-header">
                <h3>{plan.name}</h3>
                <div className="price">{plan.price}</div>
                <div className="price-period">{plan.period}</div>
              </div>
              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <i 
                      className={`fas ${feature.included ? 'fa-check included' : 'fa-times not-included'}`}
                    ></i>
                    {feature.text}
                  </li>
                ))}
              </ul>
              <button className={`pricing-cta ${plan.button.primary ? 'primary' : 'secondary'}`}>
                {plan.button.text}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;