import { useEffect } from 'react';
import { animate, inView, stagger } from 'motion';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';

const easeOut = [0.22, 1, 0.36, 1];

export default function App() {
  useEffect(() => {
    // Scroll reveal, powered by Motion
    const stopInView = inView('.reveal', ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0)'] },
        { duration: 0.65, easing: easeOut }
      );
    }, { amount: 0.08 });

    // Hero entrance stagger, powered by Motion
    const heroAnim = animate(
      '.hero-content > *',
      { opacity: [0, 1], transform: ['translateY(24px)', 'translateY(0)'] },
      { delay: stagger(0.1), duration: 0.6, easing: easeOut }
    );

    return () => {
      stopInView();
      heroAnim.stop();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
