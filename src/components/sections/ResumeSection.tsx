import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { experiences, education, certifications } from '../../data/experience';
import { skillCategories } from '../../data/skills';
import { Download, Mail, Phone, MapPin, Github, Linkedin, Printer, ExternalLink, Info, Award, CheckCircle, X, ShieldCheck, Calendar, Link, Upload, Trash2, Image } from 'lucide-react';

export default function ResumeSection() {
  const [isIframe, setIsIframe] = useState(false);
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);
  const [resumeView, setResumeView] = useState<'original' | 'interactive'>('original');

  useEffect(() => {
    try {
      setIsIframe(window.self !== window.top);
    } catch (e) {
      setIsIframe(true);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume-view-section" className="py-24 px-6 bg-brand-bg min-h-screen relative overflow-hidden print:p-0 print:bg-white print:text-black">
      {/* Decorative glows (hidden on print) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] radial-glow opacity-25 pointer-events-none print:hidden" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8 print:max-w-none print:p-0">
        {/* Iframe Preview Warning Banner (hidden on print) */}
        {isIframe && (
          <div className="p-4 bg-brand-card/80 backdrop-blur border border-brand-accent/20 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl print:hidden">
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-lg bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center shrink-0 text-brand-accent mt-0.5 sm:mt-0">
                <Info className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-white">Nested Preview Frame Environment</h4>
                <p className="font-sans text-xs text-zinc-400 leading-relaxed max-w-xl">
                  Browser sandboxing blocks printing inside nested preview windows. To save or print a **pixel-perfect, single-page PDF**, open the page in a dedicated tab.
                </p>
              </div>
            </div>
            <a
              href={window.location.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-brand-accent/10 hover:bg-brand-accent/20 border border-brand-accent/20 rounded-xl text-xs font-semibold text-brand-accent flex items-center space-x-1.5 transition-all shrink-0 cursor-pointer w-full sm:w-auto justify-center"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* Header Action Row (hidden on print) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-brand-border pb-6 print:hidden">
          <div className="text-center sm:text-left space-y-1">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white">Curriculum Vitae</h1>
            <p className="font-sans text-xs text-zinc-400">Professional transcript and academic credentials of Sushant Dattatray Garde.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* View Switcher Tabs */}
            <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-1 shrink-0">
              <button
                id="resume-view-original-btn"
                onClick={() => setResumeView('original')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-sans transition-all cursor-pointer ${
                  resumeView === 'original'
                    ? 'bg-brand-accent text-brand-bg shadow-sm font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Original Resume
              </button>
              <button
                id="resume-view-interactive-btn"
                onClick={() => setResumeView('interactive')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-sans transition-all cursor-pointer ${
                  resumeView === 'interactive'
                    ? 'bg-brand-accent text-brand-bg shadow-sm font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Interactive View
              </button>
            </div>

            {resumeView === 'original' ? (
              <a
                id="download-resume-btn"
                href="/sushant-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="px-5 py-3 bg-brand-accent text-brand-bg hover:bg-brand-accent/90 transition-all font-sans text-xs font-bold rounded-xl flex items-center space-x-2 cursor-pointer shadow-lg shadow-brand-accent/10"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            ) : (
              <a
                id="print-resume-btn"
                href="/sushant-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="px-5 py-3 bg-brand-accent text-brand-bg hover:bg-brand-accent/90 transition-all font-sans text-xs font-bold rounded-xl flex items-center space-x-2 cursor-pointer shadow-lg shadow-brand-accent/10"
              >
                <Printer className="w-4 h-4" />
                <span>Print or Save to PDF</span>
              </a>
            )}
          </div>
        </div>

        {/* Original PDF Viewer (the real, uploaded resume file) */}
        {resumeView === 'original' && (
          <motion.div
            id="resume-original-pdf-viewer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-brand-card border border-brand-border rounded-3xl shadow-2xl overflow-hidden print:hidden p-3 sm:p-4"
          >
            <iframe
              src="/sushant-resume.pdf#toolbar=0&navpanes=0&statusbar=0&view=FitH"
              title="Sushant Garde Resume"
              className="w-full h-[80vh] rounded-2xl bg-white"
            />
            <p className="text-center font-mono text-[10px] text-zinc-500 pt-3">
              Viewer controls vary by browser — use the Download PDF button above for the best experience.
            </p>
          </motion.div>
        )}

        {/* Paper Resume Container */}
        {resumeView === 'interactive' && (
        <motion.div
          id="resume-paper-canvas"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-brand-card border border-brand-border p-8 sm:p-12 rounded-3xl shadow-2xl space-y-10 print:hidden"
        >
          {/* 1. Header Details */}
          <div className="flex flex-col md:flex-row justify-between items-start border-b border-brand-border/60 pb-8 gap-6 print:border-b-black print:pb-6 print:text-black">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white print:text-black">
                Sushant D. Garde
              </h2>
              <p className="font-sans text-sm font-semibold text-brand-accent tracking-wide uppercase print:text-black">
                Python Developer & AI Engineer
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 font-sans text-xs text-zinc-400 print:text-black">
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-accent print:text-black" />
                <a href="mailto:gardesushant1@gmail.com" className="hover:text-white transition-colors print:text-black">gardesushant1@gmail.com</a>
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-accent print:text-black" />
                <a href="tel:+919359096002" className="hover:text-white transition-colors print:text-black">+91 9359096002</a>
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-accent print:text-black" />
                <span>Thergaon, Pune, India</span>
              </span>
              <span className="flex items-center gap-2">
                <Github className="w-4 h-4 text-brand-accent print:text-black" />
                <a href="https://github.com/sushantgarde" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors print:text-black">github.com/sushantgarde</a>
              </span>
              <span className="flex items-center gap-2 sm:col-span-2">
                <Linkedin className="w-4 h-4 text-brand-accent print:text-black" />
                <a href="https://linkedin.com/in/sushantgarde" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors print:text-black">linkedin.com/in/sushantgarde</a>
              </span>
            </div>
          </div>

          {/* 2. Professional Summary */}
          <div className="space-y-3 print:text-black">
            <h3 className="font-display font-bold text-xs tracking-wider uppercase text-zinc-400 border-l-2 border-brand-accent pl-3 print:border-l-black print:text-black">
              Professional Summary
            </h3>
            <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed print:text-black">
              Python Developer with hands-on experience building scalable web applications using Flask, REST APIs, and SQL databases. Skilled in Machine Learning, automation, and backend development, with a strong foundation in data structures, algorithms, and problem-solving through real-world projects and hackathons.
            </p>
          </div>

          {/* 3. Skill Matrices */}
          <div className="space-y-4 print:text-black">
            <h3 className="font-display font-bold text-xs tracking-wider uppercase text-zinc-400 border-l-2 border-brand-accent pl-3 print:border-l-black print:text-black">
              Core Skills Matrix
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skillCategories.map((cat) => (
                <div key={cat.name} className="space-y-2">
                  <span className="font-sans text-xs font-bold text-zinc-300 print:text-black block">{cat.name}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-zinc-950 border border-brand-border text-xxs font-mono text-zinc-400 print:border-zinc-300 print:text-black print:bg-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Practical Engineering Projects (Dynamic) */}
          <div className="space-y-6 print:text-black">
            <h3 className="font-display font-bold text-xs tracking-wider uppercase text-zinc-400 border-l-2 border-brand-accent pl-3 print:border-l-black print:text-black">
              Flagship Engineering Projects
            </h3>
            
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex justify-between items-baseline gap-2">
                  <h4 className="font-display font-bold text-sm text-white print:text-black">
                    AI-Powered Document Auditor & Citation Compliance Engine
                  </h4>
                  <span className="text-xxs font-mono text-zinc-500 shrink-0 print:text-black">Python / FastAPI / Ollama</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-zinc-400 pl-2 print:text-black">
                  <li>Built a scalable AI-powered document auditing platform automating compliance verification and citation validation for regulatory files.</li>
                  <li>Implemented semantic retrieval (SentenceTransformers) combined with Llama 3.1 reasoning via Ollama for evidence-backed reports.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-baseline gap-2">
                  <h4 className="font-display font-bold text-sm text-white print:text-black">
                    CineScope Movie Review Sentiment Analyzer
                  </h4>
                  <span className="text-xxs font-mono text-zinc-500 shrink-0 print:text-black">Python / Scikit-Learn / Flask</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-zinc-400 pl-2 print:text-black">
                  <li>Built a Logistic Regression model (~90% accuracy) for IMDB sentiment classification.</li>
                  <li>Integrated the TMDB API with the Flask backend for real-time review prediction; deployed on Render.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-baseline gap-2">
                  <h4 className="font-display font-bold text-sm text-white print:text-black">
                    Searchalike: Image Similarity
                  </h4>
                  <span className="text-xxs font-mono text-zinc-500 shrink-0 print:text-black">Python / PyTorch / OpenCV</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-zinc-400 pl-2 print:text-black">
                  <li>Developed a Content-Based Image Retrieval (CBIR) system using SIFT, ORB, and deep embeddings for duplicate detection.</li>
                  <li>Implemented preprocessing and similarity metrics (Cosine/Euclidean) with threshold optimization.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 5. Experience timeline & Education (Split Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 print:text-black">
            {/* Experience */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-zinc-400 border-l-2 border-brand-accent pl-3 print:border-l-black print:text-black">
                Leadership & Experience
              </h3>
              
              {experiences.map((exp) => (
                <div key={exp.role} className="space-y-2">
                  <div className="flex justify-between items-baseline gap-1">
                    <h4 className="font-display font-bold text-xs sm:text-sm text-white print:text-black">{exp.role}</h4>
                    <span className="text-xxs font-mono text-zinc-500 shrink-0 print:text-black">{exp.period}</span>
                  </div>
                  <span className="block text-xxs font-mono text-brand-accent font-bold print:text-black">{exp.company} — Pune</span>
                  <ul className="list-disc list-inside space-y-1 text-xs text-zinc-400 pl-2 print:text-black">
                    <li>Led technical operations of a coding club with 25 members (8 heads + cross-domain coordinators).</li>
                    <li>Designed hands-on workshops on algorithms and emerging libraries.</li>
                  </ul>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-zinc-400 border-l-2 border-brand-accent pl-3 print:border-l-black print:text-black">
                Academic Background
              </h3>

              {education.map((edu) => (
                <div key={edu.institution} className="space-y-2">
                  <div className="flex justify-between items-baseline gap-1">
                    <h4 className="font-display font-bold text-xs sm:text-sm text-white print:text-black">
                      {edu.institution}
                    </h4>
                    <span className="text-xxs font-mono text-zinc-500 shrink-0 print:text-black">{edu.period}</span>
                  </div>
                  <p className="text-xs text-zinc-400 print:text-black">{edu.degree}</p>
                  <span className="inline-block px-2 py-0.5 rounded bg-brand-accent/10 text-brand-accent font-mono text-xxs font-bold print:text-black print:border-none print:p-0">
                    Grade: {edu.gpa}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Interactive Certifications Grid */}
          <div className="space-y-6 print:text-black">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-border/60 pb-3">
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-zinc-400 border-l-2 border-brand-accent pl-3 print:border-l-black print:text-black">
                Achievements & Credentials
              </h3>
              <span className="font-mono text-xxs text-zinc-500 hidden sm:block">Click any card to view interactive digital certificate</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, index) => {
                const isGold = cert.style === 'gold';
                const isEmerald = cert.style === 'emerald';
                const isBlue = cert.style === 'blue';
                const isPurple = cert.style === 'purple';

                let accentClass = 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20';
                let glowClass = 'group-hover:border-zinc-500/40 group-hover:shadow-[0_0_15px_rgba(113,113,122,0.1)]';
                let iconColor = 'text-zinc-400';

                if (isGold) {
                  accentClass = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
                  glowClass = 'group-hover:border-amber-500/40 group-hover:shadow-[0_0_15px_rgba(245,158,11,0.15)]';
                  iconColor = 'text-amber-400';
                } else if (isEmerald) {
                  accentClass = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
                  glowClass = 'group-hover:border-emerald-400/40 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.15)]';
                  iconColor = 'text-emerald-400';
                } else if (isBlue) {
                  accentClass = 'text-blue-400 bg-blue-500/10 border-blue-500/20';
                  glowClass = 'group-hover:border-blue-400/40 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.15)]';
                  iconColor = 'text-blue-400';
                } else if (isPurple) {
                  accentClass = 'text-purple-400 bg-purple-500/10 border-purple-500/20';
                  glowClass = 'group-hover:border-purple-400/40 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]';
                  iconColor = 'text-purple-400';
                }

                return (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    onClick={() => setSelectedCert(cert)}
                    className={`group cursor-pointer bg-brand-card/40 border border-brand-border/60 p-4 rounded-2xl flex flex-col justify-between gap-4 transition-all duration-300 ${glowClass} relative overflow-hidden`}
                  >
                    {/* Corner gradient glow */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-brand-accent/5 to-transparent rounded-bl-full pointer-events-none group-hover:opacity-100 opacity-50 transition-opacity" />

                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className={`p-2 rounded-xl ${accentClass.split(' ')[1]} border ${accentClass.split(' ')[2]} flex items-center justify-center shrink-0`}>
                          <Award className={`w-5 h-5 ${iconColor}`} />
                        </div>
                        <span className="font-mono text-[10px] text-zinc-500 shrink-0">{cert.date}</span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-display font-bold text-xs sm:text-sm text-zinc-100 group-hover:text-brand-accent transition-colors line-clamp-2">
                          {cert.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                          <ShieldCheck className="w-3 h-3 text-brand-accent shrink-0" />
                          <span>{cert.issuer}</span>
                        </div>
                      </div>

                      {/* Associated Skill Pills */}
                      {cert.skills && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {cert.skills.slice(0, 3).map((skill) => (
                            <span key={skill} className="px-1.5 py-0.5 rounded text-[9px] font-mono text-zinc-400 bg-zinc-800/30 border border-zinc-700/20">
                              {skill}
                            </span>
                          ))}
                          {cert.skills.length > 3 && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono text-zinc-500 bg-zinc-800/20 border border-zinc-700/10">
                              +{cert.skills.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t border-brand-border/30 pt-3 text-[10px] text-zinc-500">
                      <span className="font-mono text-xxs truncate max-w-[130px]">{cert.credentialId}</span>
                      <span className="text-brand-accent font-semibold group-hover:underline flex items-center gap-1">
                        Verify <span>&rarr;</span>
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
        )}

        {/* High-Fidelity Original PDF Resume Print View (Only visible during print / save to PDF) */}
        <div id="original-resume-print-layout" className="hidden print:block w-full bg-white text-slate-800 p-0 m-0 print:text-black font-sans leading-snug">
          {/* Header Gray Banner */}
          <div className="bg-[#f1f5f9] p-6 rounded-lg mb-6 border border-slate-200 flex flex-col md:flex-row justify-between items-start">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">MR. Sushant Dattatray Garde</h1>
              <p className="text-base text-emerald-700 font-semibold">Python Developer</p>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-3 md:mt-0 text-xxs text-slate-700 font-medium">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <a href="mailto:gardesushant1@gmail.com" className="text-slate-700 hover:underline">gardesushant1@gmail.com</a>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>9359096002</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>Aanand park, thergaon</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Linkedin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <a href="https://linkedin.com/in/sushantgarde" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:underline">linkedin.com/in/sushantgarde</a>
              </div>
              <div className="flex items-center gap-1.5">
                <Github className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <a href="https://github.com/sushantgarde" target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:underline">github.com/sushantgarde</a>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-500 text-[10px]">WEB:</span>
                <span className="text-slate-700">sushantgarde.dev</span>
              </div>
            </div>
          </div>

          {/* 2-Column Grid */}
          <div className="grid grid-cols-12 gap-6 text-xs">
            {/* Left Column (40% width approx) */}
            <div className="col-span-5 space-y-5">
              {/* EDUCATION */}
              <div className="space-y-2">
                <h2 className="text-xs font-bold text-slate-900 tracking-wider uppercase border-b border-slate-400 pb-0.5 flex items-center gap-1">
                  🎓 EDUCATION
                </h2>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 text-xxs">Nutan College of Engg. & Research</h3>
                  <p className="text-slate-700 text-xxs font-medium">B.Tech in CSE</p>
                  <div className="flex justify-between text-slate-600 text-xxs font-mono">
                    <span>7.63 CGPA</span>
                    <span>Pune</span>
                  </div>
                  <p className="text-slate-500 text-xxs">Expected Graduation: 2027</p>
                </div>
              </div>

              {/* SKILLS */}
              <div className="space-y-2">
                <h2 className="text-xs font-bold text-slate-900 tracking-wider uppercase border-b border-slate-400 pb-0.5 flex items-center gap-1">
                  🛠️ SKILLS
                </h2>
                <div className="space-y-1.5">
                  <div className="px-2 py-1.5 border border-slate-200 rounded bg-slate-50/50">
                    <span className="font-bold text-slate-900 text-[9px] block">Machine Learning:</span>
                    <p className="text-slate-600 text-xxs leading-snug">Python TensorFlow, PyTorch, Scikit-learn, Keras, OpenCV</p>
                  </div>
                  <div className="px-2 py-1.5 border border-slate-200 rounded bg-slate-50/50">
                    <span className="font-bold text-slate-900 text-[9px] block">Data & Visualization:</span>
                    <p className="text-slate-600 text-xxs leading-snug">NumPy, Pandas, Matplotlib, Seaborn</p>
                  </div>
                  <div className="px-2 py-1.5 border border-slate-200 rounded bg-slate-50/50">
                    <span className="font-bold text-slate-900 text-[9px] block">Web & Database:</span>
                    <p className="text-slate-600 text-xxs leading-snug">Flask, HTML/CSS/JS, SQL, MySQL</p>
                  </div>
                  <div className="px-2 py-1.5 border border-slate-200 rounded bg-slate-50/50">
                    <span className="font-bold text-slate-900 text-[9px] block">Tools & Platforms:</span>
                    <p className="text-slate-600 text-xxs leading-snug">Jupyter, Google Colab, VS Code, PyCharm, Render</p>
                  </div>
                  <div className="px-2 py-1.5 border border-slate-200 rounded bg-slate-50/50">
                    <span className="font-bold text-slate-900 text-[9px] block">Version Control:</span>
                    <p className="text-slate-600 text-xxs leading-snug">Git, GitHub</p>
                  </div>
                </div>
              </div>

              {/* CERTIFICATES */}
              <div className="space-y-2">
                <h2 className="text-xs font-bold text-slate-900 tracking-wider uppercase border-b border-slate-400 pb-0.5 flex items-center gap-1">
                  🏅 CERTIFICATES
                </h2>
                <ul className="space-y-1 list-disc list-inside pl-0.5 text-xxs text-slate-700 font-medium">
                  <li>IGNITE 2026 Hackathon – Winner</li>
                  <li>H2F National Level Hackathon – Top 25 Finalist</li>
                  <li>Machine Learning – GeeksforGeeks | Mar 2026</li>
                  <li>Enterprise-grade AI – IBM Workshop | Aug 2024</li>
                  <li>Data Analytics – Deloitte / Forage</li>
                  <li>Data Visualization – Tata / Forage</li>
                  <li>Participated in Dev-Dash Mini Hackathon</li>
                  <li>Data Science Workshop – GeeksforGeeks</li>
                  <li>Participated College Ideathon – Nutan College</li>
                </ul>
              </div>

              {/* PROFESSIONAL EXPERIENCE */}
              <div className="space-y-2">
                <h2 className="text-xs font-bold text-slate-900 tracking-wider uppercase border-b border-slate-400 pb-0.5 flex items-center gap-1">
                  💼 PROFESSIONAL EXPERIENCE
                </h2>
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline gap-1">
                    <h3 className="font-bold text-slate-950 text-xxs">Meta Coders Club</h3>
                    <span className="text-slate-500 text-[9px] font-mono">08/2024 – Pres.</span>
                  </div>
                  <p className="text-emerald-700 text-[9px] font-bold">Technical Head | Pune</p>
                  <p className="text-slate-600 text-xxs leading-snug">
                    Led technical operations of a coding club with 25 members (8 heads + cross-domain coordinators).
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (60% width approx) */}
            <div className="col-span-7 space-y-5">
              {/* SUMMARY */}
              <div className="space-y-2">
                <h2 className="text-xs font-bold text-slate-900 tracking-wider uppercase border-b border-slate-400 pb-0.5 flex items-center gap-1">
                  📝 SUMMARY
                </h2>
                <p className="text-slate-700 text-xxs sm:text-xs leading-relaxed text-justify font-medium">
                  Python Developer with hands-on experience in building scalable web applications using Flask, REST APIs, and SQL databases. Skilled in Machine Learning, automation, and backend development, with a strong foundation in data structures, algorithms, and problem-solving through real-world projects and hackathons.
                </p>
              </div>

              {/* PROJECTS */}
              <div className="space-y-4">
                <h2 className="text-xs font-bold text-slate-900 tracking-wider uppercase border-b border-slate-400 pb-0.5 flex items-center gap-1">
                  📁 PROJECTS
                </h2>
                
                <div className="space-y-3.5">
                  {/* Project 1 */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-slate-950 text-xxs leading-tight">AI-Powered Document Auditor & Citation Compliance Engine</h3>
                    </div>
                    <p className="text-[#a16207] text-[9px] font-mono font-semibold">
                      Technologies: Python, FastAPI, Ollama, SentenceTransformers, PyMuPDF, SQLite, SQLAlchemy
                    </p>
                    <ul className="space-y-0.5 list-disc list-inside pl-0.5 text-xxs text-slate-600">
                      <li>Built a scalable AI-powered document auditing platform automating compliance verification and citation validation for regulatory and policy documents.</li>
                      <li>Implemented semantic retrieval (SentenceTransformers) with Llama 3.1 reasoning via Ollama for citation-aware, evidence-backed compliance audit reports.</li>
                    </ul>
                  </div>

                  {/* Project 2 */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-slate-950 text-xxs leading-tight">Movie Review Sentiment Analyzer</h3>
                    </div>
                    <p className="text-[#a16207] text-[9px] font-mono font-semibold">
                      Technologies: Python, Scikit-learn, Flask, TMDB API, Render
                    </p>
                    <ul className="space-y-0.5 list-disc list-inside pl-0.5 text-xxs text-slate-600">
                      <li>Built a Logistic Regression model (~90% accuracy) for IMDB sentiment classification.</li>
                      <li>Integrated the TMDB API with the Flask backend for real-time review prediction and deployed it on Render.</li>
                    </ul>
                  </div>

                  {/* Project 3 */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-slate-950 text-xxs leading-tight">Searchalike: Image Similarity</h3>
                    </div>
                    <p className="text-[#a16207] text-[9px] font-mono font-semibold">
                      Technologies: Python, PyTorch, OpenCV, Scikit-image, Triplet Network, Object-Oriented Programming (OOP)
                    </p>
                    <ul className="space-y-0.5 list-disc list-inside pl-0.5 text-xxs text-slate-600">
                      <li>Developed a CBIR system using SIFT, ORB, and deep embeddings for image similarity and duplicate detection.</li>
                      <li>Implemented preprocessing and similarity metrics (Cosine/Euclidean) with threshold optimization.</li>
                    </ul>
                  </div>

                  {/* Project 4 */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-slate-950 text-xxs leading-tight">Attendance Marking System Via Cameras</h3>
                    </div>
                    <p className="text-[#a16207] text-[9px] font-mono font-semibold">
                      Technologies: Python, OpenCV, Pandas, Face Recognition
                    </p>
                    <ul className="space-y-0.5 list-disc list-inside pl-0.5 text-xxs text-slate-600">
                      <li>Developed a real-time face recognition system for automated attendance using camera feeds.</li>
                      <li>Generated timestamped Excel reports with accurate facial matching under varying conditions.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* LANGUAGES */}
              <div className="space-y-2">
                <h2 className="text-xs font-bold text-slate-900 tracking-wider uppercase border-b border-slate-400 pb-0.5 flex items-center gap-1">
                  🌐 LANGUAGES
                </h2>
                <p className="text-slate-800 text-xxs font-semibold">
                  English &nbsp;•&nbsp; Marathi &nbsp;•&nbsp; Hindi
                </p>
              </div>
            </div>
          </div>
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
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 print:hidden">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-brand-accent animate-pulse shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">Digital Credential Preview</h4>
                    <p className="font-mono text-[9px] text-zinc-500">Official Verification Record</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      document.body.classList.add('printing-certificate');
                      window.print();
                      setTimeout(() => {
                        document.body.classList.remove('printing-certificate');
                      }, 1000);
                    }}
                    className="p-2 bg-brand-accent/10 hover:bg-brand-accent/25 border border-brand-accent/20 rounded-xl text-brand-accent transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Cert</span>
                  </button>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-zinc-400 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* The Certificate Paper Canvas (Parchment badge) */}
              <div
                id="certificate-print-area"
                className="bg-[#fdfbf7] text-stone-900 border-8 border-double border-amber-850 p-6 sm:p-12 rounded-xl text-center relative overflow-hidden flex flex-col justify-between min-h-[500px] shadow-lg print:border-12 print:bg-white"
              >
                {/* Background decorative flourishes */}
                <div className="absolute top-2 left-2 w-16 h-16 border-t-2 border-l-2 border-amber-800/30 rounded-tl-sm pointer-events-none" />
                <div className="absolute top-2 right-2 w-16 h-16 border-t-2 border-r-2 border-amber-800/30 rounded-tr-sm pointer-events-none" />
                <div className="absolute bottom-2 left-2 w-16 h-16 border-b-2 border-l-2 border-amber-800/30 rounded-bl-sm pointer-events-none" />
                <div className="absolute bottom-2 right-2 w-16 h-16 border-b-2 border-r-2 border-amber-800/30 rounded-br-sm pointer-events-none" />

                {/* Header */}
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-amber-500/10 border-2 border-amber-600/40 flex items-center justify-center relative">
                      <Award className="w-8 h-8 text-amber-700" />
                    </div>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl tracking-widest text-amber-900 font-bold uppercase">
                    Certificate of Achievement
                  </h2>
                  <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-amber-800/40 to-transparent mx-auto" />
                  <p className="font-sans text-[10px] tracking-widest text-stone-500 font-bold uppercase">
                    This credential is proudly presented to
                  </p>
                </div>

                {/* Recipient */}
                <div className="space-y-3 my-6">
                  <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-950 italic tracking-tight underline decoration-double decoration-amber-800/20 underline-offset-8">
                    Sushant Dattatray Garde
                  </h1>
                  <p className="font-sans text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                    for demonstrating high-level proficiency, exceptional algorithmic problem-solving, and dedication during the execution and assessment of the program:
                  </p>
                  <h3 className="font-sans font-bold text-sm sm:text-base text-emerald-800 uppercase tracking-wide">
                    {selectedCert.name}
                  </h3>
                </div>

                {/* Footer and Seals */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-end pt-4 border-t border-stone-200/60">
                  <div className="text-center space-y-1">
                    <div className="font-serif text-stone-700 italic text-sm">Nutan College of Engg</div>
                    <div className="h-[1px] w-28 bg-stone-300 mx-auto" />
                    <span className="block font-sans text-[9px] text-stone-500 font-semibold uppercase">Authorized Issuer</span>
                  </div>

                  <div className="flex justify-center order-first sm:order-none">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 p-[3px] shadow-md flex items-center justify-center relative shrink-0">
                      <div className="w-full h-full rounded-full bg-amber-500 border border-amber-300/40 flex flex-col items-center justify-center text-[7px] text-amber-950 font-bold text-center leading-none p-1 uppercase">
                        <span>Verified</span>
                        <CheckCircle className="w-4 h-4 my-0.5 text-amber-950" />
                        <span>Credential</span>
                      </div>
                      <div className="absolute inset-1 rounded-full border border-dashed border-amber-950/20" />
                    </div>
                  </div>

                  <div className="text-center space-y-1">
                    <div className="font-serif text-stone-700 italic text-sm">Verification Board</div>
                    <div className="h-[1px] w-28 bg-stone-300 mx-auto" />
                    <span className="block font-sans text-[9px] text-stone-500 font-semibold uppercase">Registrar Authority</span>
                  </div>
                </div>

                {/* Verification Metadata Row */}
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[9px] text-stone-500 font-mono border-t border-stone-200/40 pt-4">
                  <div className="flex items-center gap-1.5">
                    <span className="font-sans font-bold text-stone-600">ISSUER:</span>
                    <span>{selectedCert.issuer}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-sans font-bold text-stone-600">ID:</span>
                    <span className="bg-stone-200/60 px-2 py-0.5 rounded text-stone-700 font-semibold">{selectedCert.credentialId}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-sans font-bold text-stone-600">DATE:</span>
                    <span>{selectedCert.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}