import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ArrowRight, ExternalLink, Code, Cpu, Layers, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE, ABOUT_TEXT, SKILLS, EXPERIENCE, PROJECTS } from './constants';
import { ZoomParallax } from './components/ui/zoom-parallax';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Native CSS scroll-smooth is enabled in index.html

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const parallaxImages = [
    {
        src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1280&h=720&fit=crop',
        alt: 'Coding Code',
    },
    {
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1280&h=720&fit=crop',
        alt: 'AI Chip Technology',
    },
    {
        src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=800&fit=crop',
        alt: 'Cybersecurity Lock',
    },
    {
        src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1280&h=720&fit=crop',
        alt: 'Matrix Code',
    },
    {
        src: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=800&fit=crop',
        alt: 'AI Abstract',
    },
    {
        src: 'https://images.unsplash.com/photo-1531297461136-82lw85d2?w=1280&h=720&fit=crop',
        alt: 'Server Room',
    },
    {
        src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1280&h=720&fit=crop',
        alt: 'Global Network',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-dark-bg selection:bg-blue-500/30 selection:text-blue-200">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-glow to-primary-DEFAULT">
                Zaid.dev
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-slate-300 hover:text-primary-glow transition-colors text-sm font-medium"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-300 hover:text-white p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-dark-card border-b border-dark-border">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {['About', 'Experience', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-slate-300 hover:text-white hover:bg-dark-border rounded-md"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary-dark/50 bg-primary-dark/10 text-primary-glow text-sm mb-6">
            <span className="flex h-2 w-2 rounded-full bg-primary-DEFAULT mr-2 animate-pulse"></span>
            Available for hire
          </div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-white mb-6">
             <span className="text-primary-DEFAULT">{PROFILE.name}</span>
          </h1>
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            {PROFILE.tagline}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 rounded-lg bg-primary-DEFAULT hover:bg-primary-dark text-white font-medium transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              View Projects <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 rounded-lg bg-dark-card border border-dark-border hover:border-primary-DEFAULT/50 text-slate-300 hover:text-white transition-all font-medium"
            >
              Contact Me
            </button>
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 -z-10 opacity-20 pointer-events-none hidden lg:block">
           <div className="w-96 h-96 bg-primary-DEFAULT rounded-full blur-[128px]"></div>
        </div>
      </section>

      {/* Parallax Gallery */}
      <section className="w-full">
         <ZoomParallax images={parallaxImages} />
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-dark-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><Code size={24} /></span>
                About Me
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                {ABOUT_TEXT}
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-xl bg-dark-bg border border-dark-border">
                    <h3 className="text-primary-glow font-semibold mb-1">AI & Integration</h3>
                    <p className="text-sm text-slate-500">Building intelligent systems</p>
                 </div>
                 <div className="p-4 rounded-xl bg-dark-bg border border-dark-border">
                    <h3 className="text-primary-glow font-semibold mb-1">Full-Stack</h3>
                    <p className="text-sm text-slate-500">End-to-end solutions</p>
                 </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Cpu size={20} className="text-blue-400" /> Technical Arsenal
              </h3>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill) => (
                  <span 
                    key={skill.name} 
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all hover:scale-105 cursor-default
                      ${skill.category === 'core' 
                        ? 'bg-blue-500/10 border-blue-500/20 text-blue-300' 
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-slate-200'}`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
            <span className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><Layers size={24} /></span>
            Experience
          </h2>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
            {EXPERIENCE.map((item, index) => (
              <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                
                {/* Icon/Dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-dark-border bg-dark-bg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 group-hover:border-primary-DEFAULT transition-colors">
                   <div className="w-3 h-3 bg-primary-DEFAULT rounded-full"></div>
                </div>
                
                {/* Content Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-dark-card p-6 rounded-xl border border-dark-border shadow-sm hover:border-primary-dark/50 transition-all">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <h3 className="font-bold text-slate-200">{item.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-dark-bg rounded text-slate-500 border border-dark-border">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-dark-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
            <span className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><Terminal size={24} /></span>
            Featured Projects
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, index) => (
              <motion.div 
                key={project.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-dark-card rounded-xl border border-dark-border overflow-hidden hover:border-primary-glow/30 hover:shadow-lg hover:shadow-blue-900/10 transition-colors duration-300 flex flex-col"
              >
                <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 relative p-6 flex items-center justify-center group-hover:from-slate-800 group-hover:to-blue-900/20 transition-all">
                   <Layers className="text-slate-600 w-16 h-16 group-hover:text-primary-glow transition-colors" />
                   <div className="absolute inset-0 bg-black/20"></div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-glow transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 flex-1">{project.description}</p>
                  
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map(tech => (
                        <span key={tech} className="text-xs font-mono px-2 py-1 text-blue-300 bg-blue-500/10 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <a href="#" className="inline-flex items-center text-sm font-medium text-slate-300 hover:text-white transition-colors">
                      View details <ExternalLink size={14} className="ml-1" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section id="contact" className="py-20 border-t border-dark-border bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Let's Build Something Amazing</h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-10">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
          </p>
          
          <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center px-8 py-3 rounded-lg bg-primary-DEFAULT hover:bg-primary-dark text-white font-medium transition-all shadow-lg shadow-blue-500/20 mb-12">
            <Mail className="mr-2" size={20} />
            Say Hello
          </a>
          
          <div className="flex justify-center space-x-8 mb-12">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <Github size={28} />
              <span className="sr-only">GitHub</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <Linkedin size={28} />
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
          
          <div className="text-slate-600 text-sm">
            <p>&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          </div>
        </div>
      </section>
    </div>
  );
}