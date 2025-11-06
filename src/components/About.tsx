import { GraduationCap, Award } from 'lucide-react';
import { portfolioData } from '../mock';
import { Card } from './ui/card';
import GooeyOverlay from './GooeyOverlay';
import { useEffect, useRef, useState } from 'react';

const About = () => {
  const { personal, education, achievements } = portfolioData;
  const [isVisible, setIsVisible] = useState(true); // Start as visible
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set visible immediately for smoother experience
    setIsVisible(true);
  }, []);

  return (
    <>
      <GooeyOverlay />
      <section id="about" className="py-20 px-6 bg-transparent relative" style={{ minHeight: '150vh' }}>
      <div 
        ref={contentRef}
        className="max-w-7xl mx-auto"
        style={{ 
          position: 'relative', 
          zIndex: 1000,
          opacity: isVisible ? 1 : 0.3,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          willChange: 'opacity, transform'
        }}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Bio */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Who I Am</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {personal.bio}
              </p>
            </div>

            {/* Education Card */}
            <Card className="p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <GraduationCap className="text-primary" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-foreground text-lg mb-1">{education.degree}</h4>
                  <p className="text-muted-foreground font-medium mb-1">{education.field}</p>
                  <p className="text-muted-foreground text-sm mb-1">{education.institution}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-muted-foreground/70 text-sm">{education.duration}</span>
                    <span className="text-muted-foreground/70 text-sm">{education.location}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Award className="text-primary" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Key Achievements</h3>
            </div>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <Card
                  key={index}
                  className="p-5 border-l-4 border-l-primary/60 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start space-x-3">
                    <div className="mt-1">
                      <div className="w-2 h-2 bg-primary/60 rounded-full"></div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{achievement}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
        </div>
      </section>
    </>
  );
};export default About;
