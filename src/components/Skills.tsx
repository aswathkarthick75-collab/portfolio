import { Palette, Code, Wrench, Languages, LucideIcon } from 'lucide-react';
import { portfolioData } from '../mock';
import { Card } from './ui/card';

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
  color: 'blue' | 'teal' | 'indigo' | 'cyan';
}

interface ColorClasses {
  bg: string;
  text: string;
  border: string;
  badge: string;
}

const Skills = () => {
  const { skills } = portfolioData;

  const skillCategories: SkillCategory[] = [
    {
      title: 'Design Skills',
      icon: Palette,
      skills: skills.design,
      color: 'blue'
    },
    {
      title: 'Development',
      icon: Code,
      skills: skills.development,
      color: 'teal'
    },
    {
      title: 'Tools & Technologies',
      icon: Wrench,
      skills: skills.tools,
      color: 'indigo'
    },
    {
      title: 'Languages',
      icon: Languages,
      skills: skills.languages,
      color: 'cyan'
    }
  ];

  const getColorClasses = (color: SkillCategory['color']): ColorClasses => {
    const colors: Record<SkillCategory['color'], ColorClasses> = {
      blue: { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary', badge: 'bg-primary/5 text-primary' },
      teal: { bg: 'bg-primary/20', text: 'text-primary', border: 'border-primary/70', badge: 'bg-primary/10 text-primary' },
      indigo: { bg: 'bg-primary/15', text: 'text-primary', border: 'border-primary/80', badge: 'bg-primary/8 text-primary' },
      cyan: { bg: 'bg-primary/25', text: 'text-primary', border: 'border-primary/60', badge: 'bg-primary/12 text-primary' }
    };
    return colors[color];
  };

  return (
    <section id="skills" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for creating exceptional digital experiences
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => {
            const colors = getColorClasses(category.color);
            const Icon = category.icon;
            
            return (
              <Card
                key={index}
                className={`p-6 border-t-4 ${colors.border} hover:shadow-xl transition-shadow`}
              >
                <div className="space-y-4">
                  <div className={`p-3 ${colors.bg} rounded-lg w-fit`}>
                    <Icon className={colors.text} size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className={`px-3 py-1 ${colors.badge} rounded-full text-sm font-medium`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
