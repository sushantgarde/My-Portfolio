import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../../data/projects';
import { Project } from '../../types';
import { Search, Cpu, Database, Eye, Github, ArrowRight, Layers, Expand } from 'lucide-react';
import ImageLightbox from '../ui/ImageLightbox';

interface ProjectsGridProps {
  onNavigate: (tab: string, slug?: string) => void;
}

type CategoryType = 'All' | 'AI & NLP' | 'Machine Learning' | 'Computer Vision';

export default function ProjectsGrid({ onNavigate }: ProjectsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null);

  const categories: CategoryType[] = ['All', 'AI & NLP', 'Machine Learning', 'Computer Vision'];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const searchString = `${project.title} ${project.description} ${project.tagline} ${project.tech.join(' ')}`.toLowerCase();
    const matchesSearch = searchString.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="all-projects-section" className="py-24 px-6 bg-brand-bg min-h-screen relative overflow-hidden">
      {/* Glow ambient background */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] radial-glow opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Page title header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Systems & Project Portfolio
          </h1>
          <p className="font-sans text-sm text-zinc-400">
            A comprehensive catalog of machine learning architectures, automated computer vision routines, and robust backend microservices.
          </p>
        </div>

        {/* Filters and search block */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-brand-card/50 border border-brand-border p-4 rounded-2xl backdrop-blur-sm">
          {/* Categories select pills */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                id={`cat-filter-btn-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-accent text-brand-bg shadow-lg shadow-brand-accent/10'
                    : 'text-zinc-400 hover:text-white bg-zinc-900 border border-brand-border hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-500" />
            <input
              id="projects-search-input"
              type="text"
              placeholder="Search by title, tech, feature..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-brand-border hover:border-zinc-700 focus:border-brand-accent focus:outline-none rounded-xl text-xs font-sans text-white transition-all placeholder:text-zinc-500"
            />
          </div>
        </div>

        {/* Grid content */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <motion.div
              id="projects-archive-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {filteredProjects.map((proj, idx) => (
                <motion.div
                  id={`project-archive-card-${proj.id}`}
                  key={proj.id}
                  variants={cardVariants}
                  layout
                  className="bg-brand-card border border-brand-border hover:border-zinc-850 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:-translate-y-1 group h-full shadow-lg"
                >
                  {/* Card Visual Banner */}
                  <div
                    id={`project-archive-banner-${proj.id}`}
                    onClick={() => proj.images && proj.images.length > 0 && setLightbox({ project: proj, index: 0 })}
                    className={`h-40 bg-zinc-950/80 relative flex items-center justify-center overflow-hidden border-b border-brand-border ${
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
                        <div className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-brand-bg/90 border border-brand-border flex items-center justify-center text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                          <Expand className="w-4 h-4" />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                        <div className="absolute w-36 h-36 radial-glow opacity-35" />
                        <div className="w-11 h-11 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center text-brand-accent z-10 transition-transform group-hover:scale-105 duration-300">
                          {proj.category === 'AI & NLP' ? (
                            <Cpu className="w-5 h-5" />
                          ) : proj.category === 'Machine Learning' ? (
                            <Database className="w-5 h-5" />
                          ) : (
                            <Layers className="w-5 h-5" />
                          )}
                        </div>
                      </>
                    )}

                    <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-brand-bg/90 border border-brand-border text-xxs font-mono text-zinc-400 z-10">
                      {proj.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow space-y-4">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-accent transition-colors">
                      {proj.title}
                    </h3>
                    <p className="font-sans text-xs text-brand-accent font-semibold">
                      {proj.tagline}
                    </p>
                    <p className="font-sans text-xs text-zinc-400 leading-relaxed flex-grow">
                      {proj.description}
                    </p>

                    {/* Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-zinc-900 border border-brand-border text-xxs font-mono text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between border-t border-brand-border/40 pt-4 mt-2">
                      <button
                        id={`project-archive-case-btn-${proj.id}`}
                        onClick={() => onNavigate(`projects/${proj.slug}`)}
                        className="text-xs font-bold text-brand-accent hover:text-emerald-400 flex items-center space-x-1 cursor-pointer transition-colors"
                      >
                        <span>Case Study Report</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <div className="flex items-center space-x-2">
                        <a
                          id={`project-archive-github-${proj.id}`}
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded bg-zinc-900 border border-brand-border text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
                          aria-label="GitHub Repository"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              id="no-results-found"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 border border-brand-border rounded-2xl bg-brand-card/20 space-y-3"
            >
              <Layers className="w-10 h-10 text-zinc-600 mx-auto" />
              <p className="font-display font-bold text-lg text-zinc-300">No projects match your query</p>
              <p className="font-sans text-xs text-zinc-500 max-w-xs mx-auto">
                Try searching for other technologies or adjusting your tag filter selection.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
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
