import { motion } from 'motion/react';
import { ArrowRight, Mail, FileText } from 'lucide-react';

interface CTAProps {
  onNavigate: (tab: string) => void;
}

export default function CTA({ onNavigate }: CTAProps) {
  return (
    <section id="cta-section" className="py-24 px-6 relative bg-brand-bg overflow-hidden border-t border-brand-border/40">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] radial-glow opacity-40 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          id="cta-box"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-brand-card border border-brand-border rounded-3xl p-8 sm:p-12 md:p-16 text-center space-y-6 relative overflow-hidden shadow-2xl group"
        >
          {/* Subtle grid pattern inside */}
          <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

          <h3 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight">
            Ready to build <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-emerald-400">production-grade</span> software?
          </h3>
          <p className="font-sans text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
            I am currently open to exciting opportunities, internships, and collaborative software engineering projects. Let’s collaborate to build high-performance systems.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button
              id="cta-contact-btn"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-3.5 bg-brand-accent text-brand-bg hover:bg-brand-accent/90 transition-all font-sans text-sm font-semibold rounded-lg flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-brand-accent/10"
            >
              <Mail className="w-4 h-4" />
              <span>Let's Connect</span>
            </button>
            <button
              id="cta-resume-btn"
              onClick={() => onNavigate('resume')}
              className="w-full sm:w-auto px-6 py-3.5 bg-zinc-900 border border-brand-border hover:border-zinc-700 text-white hover:bg-zinc-850 transition-all font-sans text-sm font-semibold rounded-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Review Resume</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
