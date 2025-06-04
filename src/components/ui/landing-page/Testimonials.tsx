// src/components/Testimonials.tsx
import React from 'react';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/pages/LandingPage/LandingPage.css';

interface Testimonial {
  initials: string;
  name: string;
  position: string;
  text: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      initials: 'SJ',
      name: 'Dr. Sarah Johnson',
      position: 'Professor, MIT',
      text: '"Khitikj has revolutionized how I manage my classes. The AI features save me hours every week."'
    },
    {
      initials: 'MC',
      name: 'Michael Chen',
      position: 'High School Teacher',
      text: '"The automatic MCQ generation is incredible. My students love the interactive features."'
    },
    {
      initials: 'EW',
      name: 'Emma Williams',
      position: 'University Administrator',
      text: '"Managing multiple classrooms has never been easier. The analytics are outstanding."'
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>Loved by Educators Worldwide</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-header">
                <div className="avatar">{testimonial.initials}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.position}</p>
                </div>
              </div>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star"></i>
                ))}
              </div>
              <div className="testimonial-text">
                {testimonial.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;