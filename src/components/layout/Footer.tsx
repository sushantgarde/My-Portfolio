import { Github, Linkedin, Mail, Cpu, Terminal } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="portfolio-footer" className="bg-brand-bg border-t border-brand-border py-12 px-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand identity */}
        <div className="flex flex-col items-center md:items-start space-y-3">
          <button
            id="footer-logo-btn"
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center group-hover:border-brand-accent/50 transition-colors">
              <Terminal className="w-4 h-4 text-brand-accent" />
            </div>
            <span className="font-display font-bold text-base tracking-tight text-white group-hover:text-brand-accent transition-colors">
              Sushant Garde
            </span>
          </button>
          <p className="font-sans text-xs text-zinc-500 max-w-xs text-center md:text-left leading-relaxed">
            Python Developer & AI Engineer. Designing and engineering high-fidelity backend architectures and ML solutions.
          </p>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          <button
            id="footer-link-home"
            onClick={() => onNavigate('home')}
            className="font-sans text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            id="footer-link-projects"
            onClick={() => onNavigate('projects')}
            className="font-sans text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button
            id="footer-link-about"
            onClick={() => onNavigate('about')}
            className="font-sans text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            About & Experience
          </button>
          <button
            id="footer-link-resume"
            onClick={() => onNavigate('resume')}
            className="font-sans text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            Resume
          </button>
        </div>

        {/* Social connections */}
        <div className="flex items-center space-x-4">
          <a
            id="footer-github-link"
            href="https://github.com/sushantgarde"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-brand-card border border-brand-border flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            id="footer-linkedin-link"
            href="https://linkedin.com/in/sushantgarde"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-brand-card border border-brand-border flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            id="footer-email-link"
            href="mailto:gardesushant1@gmail.com"
            className="w-10 h-10 rounded-lg bg-brand-card border border-brand-border flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
            aria-label="Email Contact"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-brand-border/40 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-xxs text-zinc-600 text-center sm:text-left">
          &copy; {currentYear} Sushant Dattatray Garde. All rights reserved.
        </p>
        <p className="font-sans text-xxs text-zinc-600 flex items-center space-x-1 justify-center">
          <span>Engineered with passion. Inspired by Apple & Stripe aesthetics.</span>
        </p>
      </div>
    </footer>
  );
}
