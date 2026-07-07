import React from 'react';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { Code2, ExternalLink } from 'lucide-react';
import visionProImage from '../assets/vision-pro-new.jpg';

const projects = [
  {
    id: 1,
    title: "AI Summary Pro",
    description: "AI-powered text summarization application using NLP that converts lengthy articles into concise summaries.",
    tech: ["React", "Python", "NLP", "Tailwind CSS"],
    liveLink: "#",
    githubLink: "https://github.com/NitheeshChandrakumar/AI-Summary-Pro",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    title: "Vision pro",
    description: "Vision Pro is a modern frontend development project built using Vite and JavaScript. It features a clean architecture designed for optimized web performance and sleek user interface rendering.",
    tech: ["React", "Tailwind CSS", "GSAP"],
    liveLink: "https://vision-pro.netlify.app/",
    githubLink: "https://github.com/NitheeshChandrakumar/Visio-pro-",
    image: visionProImage,
  }
];

const defaultOptions = {
  reverse: false,
  max: 15,
  perspective: 1000,
  scale: 1.02,
  speed: 1000,
  transition: true,
  axis: null,
  reset: true,
  easing: "cubic-bezier(.03,.98,.52,.99)",
}

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">Featured Projects</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <Tilt options={defaultOptions} className="h-full">
                <div className="glass-card h-full flex flex-col overflow-hidden group">
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-accent/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-secondary transition-colors">{project.title}</h3>
                    <p className="text-white/60 mb-6 flex-1 line-clamp-3 leading-relaxed">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map(tech => (
                        <span key={tech} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-white/80">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 mt-auto">
                      <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-white hover:text-secondary transition-colors">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                      <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-white hover:text-accent transition-colors">
                        <Code2 className="w-4 h-4" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
