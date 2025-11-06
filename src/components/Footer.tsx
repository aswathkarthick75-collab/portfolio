import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { portfolioData } from '../mock';

const Footer = () => {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  const openLink = (url: string) => {
    window.open(`https://${url}`, '_blank');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-foreground text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <button
              onClick={scrollToTop}
              className="text-2xl font-bold hover:text-blue-400 transition-colors"
            >
              {personal.name}
            </button>
            <p className="text-muted-foreground/70">
              {personal.title}
            </p>
            <p className="text-muted-foreground/70 text-sm">
              Building beautiful and functional digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(link.toLowerCase());
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-muted-foreground/70 hover:text-blue-400 transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Connect With Me</h4>
            <div className="flex space-x-4">
              <button
                onClick={() => openLink(personal.github)}
                className="p-3 bg-gray-800 hover:bg-primary rounded-lg transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </button>
              <button
                onClick={() => openLink(personal.linkedin)}
                className="p-3 bg-gray-800 hover:bg-primary rounded-lg transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </button>
              <button
                onClick={() => window.location.href = `mailto:${personal.email}`}
                className="p-3 bg-gray-800 hover:bg-primary rounded-lg transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </button>
            </div>
            <div className="mt-4">
              <a
                href={`mailto:${personal.email}`}
                className="text-muted-foreground/70 hover:text-blue-400 transition-colors text-sm"
              >
                {personal.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground/70 text-sm flex items-center space-x-2">
              <span>© {currentYear} {personal.name}. All rights reserved.</span>
            </p>
            <p className="text-muted-foreground/70 text-sm flex items-center space-x-2">
              <span>Made with</span>
              <Heart className="text-red-500" size={16} fill="currentColor" />
              <span>and React</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
