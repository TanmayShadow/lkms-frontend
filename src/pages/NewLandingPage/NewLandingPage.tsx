import React from 'react';
import Navbar from '@/components/ui/landing-page/Navbar';
import Hero from '@/components/ui/landing-page/Hero';
import Features from '@/components/ui/landing-page/Features';
import Pricing from '@/components/ui/landing-page/Pricing';
import Testimonial from '@/components/ui/landing-page/Testimonials';
import CTASection from '@/components/ui/landing-page/CTASection';
import Footer from '@/components/ui/landing-page/Footer';

export default function NewLandingPage() {
    return (
        <div style={{ padding:0 }}>
            <Navbar/>
            <Hero/>
            <Features/>
            {/* <Pricing/> */}
            <Testimonial/>
            <CTASection/>
            <Footer/>
        </div>
    );
}