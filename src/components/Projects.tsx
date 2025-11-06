import { useState } from 'react';
import { Layers, ExternalLink } from 'lucide-react';
import { portfolioData } from '../mock';
import { Card } from './ui/card';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from './ui/dialog';
import { Badge } from './ui/badge';

const Projects = () => {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Showcase of my recent work and personal projects
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setFilter(category)}
              variant={filter === category ? 'default' : 'outline'}
              className={`${
                filter === category
                  ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                  : 'border-border hover:border-primary hover:text-primary'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <Dialog key={project.id} onOpenChange={(isOpen) => !isOpen && setSelectedProject(null)}>
              <DialogTrigger asChild>
                <Card
                  onClick={() => setSelectedProject(project)}
                  className="group overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  {/* Project Header with Icon */}
                  <div className="p-6 bg-primary text-primary-foreground">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-3 bg-background/20 backdrop-blur-sm rounded-lg">
                        <Layers size={28} />
                      </div>
                      <span className="px-3 py-1 bg-background/30 backdrop-blur-sm rounded-full text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
                  </div>

                  {/* Project Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-muted-foreground leading-relaxed h-20 overflow-hidden">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech, index) => (
                          <Badge key={index} variant="secondary">{tech}</Badge>
                        ))}
                        {project.technologies.length > 4 && (
                          <Badge variant="outline">+{project.technologies.length - 4} more</Badge>
                        )}
                      </div>
                    </div>

                    {/* View Details Button */}
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors"
                    >
                      View Details
                      <ExternalLink className="ml-2" size={16} />
                    </Button>
                  </div>
                </Card>
              </DialogTrigger>
              {selectedProject && selectedProject.id === project.id && (
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">{selectedProject.name}</DialogTitle>
                    <DialogDescription>
                      {selectedProject.category}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4 space-y-4">
                    <div className="h-48 bg-muted rounded-lg mb-4">
                      {/* Placeholder for an image if available */}
                      <img src={selectedProject.imageUrl || `https://via.placeholder.com/550x200?text=${selectedProject.name}`} alt={selectedProject.name} className="w-full h-full object-cover rounded-lg"/>
                    </div>
                    <p className="text-muted-foreground">{selectedProject.description}</p>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech, index) => (
                          <Badge key={index} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button type="button" variant="secondary">
                        Close
                      </Button>
                    </DialogClose>
                    <a href={selectedProject.liveUrl || '#'} target="_blank" rel="noopener noreferrer">
                      <Button>
                        Live Demo <ExternalLink className="ml-2" size={16} />
                      </Button>
                    </a>
                  </DialogFooter>
                </DialogContent>
              )}
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
