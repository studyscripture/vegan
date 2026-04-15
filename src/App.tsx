import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Journey from './sections/Journey';
import Expertise from './sections/Expertise';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

import './index.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Configure ScrollTrigger defaults
    ScrollTrigger.defaults({
      toggleActions: 'play none none none',
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      // Clean up all ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="bg-black min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Journey />
        <Expertise />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
