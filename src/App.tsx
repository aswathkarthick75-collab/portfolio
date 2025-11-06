import React, { useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';

function App() {
  useEffect(() => {
    // Intersection Observer for ultra-smooth scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            // Add animation when entering viewport
            element.classList.remove('opacity-0', 'translate-y-20');
            element.classList.add('animate-slide-in');
            
            // Trigger smooth reveal
            setTimeout(() => {
              element.style.opacity = '1';
              element.style.transform = 'translateY(0)';
            }, 50);
          } else {
            // Smooth fade out when leaving viewport
            element.classList.remove('animate-slide-in');
            setTimeout(() => {
              element.classList.add('opacity-0', 'translate-y-20');
            }, 100);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      }
    );

    // Observe all sections except Hero
    const sections = document.querySelectorAll('section:not(#hero)');
    sections.forEach((section) => {
      const element = section as HTMLElement;
      element.classList.add('opacity-0', 'translate-y-20');
      element.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="App">
      <Header />
      <main className="relative">
        <section id="hero">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
