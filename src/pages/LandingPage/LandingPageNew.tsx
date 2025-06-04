import Navbar from '@/components/ui/landing-page/Navbar';
import React from 'react';
import styles from '@/pages/LandingPage/LandingPage.module.css';
import CTASection from '@/components/ui/landing-page/CTASection';
import Features from '@/components/ui/landing-page/Features';
import Footer from '@/components/ui/landing-page/Footer';
import Hero from '@/components/ui/landing-page/Hero';
import Pricing from '@/components/ui/landing-page/Pricing';
import Testimonials from '@/components/ui/landing-page/Testimonials';

import '@fortawesome/fontawesome-free/css/all.min.css';
import { Container } from '@mui/material';

export default function LandingPageNew() {
  return (
    <div className={styles.app}>
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}
