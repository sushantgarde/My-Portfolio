import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, FileText, ArrowRight } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
}

export default function Navbar({ currentTab, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About & Exp' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (tabId: string) => {
    onNavigate(tabId);
    setIsOpen(false);
  };

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-brand-bg/80 backdrop-blur-md border-b border-brand-border py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="logo-btn"
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2 group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-lg bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center overflow-hidden group-hover:border-brand-accent/50 transition-colors">
  <img src="/icon.png" alt="Sushant Garde" className="w-full h-full object-cover" />
</div>
          <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-brand-accent transition-colors">
            Sushant Garde
          </span>
        </button>

        {/* Desktop Nav Items */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-sans text-sm font-medium transition-colors cursor-pointer relative py-1 ${
                currentTab === item.id || (item.id === 'projects' && currentTab.startsWith('projects'))
                  ? 'text-brand-accent'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
              {(currentTab === item.id || (item.id === 'projects' && currentTab.startsWith('projects'))) && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-accent"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            id="nav-resume-btn"
            onClick={() => handleNavClick('resume')}
            className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-brand-accent cursor-pointer ${
              currentTab === 'resume' ? 'text-brand-accent' : 'text-zinc-300'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Resume</span>
          </button>
          <button
            id="nav-cta-btn"
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 bg-brand-accent text-brand-bg hover:bg-brand-accent/90 transition-all font-sans text-sm font-semibold rounded-lg flex items-center space-x-1 hover:shadow-lg hover:shadow-brand-accent/10 cursor-pointer"
          >
            <span>Hire Me</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-10 h-10 rounded-lg bg-brand-card border border-brand-border flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-brand-card/95 backdrop-blur-lg border-b border-brand-border px-6 py-8 flex flex-col space-y-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  id={`mobile-nav-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left font-display font-medium text-lg tracking-tight py-2 transition-colors cursor-pointer ${
                    currentTab === item.id || (item.id === 'projects' && currentTab.startsWith('projects'))
                      ? 'text-brand-accent pl-2 border-l-2 border-brand-accent'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                id="mobile-nav-resume"
                onClick={() => handleNavClick('resume')}
                className={`text-left font-display font-medium text-lg tracking-tight py-2 flex items-center space-x-2 transition-colors cursor-pointer ${
                  currentTab === 'resume' ? 'text-brand-accent pl-2 border-l-2 border-brand-accent' : 'text-zinc-400'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span>Resume</span>
              </button>
            </div>
            <button
              id="mobile-nav-cta"
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 bg-brand-accent text-brand-bg hover:bg-brand-accent/90 transition-all font-sans text-sm font-semibold rounded-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
