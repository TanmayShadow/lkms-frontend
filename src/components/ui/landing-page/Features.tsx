// src/components/Features.tsx
import React from 'react';

import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/pages/LandingPage/LandingPage.css';

interface Feature {
  icon: string;
  title: string;
  description: string;
  color?: string;
}

const Features: React.FC = () => {
  const features: Feature[] = [
    { icon: 'fas fa-users', title: 'Admin Management', description: 'Add/remove teachers and students with single or mass Excel upload capabilities' },
    { icon: 'fas fa-magic', title: 'Auto MCQ Generator', description: 'Generate MCQs automatically from PPT and PDF files using AI', color: '#8b5cf6' },
    { icon: 'fas fa-brain', title: 'AI Learning Paths', description: 'Personalized learning paths with curated free and paid courses', color: '#ec4899' },
    { icon: 'fas fa-microscope', title: 'Research Hub', description: 'AI-powered research paper discovery and analysis tool', color: '#14b8a6' },
    { icon: 'fas fa-clipboard-list', title: 'Online Test Management', description: 'Create, manage and conduct secure online tests with real-time monitoring', color: '#06b6d4' },
    { icon: 'fas fa-chart-line', title: 'Progress Analytics', description: 'Comprehensive student progress tracking and detailed report generation', color: '#10b981' },
    { icon: 'fas fa-graduation-cap', title: 'Classroom Management', description: 'Teachers and students can interact, share notes, tests, and collaborate seamlessly in a virtual classroom environment.', color: '#f59e0b' },
    { icon: 'fas fa-comments', title: 'Real-time Chat', description: 'Instant communication between teachers and students', color: '#ef4444' },
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <h2>Powerful Features for Modern Education</h2>
          <p>Everything you need to create, manage, and enhance learning experiences</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <i 
                className={`${feature.icon} feature-icon`} 
                style={{ color: feature.color || '#6366f1' }}
              ></i>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;