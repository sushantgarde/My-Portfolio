import { motion } from 'motion/react';
import { skillCategories } from '../../data/skills';
import * as Icons from 'lucide-react';

export default function Skills() {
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
    <section id="skills-section" className="py-24 px-6 bg-brand-bg relative overflow-hidden">
      {/* Decorative side glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] radial-glow opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Block */}
        <div className="text-center md:text-left mb-16 space-y-3 max-w-2xl">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-accent">
            Core Toolkit & Capabilities
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Specialized Technical Expertise
          </h3>
          <p className="font-sans text-sm text-zinc-400 leading-relaxed">
            A comprehensive overview of the frameworks, libraries, databases, and scientific computing packages I leverage to develop production software.
          </p>
        </div>

        {/* Grid Container */}
        <motion.div
          id="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((cat, idx) => {
            // Dynamically resolve icon from lucide-react name mapping
            const IconComponent = (Icons as any)[cat.icon] || Icons.Cpu;

            return (
              <motion.div
                id={`skills-cat-card-${idx}`}
                key={cat.name}
                variants={cardVariants}
                className="bg-brand-card border border-brand-border hover:border-zinc-800 rounded-xl p-6 transition-all duration-300 flex flex-col hover:-translate-y-1 group"
              >
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-brand-border flex items-center justify-center text-zinc-400 group-hover:text-brand-accent group-hover:border-brand-accent/30 transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-sm tracking-tight text-white group-hover:text-brand-accent transition-colors">
                    {cat.name}
                  </h4>
                </div>

                {/* Skills Tags List */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded bg-zinc-900/50 border border-brand-border/80 text-xxs font-mono text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
