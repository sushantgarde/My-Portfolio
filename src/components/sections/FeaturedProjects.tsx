import { useState } from 'react';
import { motion } from 'motion/react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { ArrowRight, Github, ExternalLink, Cpu, Database, Eye, Expand } from 'lucide-react';
import ImageLightbox from '../ui/ImageLightbox';

interface FeaturedProjectsProps {
  onNavigate: (tab: string, slug?: string) => void;
}

export default function FeaturedProjects({ onNavigate }: FeaturedProjectsProps) {
  // Show first 2 projects on Home screen
  const featured = projects.slice(0, 2);
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section id="featured-section" className="py-24 px-6 bg-brand-bg relative border-t border-brand-border/40">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-accent">
              Flagship Work & Case Studies
            </h2>
            <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Featured Systems Engineering
            </h3>
            <p className="font-sans text-sm text-zinc-400">
              Demonstrating expertise in end-to-end architecture, from model fine-tuning and local inference to robust production API controllers.
            </p>
          </div>
          <button
            id="featured-view-all-btn"
            onClick={() => onNavigate('projects')}
            className="self-start md:self-auto px-5 py-2.5 rounded-lg border border-brand-border bg-brand-card hover:bg-brand-border hover:border-zinc-700 text-zinc-300 hover:text-white font-sans text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer group"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Projects Cards Container */}
        <motion.div
          id="featured-cards-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {featured.map((proj, idx) => (
            <motion.div
              id={`featured-card-${proj.id}`}
              key={proj.id}
              variants={cardVariants}
              className="bg-brand-card border border-brand-border hover:border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:-translate-y-1.5 group h-full shadow-xl"
            >
              {/* Visual Banner: real project screenshot when available */}
              <div
                id={`featured-banner-${proj.id}`}
                onClick={() => proj.images && proj.images.length > 0 && setLightbox({ project: proj, index: 0 })}
                className={`h-44 bg-zinc-950 relative flex items-center justify-center overflow-hidden border-b border-brand-border ${
                  proj.images && proj.images.length > 0 ? 'cursor-pointer' : ''
                }`}
              >
                {proj.images && proj.images.length > 0 ? (
                  <>
                    <img
                      src={encodeURI(proj.images[0])}
                      alt={proj.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/20 to-transparent" />
                    <div className="absolute bottom-4 right-4 w-9 h-9 rounded-lg bg-brand-bg/90 border border-brand-border flex items-center justify-center text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <Expand className="w-4.5 h-4.5" />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Techy Ambient Grid */}
                    <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                    <div className={`absolute w-44 h-44 radial-glow opacity-30 ${idx === 0 ? 'text-brand-accent' : 'text-emerald-500'}`} />

                    {/* Visual Icon Overlay */}
                    <div className="w-12 h-12 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center text-brand-accent z-10 shadow-lg group-hover:border-brand-accent/40 group-hover:scale-110 transition-all duration-300">
                      {idx === 0 ? <Cpu className="w-6 h-6" /> : <Database className="w-6 h-6" />}
                    </div>
                  </>
                )}

                {/* Slug category tag */}
                <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-brand-bg/80 backdrop-blur border border-brand-border text-xxs font-mono text-zinc-400 z-10">
                  {proj.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col flex-grow space-y-4">
                <h4 className="font-display font-bold text-xl text-white group-hover:text-brand-accent transition-colors">
                  {proj.title}
                </h4>
                <p className="font-sans text-xs text-brand-accent font-medium tracking-wide">
                  {proj.tagline}
                </p>
                <p className="font-sans text-sm text-zinc-400 leading-relaxed flex-grow">
                  {proj.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-zinc-900 border border-brand-border text-xxs font-mono text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                  {proj.tech.length > 5 && (
                    <span className="px-2 py-0.5 rounded bg-zinc-900 border border-brand-border text-xxs font-mono text-zinc-500">
                      +{proj.tech.length - 5} more
                    </span>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between border-t border-brand-border/40 pt-6 mt-4">
                  <button
                    id={`featured-card-case-${proj.id}`}
                    onClick={() => onNavigate(`projects/${proj.slug}`)}
                    className="text-xs font-semibold text-brand-accent hover:text-emerald-400 flex items-center space-x-1 cursor-pointer transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center space-x-3">
                    <a
                      id={`featured-card-github-${proj.id}`}
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded bg-zinc-900 border border-brand-border text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
                      aria-label="View Source on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {lightbox && (
        <ImageLightbox
          images={lightbox.project.images || []}
          index={lightbox.index}
          title={lightbox.project.title}
          onClose={() => setLightbox(null)}
          onChangeIndex={(i) => setLightbox({ project: lightbox.project, index: i })}
        />
      )}
    </section>
  );
}
