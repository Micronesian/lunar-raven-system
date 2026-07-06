import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroCollegeShowcase from '../components/HeroCollegeShowcase';
import AboutCollegeSection from '../components/AboutCollegeSection';
import CoursesOfferedGrid from '../components/CoursesOfferedGrid';
import CollegeFeaturesHighlights from '../components/CollegeFeaturesHighlights';
import ContactInfoSection from '../components/ContactInfoSection';

export default function Home() {
  return (
    <div
      className="min-h-screen"
      style={{
        fontFamily: '"Notion Sans", Inter, Roboto, Arial, sans-serif',
        backgroundColor: '#ffffff',
      }}
    >
      <Header />

      <main>
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <HeroCollegeShowcase />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <AboutCollegeSection />
        </motion.section>

        <motion.section
          id="courses"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <CoursesOfferedGrid />
        </motion.section>

        <motion.section
          id="features"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <CollegeFeaturesHighlights />
        </motion.section>

        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <ContactInfoSection />
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}
