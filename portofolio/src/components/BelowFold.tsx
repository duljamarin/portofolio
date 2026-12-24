import React from 'react';
import TechMarquee from './TechMarquee';
import HowIBuild from './HowIBuild';
import Projects from './Projects';
import Books from './Books';
import Offer from './Offer';
import Mentoring from './Mentoring';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';

/**
 * Everything after the hero, loaded as its own chunk so the hero (the LCP)
 * paints before the heavier scroll sections are parsed.
 */
const BelowFold: React.FC = () => (
  <>
    <TechMarquee />
    <HowIBuild />
    <Projects />
    <Books />
    <Offer />
    <Mentoring />
    <About />
    <Contact />
    <Footer />
  </>
);

export default BelowFold;
