import { motion } from 'motion/react';
import { useState } from 'react';
import { experiences, education, certifications } from '../../data/experience';
import { 
  Terminal, Calendar, MapPin, Award, GraduationCap, Cpu, 
  Printer, X, ShieldCheck, Image, 
  ExternalLink, Info, FileText, Download
} from 'lucide-react';

export default function AboutSection() {
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);
  const [viewMode, setViewMode] = useState<'digital' | 'original'>('digital');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  // High-fidelity digital replicas of the certificates
  const renderDigitalTwin = (cert: typeof certifications[0]) => {
    if (cert.id === 'ignite-2026') {
      return (
        <div className="bg-neutral-900 text-amber-100 p-8 sm:p-12 rounded-xl text-center border-4 border-amber-500/30 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute top-0 left-0 w-24 h-24 border-t border-l border-amber-500/20" />
          <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-amber-500/20" />
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b border-l border-amber-500/20" />
          <div className="absolute bottom-0 right-0 w-24 h-24 border-b border-r border-amber-500/20" />
          <div className="absolute inset-0 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

          <div className="space-y-4">
            <div className="flex justify-center">
              <span className="text-4xl">🏆</span>
            </div>
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-200 to-amber-500 uppercase">
              Certificate of Achievement
            </h2>
            <p className="font-mono text-[9px] tracking-widest text-amber-500 uppercase">
              IGNITE 2026 HACKATHON WINNER
            </p>
          </div>

          <div className="my-6 space-y-3">
            <p className="font-sans text-xs text-zinc-400">THIS CERTIFICATE IS PROUDLY PRESENTED TO</p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Sushant Garde <span className="text-zinc-500 text-xl font-normal">(Team - Vortex)</span>
            </h1>
            <p className="font-sans text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
              for securing the <span className="text-amber-400 font-bold">WINNER POSITION</span> in the prestigious Ignite 2026 Hackathon, outstanding in technical excellence and product innovation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 items-end pt-6 border-t border-zinc-800/80">
            <div className="text-center">
              <div className="font-serif text-zinc-450 italic text-xs">Tanmay Hegde</div>
              <div className="h-[1px] w-20 bg-zinc-800 mx-auto my-1" />
              <span className="block font-mono text-[8px] text-zinc-500 uppercase">CEO, Ethosh</span>
            </div>
            <div className="text-center">
              <div className="font-serif text-zinc-450 italic text-xs">20th June 2026</div>
              <div className="h-[1px] w-20 bg-zinc-800 mx-auto" />
              <span className="block font-mono text-[8px] text-zinc-500 uppercase">DATE ISSUED</span>
            </div>
          </div>
        </div>
      );
    }

    if (cert.id === 'h2f-2025') {
      return (
        <div className="bg-slate-950 text-slate-100 p-8 sm:p-12 rounded-xl text-center border-4 border-emerald-500/20 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />
          <div className="absolute top-4 right-4 text-xs font-mono text-emerald-500 opacity-50">ACE-CSI & CodeChef</div>

          <div className="space-y-3">
            <div className="flex justify-center">
              <span className="text-3xl text-emerald-400">⚡</span>
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl tracking-wider text-emerald-400 uppercase">
              Certificate of Participation
            </h2>
            <p className="font-mono text-[9px] text-zinc-500 uppercase">
              HACK TO FUTURE-2025 HACKATHON
            </p>
          </div>

          <div className="my-6 space-y-4">
            <p className="font-sans text-[10px] text-zinc-400 uppercase tracking-widest">Proudly Presented to</p>
            <h1 className="font-display text-3xl font-bold text-white">Sushant Garde</h1>
            <p className="font-sans text-xs text-zinc-300 max-w-lg mx-auto leading-relaxed">
              for outstanding and successful participation in the <span className="text-emerald-400 font-semibold font-sans">"Hack to Future-2025"</span> hackathon, organized by the Department of Computer Science and Engineering (ACE-CSI) in association with <span className="text-orange-400">CodeChef</span> at Gogte Institute of Technology, Belagavi.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 items-end pt-6 border-t border-zinc-900 text-xxs">
            <div className="text-zinc-500">
              <span className="font-bold text-zinc-400">Knowledge Partner:</span>
              <p className="font-semibold text-zinc-300">TCS</p>
            </div>
            <div>
              <div className="font-serif text-zinc-400 italic">Dr. Sanjeev S. Sannakki</div>
              <span className="block text-[8px] text-zinc-500 uppercase">HOD CSE, KLS GIT</span>
            </div>
            <div>
              <div className="font-serif text-zinc-400 italic">30-31 May 2025</div>
              <span className="block text-[8px] text-zinc-500 uppercase">DATE</span>
            </div>
          </div>
        </div>
      );
    }

    if (cert.issuer.includes('GeeksforGeeks')) {
      return (
        <div className="bg-zinc-950 text-white p-8 sm:p-12 rounded-xl text-center border-4 border-emerald-600/30 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-700" />
          
          <div className="space-y-4">
            <div className="text-emerald-500 font-black text-lg tracking-wide font-display flex items-center justify-center gap-1">
              <span>{"{"}</span>
              <span className="text-white font-sans">Geeks</span>for<span className="font-sans">Geeks</span>
              <span>{"}"}</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl tracking-widest text-emerald-400 uppercase">
              CERTIFICATE OF COMPLETION
            </h2>
            <div className="h-[1px] w-24 bg-zinc-800 mx-auto" />
          </div>

          <div className="my-6 space-y-3">
            <p className="font-sans text-xs text-zinc-400 uppercase tracking-widest">This is to certify that</p>
            <h1 className="font-display text-3xl font-extrabold text-white">Sushant Dattatray Garde</h1>
            <p className="font-sans text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
              has successfully completed the workshop / training series:
            </p>
            <h3 className="font-display font-bold text-sm text-emerald-400 bg-emerald-500/5 px-4 py-2 rounded-xl border border-emerald-500/10 inline-block">
              {cert.name}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4 items-end pt-6 border-t border-zinc-900">
            <div className="text-center">
              <div className="font-serif text-zinc-300 italic text-sm">Sandeep Jain</div>
              <div className="h-[1px] w-20 bg-zinc-800 mx-auto my-1" />
              <span className="block font-mono text-[8px] text-zinc-500 uppercase">Founder & CEO, GeeksforGeeks</span>
            </div>
            <div className="text-right text-[10px] text-zinc-500 font-mono">
              <p>Verification Code: {cert.credentialId}</p>
              <p className="text-zinc-650 text-[8px] mt-0.5">verify.geeksforgeeks.org</p>
            </div>
          </div>
        </div>
      );
    }

    if (cert.issuer.includes('IBM')) {
      return (
        <div className="bg-neutral-900 text-white p-8 sm:p-12 rounded-xl text-center border-4 border-blue-600/30 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute top-0 bottom-0 left-0 w-4 bg-blue-600" />

          <div className="space-y-4 pl-4">
            <div className="flex justify-between items-start">
              <span className="font-sans text-xs font-bold tracking-wider text-blue-400">IBM SkillsBuild</span>
              <span className="text-xs font-black tracking-tighter text-white font-sans">IBM</span>
            </div>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-wider text-blue-400 uppercase text-left">
              Course Completion Certificate
            </h2>
            <div className="h-[1px] w-full bg-zinc-800" />
          </div>

          <div className="my-6 space-y-4 pl-4 text-left">
            <p className="font-sans text-xs text-zinc-400">This is to certify that</p>
            <h1 className="font-display text-3xl font-extrabold text-white">Sushant Garde</h1>
            <p className="font-sans text-xs text-zinc-300 leading-relaxed max-w-md">
              has successfully satisfied all requirements and finished the curriculum of:
            </p>
            <h3 className="font-display font-bold text-sm text-blue-400">
              Getting Started with Enterprise-grade AI
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4 items-end pt-6 border-t border-zinc-800 pl-4">
            <div className="text-left">
              <span className="block font-mono text-[8px] text-zinc-500 uppercase">ISSUED ON</span>
              <span className="font-sans text-xs font-bold text-zinc-300">{cert.date}</span>
            </div>
            <div className="text-right text-[9px] text-zinc-500 font-mono">
              <p>Credly ID: {cert.credentialId}</p>
              <p className="text-blue-500 hover:underline">credly.com</p>
            </div>
          </div>
        </div>
      );
    }

    if (cert.issuer.includes('Forage')) {
      const isDeloitte = cert.name.includes('Deloitte') || cert.issuer.includes('Deloitte');
      const brandColor = isDeloitte ? 'text-lime-450' : 'text-blue-400';
      const logoText = isDeloitte ? 'Deloitte.' : 'TATA';

      return (
        <div className="bg-zinc-950 text-white p-8 sm:p-12 rounded-xl text-center border-4 border-zinc-850 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800" />
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className={`font-sans text-lg font-black tracking-tight ${brandColor}`}>{logoText}</span>
              <span className="text-[10px] font-semibold text-zinc-500">Forage Job Simulation</span>
            </div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-zinc-100 uppercase text-left">
              Certificate of Completion
            </h2>
            <div className="h-[1px] w-full bg-zinc-850" />
          </div>

          <div className="my-6 space-y-4 text-left">
            <p className="font-sans text-[10px] text-zinc-400 uppercase tracking-widest">Awarded To</p>
            <h1 className="font-display text-3xl font-extrabold text-white">Sushant Garde</h1>
            <p className="font-sans text-xs text-zinc-350 leading-relaxed">
              For successfully completing all practical tasks, mock modules, and professional forensic or analysis milestones within:
            </p>
            <h3 className={`font-display font-bold text-sm ${brandColor}`}>
              {cert.name}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4 items-end pt-6 border-t border-zinc-900 text-left">
            <div>
              <span className="block font-mono text-[8px] text-zinc-500 uppercase">ISSUER REFERENCE</span>
              <span className="font-sans text-[10px] font-bold text-zinc-300">{isDeloitte ? 'Tina McCreery, CHRO' : 'Tom Brunskill, CEO of Forage'}</span>
            </div>
            <div className="text-right text-[9px] text-zinc-500 font-mono shrink-0">
              <p>Verification Code: {cert.credentialId}</p>
            </div>
          </div>
        </div>
      );
    }

    if (cert.id === 'devdash-2025') {
      return (
        <div className="bg-neutral-950 text-white p-8 sm:p-12 rounded-xl text-center border-4 border-orange-500/20 relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/20" />
          <div className="absolute bottom-4 right-4 w-16 h-16 bg-blue-500/5 rotate-45 border border-blue-500/10" />

          <div className="space-y-3">
            <div className="text-xs font-mono text-orange-400 uppercase tracking-widest">DEV_DASH MINI HACKATHON</div>
            <h2 className="font-display font-black text-2xl tracking-tight text-white uppercase">
              Certificate of Participation
            </h2>
            <div className="h-[2px] w-20 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto" />
          </div>

          <div className="my-6 space-y-4">
            <p className="font-sans text-xs text-zinc-400">Awarded to</p>
            <h1 className="font-display text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-200 to-amber-400">Sushant Garde</h1>
            <p className="font-sans text-xs text-zinc-350 max-w-md mx-auto leading-relaxed">
              for outstanding performance, collaborative software development, and technical contribution to the Dev_Dash hackathon organized by <span className="text-orange-400 font-sans">NCER & Codement</span> on 22nd February 2024.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 items-end pt-6 border-t border-zinc-900">
            <div className="text-center">
              <div className="font-serif text-zinc-400 italic text-xs">Dr. Sagar Shinde</div>
              <span className="block font-mono text-[8px] text-zinc-500 uppercase">Codement Coordinator</span>
            </div>
            <div className="text-center">
              <div className="font-serif text-zinc-400 italic text-xs">Dr. Aparna Pande</div>
              <span className="block font-mono text-[8px] text-zinc-500 uppercase">Principal, NCER</span>
            </div>
          </div>
        </div>
      );
    }

    // Default beautiful fallback parchment certificate
    return (
      <div className="bg-[#fdfbf7] text-stone-900 border-8 border-double border-amber-850 p-6 sm:p-12 rounded-xl text-center relative overflow-hidden flex flex-col justify-between min-h-[500px] shadow-lg">
        <div className="absolute top-2 left-2 w-16 h-16 border-t-2 border-l-2 border-amber-800/30 rounded-tl-sm pointer-events-none" />
        <div className="absolute top-2 right-2 w-16 h-16 border-t-2 border-r-2 border-amber-800/30 rounded-tr-sm pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-16 h-16 border-b-2 border-l-2 border-amber-800/30 rounded-bl-sm pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-16 h-16 border-b-2 border-r-2 border-amber-800/30 rounded-br-sm pointer-events-none" />

        <div className="space-y-3">
          <h2 className="font-serif text-xl tracking-widest text-amber-900 font-bold uppercase">
            Certificate of Participation
          </h2>
          <p className="font-sans text-[10px] tracking-widest text-stone-500 font-bold uppercase">
            This credential is proudly presented to
          </p>
        </div>

        <div className="space-y-3 my-6">
          <h1 className="font-serif text-3xl font-extrabold text-stone-950 italic">
            Sushant Garde
          </h1>
          <p className="font-sans text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
            for active participation, outstanding effort, and technical ideation during:
          </p>
          <h3 className="font-sans font-bold text-xs text-emerald-800 uppercase tracking-wide">
            {cert.name}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4 items-end pt-4 border-t border-stone-200">
          <div className="text-center">
            <span className="block font-sans text-[8px] text-stone-500 uppercase font-semibold">AUTHORIZED ISSUER</span>
            <span className="font-serif text-stone-700 italic text-xs">{cert.issuer}</span>
          </div>
          <div className="text-right text-[8px] text-stone-500 font-mono">
            <p>ID: {cert.credentialId}</p>
            <p>Date: {cert.date}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="about-section" className="py-24 px-6 bg-brand-bg min-h-screen relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] radial-glow opacity-25 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] radial-glow opacity-25 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-16">
        {/* Header Block */}
        <div className="text-center md:text-left space-y-4 max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight">
            About & Technical Credentials
          </h1>
          <p className="font-sans text-sm text-zinc-400">
            A developer specializing in Python, backend development architectures, and advanced data systems engineering.
          </p>
        </div>

        {/* 1. Terminal Profile Console */}
        <motion.div
          id="about-terminal"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-zinc-950 border border-brand-border rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Terminal Title Bar */}
          <div className="bg-brand-card/90 border-b border-brand-border px-5 py-3.5 flex items-center justify-between">
            <div className="flex space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex items-center space-x-1.5 text-xxs font-mono text-zinc-500">
              <Terminal className="w-3.5 h-3.5 text-brand-accent" />
              <span>developer_profile.py</span>
            </div>
            <div className="w-12" /> {/* spacer */}
          </div>

          {/* Terminal Core Content */}
          <div className="p-6 sm:p-8 font-mono text-xs sm:text-sm text-zinc-300 leading-relaxed overflow-x-auto">
            <div className="space-y-4">
              <div>
                <span className="text-brand-accent">{">>>"}</span> <span className="text-emerald-400 font-sans">import</span> sushant_garde
              </div>
              
              <div className="space-y-1.5 pl-4 border-l border-zinc-800">
                <p><span className="text-zinc-500"># Engineering focus and backend skill matrix</span></p>
                <p>sushant = sushant_garde.Developer(</p>
                <p className="pl-4">name=<span className="text-yellow-200">"Sushant Dattatray Garde"</span>,</p>
                <p className="pl-4">role=<span className="text-yellow-200">"Python Developer / AI Engineer"</span>,</p>
                <p className="pl-4">education=<span className="text-yellow-200">"B.Tech in CSE (NCER, Pune)"</span>,</p>
                <p className="pl-4">location=<span className="text-yellow-200">"Thergaon, Pune, MH, IN"</span>,</p>
                <p className="pl-4">expected_graduation=<span className="text-yellow-200">"2027"</span>,</p>
                <p className="pl-4">key_focus=[<span className="text-yellow-200">"NLP"</span>, <span className="text-yellow-200">"RAG Architectures"</span>, <span className="text-yellow-200">"REST APIs"</span>]</p>
                <p>)</p>
              </div>

              <div>
                <span className="text-brand-accent">{">>>"}</span> sushant.get_summary()
              </div>

              <div className="pl-4 text-zinc-400 font-sans text-xs leading-relaxed max-w-2xl border-l border-zinc-800">
                "Python Developer with hands-on experience building scalable web applications using Flask, REST APIs, and SQL databases. Skilled in Machine Learning, automation, and backend development, with a strong foundation in data structures, algorithms, and problem-solving through real-world projects and hackathons."
              </div>

              <div className="text-brand-accent">{">>>"} <span className="animate-pulse">_</span></div>
            </div>
          </div>
        </motion.div>

        <motion.div
          id="about-details-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {/* Timeline and experience */}
          <div className="space-y-8">
            <div className="flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-brand-accent" />
              <h3 className="font-display font-bold text-lg text-white">Technical Leadership</h3>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, idx) => (
                <motion.div
                  id={`exp-timeline-card-${idx}`}
                  key={exp.role}
                  variants={itemVariants}
                  className="bg-brand-card border border-brand-border p-6 rounded-xl space-y-4 shadow-sm relative overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-border/40 pb-4">
                    <div>
                      <h4 className="font-display font-bold text-sm text-white">{exp.role}</h4>
                      <span className="font-sans text-xs text-brand-accent font-semibold">{exp.company}</span>
                    </div>
                    <div className="flex flex-col text-left sm:text-right font-mono text-xxs text-zinc-500 gap-1">
                      <span className="flex items-center gap-1 sm:justify-end">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 sm:justify-end">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start space-x-2 text-xs text-zinc-400 leading-relaxed">
                        <span className="text-brand-accent font-bold mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Academic Block */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-brand-accent" />
                <h3 className="font-display font-bold text-lg text-white">Education</h3>
              </div>

              {education.map((edu, idx) => (
                <motion.div
                  id={`edu-card-${idx}`}
                  key={edu.institution}
                  variants={itemVariants}
                  className="bg-brand-card border border-brand-border p-6 rounded-xl space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-brand-border/40 pb-3">
                    <h4 className="font-display font-bold text-xs sm:text-sm text-white leading-tight">
                      {edu.institution}
                    </h4>
                    <span className="text-xxs font-mono text-zinc-500 shrink-0">{edu.period}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-zinc-400 font-sans">{edu.degree}</span>
                    <span className="px-2 py-0.5 rounded bg-brand-accent/10 border border-brand-accent/20 text-brand-accent font-mono font-bold">
                      {edu.gpa}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications and credentials list */}
          <div className="space-y-8">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-brand-accent" />
              <h3 className="font-display font-bold text-lg text-white">Certifications & Hackathons</h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {certifications.map((cert, cIdx) => (
                <motion.div
                  id={`cert-item-${cIdx}`}
                  key={cert.name}
                  variants={itemVariants}
                  onClick={() => {
                    setSelectedCert(cert);
                    setViewMode(cert.fileUrl ? 'original' : 'digital');
                  }}
                  className="bg-brand-card border border-brand-border hover:border-brand-accent/40 hover:bg-brand-card/85 p-4 rounded-xl flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-center space-x-3.5">
                    {/* Visual Emblem Badge */}
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-brand-border flex items-center justify-center shrink-0 group-hover:border-brand-accent/30 transition-all">
                      <Award className={`w-4.5 h-4.5 ${cIdx < 2 ? 'text-brand-accent' : 'text-zinc-500'} group-hover:text-brand-accent transition-all`} />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-sans text-xs font-bold text-white leading-tight group-hover:text-brand-accent transition-all">
                        {cert.name}
                      </h4>
                      <span className="font-sans text-xxs text-zinc-500 leading-none block">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 shrink-0">
                    {cert.fileUrl && (
                      <span className="text-[9px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        Verified
                      </span>
                    )}
                    {cert.date && (
                      <span className="text-xxs font-mono text-zinc-650 shrink-0">
                        {cert.date}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Certificate Preview Modal */}
      {selectedCert && (
        <div id="certificate-modal-wrapper" className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:static print:h-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 max-h-[95vh] overflow-y-auto print:border-none print:p-0 print:shadow-none print:max-h-none print:overflow-visible print:bg-white print:w-full"
          >
            {/* Controls bar (hidden during print) */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-4 print:hidden">
              

              {/* View Switcher Tabs */}
              <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-1 shrink-0">
                
                {selectedCert.fileUrl && (
                  <button
                    onClick={() => setViewMode('original')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-sans transition-all cursor-pointer flex items-center gap-1.5 ${
                      viewMode === 'original'
                        ? 'bg-brand-accent text-brand-bg shadow-sm font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Image className="w-3.5 h-3.5" />
                    <span>Original Certificate</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 self-end md:self-auto">
                {/* Print Button */}
                
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* View Mode Contents */}
            {viewMode === 'digital' ? (
              /* The Certificate Paper Canvas (Digital replica twin) */
              <div id="certificate-print-area" className="print:bg-white print:border-none print:shadow-none">
                {renderDigitalTwin(selectedCert)}
              </div>
            ) : (
              /* Original Certificate View Mode — shows the real certificate file */
              <div className="space-y-4">
                {selectedCert.fileUrl ? (
                  <>
                    {selectedCert.fileUrl.toLowerCase().endsWith('.pdf') ? (
                      <div
                        id="certificate-print-area"
                        className="rounded-2xl overflow-hidden border border-zinc-850 bg-zinc-950/40 print:border-none"
                      >
                        <iframe
                          src={selectedCert.fileUrl}
                          title={selectedCert.name}
                          className="w-full h-[65vh] print:h-[90vh]"
                        />
                      </div>
                    ) : (
                      <div className="rounded-2xl overflow-hidden border border-zinc-850 bg-zinc-950/40 flex items-center justify-center max-h-[65vh] print:max-h-none">
                        <img
                          id="certificate-print-area"
                          src={selectedCert.fileUrl}
                          alt={selectedCert.name}
                          className="w-full h-auto object-contain max-h-[65vh] print:max-h-none"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between print:hidden">
                      <span className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                        <FileText className="w-3.5 h-3.5" />
                        Original document
                      </span>
                      <a
                        href={selectedCert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-accent/10 hover:bg-brand-accent/20 border border-brand-accent/20 rounded-xl text-xs font-semibold text-brand-accent transition-all cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Open / Download</span>
                      </a>
                    </div>
                  </>
                ) : (
                  <div className="p-8 text-center border border-dashed border-zinc-800 rounded-2xl space-y-2 print:hidden">
                    <Info className="w-5 h-5 text-zinc-500 mx-auto" />
                    <p className="font-sans text-xs text-zinc-400">
                      No original certificate file is available for this credential yet.
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}
