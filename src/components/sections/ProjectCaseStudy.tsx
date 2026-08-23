import { useState } from 'react';
import { motion } from 'motion/react';
import { Project } from '../../types';
import { ArrowLeft, Github, ExternalLink, Cpu, CheckCircle2, AlertCircle, Sparkles, Network, Images, Expand } from 'lucide-react';
import ImageLightbox from '../ui/ImageLightbox';

interface ProjectCaseStudyProps {
  project: Project;
  onBack: () => void;
}

export default function ProjectCaseStudy({ project, onBack }: ProjectCaseStudyProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Stagger configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="case-study-section" className="py-24 px-6 bg-brand-bg min-h-screen relative overflow-hidden">
      {/* Glow ambient circle */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] radial-glow opacity-25 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-12">
        {/* Back navigation button */}
        <button
          id="case-study-back-btn"
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors text-xs font-semibold cursor-pointer py-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects Archive</span>
        </button>

        {/* Case Study Header Block */}
        <motion.div
          id="case-study-header"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 border-b border-brand-border/60 pb-8"
        >
          <span className="px-3 py-1 rounded bg-brand-accent/10 border border-brand-accent/25 text-xxs font-mono text-brand-accent font-semibold tracking-wide uppercase">
            {project.category}
          </span>
          
          <h1 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="font-sans text-sm sm:text-base text-brand-accent font-medium leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              id="case-study-github-btn"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-brand-border hover:border-zinc-700 rounded-lg text-xs font-semibold text-white flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <Github className="w-4 h-4" />
              <span>View Source on GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* Screenshots Gallery */}
        {project.images && project.images.length > 0 && (
          <motion.div
            id="case-study-gallery"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <Images className="w-4.5 h-4.5 text-brand-accent" />
              <h3 className="font-display font-bold text-lg text-white">Product Screenshots</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {project.images.map((img, i) => (
                <button
                  key={img}
                  id={`case-study-gallery-thumb-${i}`}
                  onClick={() => setLightboxIndex(i)}
                  className="relative h-32 sm:h-36 rounded-xl overflow-hidden border border-brand-border hover:border-brand-accent/40 group cursor-pointer"
                >
                  <img
                    src={encodeURI(img)}
                    alt={`${project.title} screenshot ${i + 1}`}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <Expand className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Dynamic content rendering layout */}
        <motion.div
          id="case-study-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12"
        >
          {/* 1. Overview */}
          <motion.div variants={sectionVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-display font-bold text-lg text-white">Project Scope & Purpose</h3>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </div>
            
            <div className="bg-brand-card border border-brand-border p-6 rounded-xl space-y-4 h-fit">
              <h4 className="font-display font-bold text-xs tracking-wider uppercase text-zinc-400">Project Details</h4>
              <div className="space-y-3">
                <div>
                  <span className="block text-xxs font-mono text-zinc-500">Domain Classification</span>
                  <span className="text-xs font-medium text-white">{project.category}</span>
                </div>
                <div>
                  <span className="block text-xxs font-mono text-zinc-500">Engineered Architecture</span>
                  <span className="text-xs font-medium text-white">Local / Decentralized Pipeline</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 2. Visual Architecture Pipeline (Visual Diagram in CSS) */}
          {project.architecture && project.architecture.length > 0 && (
            <motion.div variants={sectionVariants} className="space-y-4">
              <div className="flex items-center space-x-2">
                <Network className="w-4.5 h-4.5 text-brand-accent" />
                <h3 className="font-display font-bold text-lg text-white">System Architecture Pipeline</h3>
              </div>
              
              {/* Architecture Pipeline Canvas */}
              <div className="p-8 bg-brand-card/30 border border-brand-border/60 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
                
                {project.architecture.map((step, sIdx) => {
                  const parts = step.split(' -> ');
                  return (
                    <div key={sIdx} className="w-full flex flex-col md:flex-row items-center gap-4 md:gap-2 justify-between">
                      {parts.map((p, pIdx) => (
                        <div key={pIdx} className="flex flex-col md:flex-row items-center gap-4 md:gap-2 w-full justify-center">
                          {/* Processing Card Node */}
                          <div className="px-4 py-3 bg-zinc-900 border border-brand-border hover:border-brand-accent/30 rounded-xl text-center w-full max-w-[220px] transition-all shadow shadow-brand-accent/5">
                            <span className="block text-xxs font-mono text-zinc-500 mb-1">Node 0{pIdx + 1}</span>
                            <span className="font-sans text-xs font-bold text-white leading-tight block">
                              {p}
                            </span>
                          </div>

                          {/* Arrow Divider (except for last element) */}
                          {pIdx < parts.length - 1 && (
                            <div className="text-zinc-600 rotate-90 md:rotate-0 flex items-center justify-center font-bold">
                              ➔
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* 3. Technology Stack List */}
          <motion.div variants={sectionVariants} className="space-y-4">
            <h3 className="font-display font-bold text-lg text-white">Deep Dive Tech Stack</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.tech.map((t) => (
                <div
                  key={t}
                  className="px-4 py-2.5 bg-brand-card border border-brand-border hover:border-zinc-800 rounded-lg flex items-center space-x-2 text-zinc-300 transition-colors"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                  <span className="font-mono text-xs text-white">{t}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 4. Core Features List */}
          <motion.div variants={sectionVariants} className="space-y-4">
            <h3 className="font-display font-bold text-lg text-white font-sans">Core Functional Capabilities</h3>
            <div className="grid grid-cols-1 gap-4">
              {project.features.map((feature, fIdx) => (
                <div
                  key={fIdx}
                  className="p-4 bg-brand-card/40 border border-brand-border rounded-xl flex items-start space-x-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                  <p className="font-sans text-xs text-zinc-400 leading-relaxed">{feature}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 5. Challenges and Optimizations (Flexible rendering) */}
          {project.challenges && project.challenges.length > 0 && (
            <motion.div variants={sectionVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-4.5 h-4.5 text-amber-500" />
                  <h3 className="font-display font-bold text-lg text-white">Technical Obstacles</h3>
                </div>
                <div className="space-y-3">
                  {project.challenges.map((challenge, cIdx) => (
                    <div key={cIdx} className="p-4 rounded-xl border border-brand-border bg-brand-card/10 space-y-1">
                      <span className="font-mono text-xxs font-bold text-amber-500">CHALLENGE 0{cIdx + 1}</span>
                      <p className="font-sans text-xs text-zinc-400 leading-relaxed">{challenge}</p>
                    </div>
                  ))}
                </div>
              </div>

              {project.optimizations && project.optimizations.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4.5 h-4.5 text-brand-accent" />
                    <h3 className="font-display font-bold text-lg text-white">Engineering Solutions</h3>
                  </div>
                  <div className="space-y-3">
                    {project.optimizations.map((opt, oIdx) => (
                      <div key={oIdx} className="p-4 rounded-xl border border-brand-border bg-brand-card/10 space-y-1">
                        <span className="font-mono text-xxs font-bold text-brand-accent">OPTIMIZATION 0{oIdx + 1}</span>
                        <p className="font-sans text-xs text-zinc-400 leading-relaxed">{opt}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* 6. Measurable Outcomes & Future Scope */}
          {(project.results || project.futureScope) && (
            <motion.div variants={sectionVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              {project.results && project.results.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-white">Architectural Results</h3>
                  <div className="space-y-3">
                    {project.results.map((result, rIdx) => (
                      <div key={rIdx} className="flex items-start space-x-3">
                        <span className="w-5 h-5 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center font-mono text-xxs text-brand-accent shrink-0 mt-0.5">
                          ✓
                        </span>
                        <p className="font-sans text-xs text-zinc-400 leading-relaxed">{result}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.futureScope && project.futureScope.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-white">Future Roadmap</h3>
                  <div className="space-y-3">
                    {project.futureScope.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <span className="w-2 h-2 rounded-full bg-zinc-600 shrink-0 mt-2" />
                        <p className="font-sans text-xs text-zinc-400 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>

      {lightboxIndex !== null && project.images && (
        <ImageLightbox
          images={project.images}
          index={lightboxIndex}
          title={project.title}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </section>
  );
}
