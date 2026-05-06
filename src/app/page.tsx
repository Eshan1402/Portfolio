'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import AnimatedBackground from '@/components/AnimatedBackground';
const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false });
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TechTicker from '@/components/TechTicker';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader />}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Global animated particle background — fixed, behind everything */}
          <AnimatedBackground />
          {/* 3D wireframe objects — scroll-parallax, fixed overlay */}
          <Scene3D />

          <CustomCursor />
          <Navbar />

          <main style={{ position: 'relative', zIndex: 1 }} className="flex flex-col gap-24 lg:gap-32">
            <HeroSection />
            {/* Tech ticker sits between hero and about */}
            <TechTicker />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
