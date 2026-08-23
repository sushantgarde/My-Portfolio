import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Skills from './components/sections/Skills';
import FeaturedProjects from './components/sections/FeaturedProjects';
import CTA from './components/sections/CTA';
import ProjectsGrid from './components/sections/ProjectsGrid';
import ProjectCaseStudy from './components/sections/ProjectCaseStudy';
import AboutSection from './components/sections/AboutSection';
import ContactSection from './components/sections/ContactSection';
import ResumeSection from './components/sections/ResumeSection';
import { projects } from './data/projects';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'home' | 'projects' | 'about' | 'contact' | 'resume'>('home');
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);

  // Synchronize browser URL Hash with React active navigation state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      
      if (hash === '#/' || hash === '#/home' || hash === '') {
        setCurrentTab('home');
        setSelectedProjectSlug(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (hash === '#/projects') {
        setCurrentTab('projects');
        setSelectedProjectSlug(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (hash.startsWith('#/projects/')) {
        const slug = hash.substring('#/projects/'.length);
        setCurrentTab('projects');
        setSelectedProjectSlug(slug);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (hash === '#/about') {
        setCurrentTab('about');
        setSelectedProjectSlug(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (hash === '#/contact') {
        setCurrentTab('contact');
        setSelectedProjectSlug(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (hash === '#/resume') {
        setCurrentTab('resume');
        setSelectedProjectSlug(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    // Listen to hash shifts
    window.addEventListener('hashchange', handleHashChange);
    // Execute on initial landing
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Set the hash to trigger state synchronizations
  const handleNavigate = (tab: string, slug?: string) => {
    if (tab === 'home') {
      window.location.hash = '#/home';
    } else if (tab === 'projects') {
      if (slug) {
        window.location.hash = `#/projects/${slug}`;
      } else {
        window.location.hash = '#/projects';
      }
    } else if (tab.startsWith('projects/')) {
      const caseSlug = tab.split('/')[1];
      window.location.hash = `#/projects/${caseSlug}`;
    } else {
      window.location.hash = `#/${tab}`;
    }
  };

  // Locate current active project for case studies
  const activeProject = selectedProjectSlug
    ? projects.find((p) => p.slug === selectedProjectSlug)
    : null;

  // Viewport anim configs
  const pageTransitionVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.3, ease: 'easeIn' } },
  };

  return (
    <div id="portfolio-app-root" className="min-h-screen flex flex-col bg-brand-bg select-none selection:bg-brand-accent selection:text-brand-bg antialiased text-zinc-300">
      {/* Global Navbar */}
      <Navbar currentTab={currentTab} onNavigate={handleNavigate} />

      {/* Main Content Area with butter-smooth page animations */}
      <main id="portfolio-main-content" className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          {currentTab === 'home' && (
            <motion.div
              key="home-viewport"
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="space-y-0"
            >
              <Hero onNavigate={handleNavigate} />
              <FeaturedProjects onNavigate={handleNavigate} />
              <Skills />
              <CTA onNavigate={handleNavigate} />
            </motion.div>
          )}

          {currentTab === 'projects' && !activeProject && (
            <motion.div
              key="archive-viewport"
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ProjectsGrid onNavigate={handleNavigate} />
            </motion.div>
          )}

          {currentTab === 'projects' && activeProject && (
            <motion.div
              key={`case-study-viewport-${activeProject.id}`}
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ProjectCaseStudy
                project={activeProject}
                onBack={() => handleNavigate('projects')}
              />
            </motion.div>
          )}

          {currentTab === 'about' && (
            <motion.div
              key="about-viewport"
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <AboutSection />
            </motion.div>
          )}

          {currentTab === 'contact' && (
            <motion.div
              key="contact-viewport"
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ContactSection />
            </motion.div>
          )}

          {currentTab === 'resume' && (
            <motion.div
              key="resume-viewport"
              variants={pageTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ResumeSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
