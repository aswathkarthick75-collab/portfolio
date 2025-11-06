import { Github, Linkedin, Mail, MapPin, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../mock';
import { useState, useEffect } from 'react';

const Hero = () => {
  const { personal } = portfolioData;
  const [currentText, setCurrentText] = useState(0);
  const texts = ['UI/UX\nDESIGNER', 'FULLSTACK\nDEVELOPER'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 4000); // Change every 4 seconds (allows time for fade out and fade in)

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openLink = (url: string) => {
    window.open(`https://${url}`, '_blank');
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 bg-[#f4f1ee] relative overflow-hidden">
      {/* Background animated text with perspective warp */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {texts.map((text, index) => (
          <div
            key={index}
            className="absolute transition-opacity duration-700 ease-in-out"
            style={{
              opacity: currentText === index ? 0.3 : 0,
              transitionDelay: currentText === index ? '200ms' : '0ms',
              perspective: '400px',
              perspectiveOrigin: 'center center'
            }}
          >
            <h1
              className="text-[5rem] md:text-[7rem] lg:text-[9rem] font-black leading-none select-none text-center whitespace-pre-line"
              style={{
                color: '#c89563',
                transform: 'rotateX(35deg) rotateZ(-2deg) scaleY(0.6)',
                transformStyle: 'preserve-3d',
                letterSpacing: '0.05em',
                textShadow: `
                  0 5px 10px rgba(0, 0, 0, 0.2),
                  0 10px 20px rgba(0, 0, 0, 0.15),
                  0 15px 30px rgba(0, 0, 0, 0.1),
                  0 20px 40px rgba(0, 0, 0, 0.08)
                `
              }}
            >
              {text}
            </h1>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Top left */}
        <div className="absolute top-0 left-0 space-y-2 max-w-xs">
        </div>

        {/* Top right */}
        <div className="absolute top-0 right-0">
        </div>

        {/* Center - Portrait */}
        <div className="flex justify-center items-center min-h-[600px]">
          <img
            src="/images/profile.png"
            alt={personal.name}
            className="w-[300px] md:w-[400px] lg:w-[500px] h-auto object-contain relative z-20"
            style={{
              filter: 'drop-shadow(-20px 30px 40px rgba(0, 0, 0, 0.5)) drop-shadow(-10px 15px 20px rgba(0, 0, 0, 0.3))'
            }}
          />
        </div>

        {/* Bottom left - Department */}
        <div className="absolute bottom-0 left-0 space-y-1">
          <p className="text-[#d29a63] uppercase text-lg font-bold">INFORMATICS</p>
          <p className="text-[#a4713a] uppercase tracking-[0.3em] text-base">ENGINEERING</p>
        </div>

        {/* Bottom right - Name */}
        <div className="absolute bottom-0 right-0 text-right space-y-1">
          <p className="text-[#d29a63] uppercase text-lg font-bold tracking-[0.3em]">ASWATH S</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
