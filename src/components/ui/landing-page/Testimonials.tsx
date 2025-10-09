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
      initials: 'KR',
      name: 'Dr. K. Rajeswari',
      position: 'Professor, PCCOE',
      text: '"The analytics and AI assistance in Khitikj help me monitor student progress efficiently. It’s an invaluable teaching aid."'
    },
    {
      initials: 'TS',
      name: 'Tanmay Shindkar',
      position: 'Student, PCCOE',
      text: '"Khitikj provides instant feedback based on my test scores, making it easy to track my progress. The AI-generated insights really help me improve after every attempt."'
    },
    {
      initials: 'AP',
      name: 'Mrudul Ahirao',
      position: 'Student, PCCOE',
      text: '"The chat feature in Khitikj makes it super easy to connect with teachers, and the learning path generator guides me to free, high-quality resources from across the internet."'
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