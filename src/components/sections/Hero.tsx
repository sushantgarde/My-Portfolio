import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code, Cpu, Terminal } from 'lucide-react';

interface HeroProps {
  onNavigate: (tab: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }[] = [];

    // Create particles
    const particleCount = Math.min(60, Math.floor((width * height) / 15000));
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    let mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
      }
    });
    resizeObserver.observe(canvas.parentElement || document.body);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw interactive grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 50;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        
        // Particle motion
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce boundaries
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw particle node
        ctx.fillStyle = `rgba(16, 185, 129, ${p1.alpha})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect particles to mouse
        const dxMouse = p1.x - mouse.x;
        const dyMouse = p1.y - mouse.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 180) {
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - distMouse / 180) * 0.15})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Connect neighboring particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 120) * 0.05})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      if (canvas) canvas.removeEventListener('mouseleave', handleMouseLeave);
      resizeObserver.disconnect();
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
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

  return (
    <section id="hero-section" className="relative min-h-screen flex items-center justify-center pt-24 px-6 overflow-hidden">
      {/* Interactive Background Canvas */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="w-full h-full block opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/0 via-brand-bg/40 to-brand-bg pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] radial-glow opacity-60 pointer-events-none" />
      </div>

      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <motion.div
          id="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Badge Label */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-card border border-brand-border text-xs font-mono text-brand-accent mb-2 shadow-inner">
            <Cpu className="w-3.5 h-3.5" />
            <span className="tracking-wide uppercase font-semibold">Python Developer & AI Engineer</span>
          </motion.div>

          {/* Headline Display */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-bold tracking-tight text-white leading-[1.1]"
          >
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-emerald-400 to-teal-400">Production-Grade</span> AI & Backend Systems
          </motion.h1>

          {/* Subheading copy */}
          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Hi, I’m <span className="text-white font-semibold">Sushant Dattatray Garde</span>. I build robust machine learning models, design secure APIs, and write clean, scalable software systems optimized for performance.
          </motion.p>

          {/* Floating tags */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-3 pt-2 text-xxs font-mono text-zinc-500"
          >
            <div className="flex items-center space-x-1 px-2 py-1 rounded bg-brand-card border border-brand-border">
              <Terminal className="w-3 h-3 text-brand-accent" />
              <span>FastAPI / Flask</span>
            </div>
            <div className="flex items-center space-x-1 px-2 py-1 rounded bg-brand-card border border-brand-border">
              <Code className="w-3 h-3 text-brand-accent" />
              <span>PyTorch & NLP</span>
            </div>
            <div className="flex items-center space-x-1 px-2 py-1 rounded bg-brand-card border border-brand-border">
              <Cpu className="w-3 h-3 text-brand-accent" />
              <span>Local LLM Orchestration</span>
            </div>
          </motion.div>

          {/* Action CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
          >
            <button
              id="hero-projects-cta"
              onClick={() => onNavigate('projects')}
              className="w-full sm:w-auto px-6 py-3.5 bg-brand-accent text-brand-bg hover:bg-brand-accent/90 transition-all font-sans text-sm font-semibold rounded-lg flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-brand-accent/20 cursor-pointer group"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              id="hero-contact-cta"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-3.5 bg-brand-card hover:bg-brand-border border border-brand-border hover:border-zinc-700 text-white transition-all font-sans text-sm font-semibold rounded-lg flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Get in Touch</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-zinc-500">
        <span className="text-xxs font-mono tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 border border-zinc-700 rounded-full flex justify-center p-1">
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1.5 h-1.5 bg-brand-accent rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
