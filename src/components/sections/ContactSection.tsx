import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Github, Linkedin, FileText } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.message) {
    setFormState('error');
    setErrorMessage('Please fill in all mandatory input fields (Name, Email, Message).');
    return;
  }

  setFormState('submitting');

  emailjs
    .send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject || '(No subject)',
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setFormState('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      setFormState('error');
      setErrorMessage('A transmission error occurred. Please try again or email directly.');
    });
};

  const contactDetails = [
    {
      icon: Mail,
      label: 'Email Inquiries',
      value: 'gardesushant1@gmail.com',
      href: 'mailto:gardesushant1@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone Contact',
      value: '+91 9359096002',
      href: 'tel:+919359096002'
    },
    {
      icon: MapPin,
      label: 'Primary Location',
      value: 'Thergaon, Pune, India',
      href: 'https://maps.google.com/?q=Thergaon,Pune'
    }
  ];

  return (
    <section id="contact-section" className="py-24 px-6 bg-brand-bg min-h-screen relative overflow-hidden">
      {/* Background glow shadow */}
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] radial-glow opacity-25 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-16">
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Get In Touch
          </h1>
          <p className="font-sans text-sm text-zinc-400">
            Have an open opportunity, an internship offer, or a complex system that needs engineering? Drop a transmission below.
          </p>
          <div className="flex justify-center pt-1">
            <a
              id="contact-resume-download"
              href="/sushant-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-accent/10 hover:bg-brand-accent/20 border border-brand-accent/20 rounded-xl text-sm font-semibold text-brand-accent transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>

        {/* Form and info split container */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Contact Details Panel (2 Cols) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4 text-left">
              <h3 className="font-display font-bold text-xl text-white">Direct Transmissions</h3>
              <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                Feel free to reach out via the secure contact form, or connect with me directly using the verified links below.
              </p>
            </div>

            {/* Coordinates list */}
            <div className="space-y-4">
              {contactDetails.map((detail, idx) => {
                const IconComponent = detail.icon;
                return (
                  <div
                    id={`contact-detail-card-${idx}`}
                    key={detail.label}
                    className="flex items-center space-x-4 p-4 rounded-xl bg-brand-card border border-brand-border"
                  >
                    <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-brand-border flex items-center justify-center text-brand-accent">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="block text-xxs font-mono text-zinc-500">{detail.label}</span>
                      <a
                        href={detail.href}
                        className="text-xs font-semibold text-white hover:text-brand-accent transition-colors"
                      >
                        {detail.value}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social links block */}
            <div className="space-y-4">
              <h4 className="font-display font-bold text-xs tracking-wider uppercase text-zinc-400">Secure Profiles</h4>
              <div className="flex gap-4">
                <a
                  id="contact-github"
                  href="https://github.com/sushantgarde"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-brand-card hover:bg-zinc-900 border border-brand-border hover:border-zinc-700 rounded-xl text-xs font-semibold text-zinc-300 hover:text-white flex items-center space-x-2 transition-all cursor-pointer"
                >
                  <Github className="w-4.5 h-4.5" />
                  <span>GitHub</span>
                </a>
                <a
                  id="contact-linkedin"
                  href="https://linkedin.com/in/sushantgarde"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-brand-card hover:bg-zinc-900 border border-brand-border hover:border-zinc-700 rounded-xl text-xs font-semibold text-zinc-300 hover:text-white flex items-center space-x-2 transition-all cursor-pointer"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form Panel (3 Cols) */}
          <div className="lg:col-span-3 bg-brand-card border border-brand-border p-6 sm:p-8 rounded-2xl shadow-xl">
            <AnimatePresence mode="wait">
              {formState === 'success' ? (
                <motion.div
                  id="contact-success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">Transmission Successful</h3>
                  <p className="font-sans text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed">
                    Thank you! Your message has been sent. I will review it and reply as soon as possible.
                  </p>
                  <button
                    id="contact-success-reset-btn"
                    onClick={() => setFormState('idle')}
                    className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-brand-border text-xs font-semibold text-white rounded-lg cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  id="contact-active-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name input */}
                    <div className="space-y-2">
                      <label htmlFor="form-name" className="text-xxs font-mono text-zinc-500 block">Full Name *</label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-zinc-950 border border-brand-border hover:border-zinc-700 focus:border-brand-accent focus:outline-none rounded-xl text-xs font-sans text-white transition-all placeholder:text-zinc-600"
                      />
                    </div>

                    {/* Email input */}
                    <div className="space-y-2">
                      <label htmlFor="form-email" className="text-xxs font-mono text-zinc-500 block">Email Address *</label>
                      <input
                        id="form-email"
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-zinc-950 border border-brand-border hover:border-zinc-700 focus:border-brand-accent focus:outline-none rounded-xl text-xs font-sans text-white transition-all placeholder:text-zinc-600"
                      />
                    </div>
                  </div>

                  {/* Subject input */}
                  <div className="space-y-2">
                    <label htmlFor="form-subject" className="text-xxs font-mono text-zinc-500 block">Subject</label>
                    <input
                      id="form-subject"
                      type="text"
                      placeholder="Collaboration opportunity / Internship offer"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-brand-border hover:border-zinc-700 focus:border-brand-accent focus:outline-none rounded-xl text-xs font-sans text-white transition-all placeholder:text-zinc-600"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label htmlFor="form-message" className="text-xxs font-mono text-zinc-500 block">Message Text *</label>
                    <textarea
                      id="form-message"
                      required
                      rows={5}
                      placeholder="Hi Sushant, I came across your portfolio..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-950 border border-brand-border hover:border-zinc-700 focus:border-brand-accent focus:outline-none rounded-xl text-xs font-sans text-white transition-all placeholder:text-zinc-600 resize-none leading-relaxed"
                    />
                  </div>

                  {/* Error Notification banner */}
                  {formState === 'error' && (
                    <motion.div
                      id="form-error-banner"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-950/30 border border-red-500/20 rounded-xl text-red-400 text-xs flex items-start space-x-2.5"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <button
                    id="form-submit-btn"
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="w-full py-3.5 bg-brand-accent text-brand-bg hover:bg-brand-accent/90 disabled:opacity-55 transition-all font-sans text-sm font-semibold rounded-xl flex items-center justify-center space-x-2 cursor-pointer hover:shadow-lg hover:shadow-brand-accent/10"
                  >
                    <Send className="w-4 h-4" />
                    <span>{formState === 'submitting' ? 'Transmitting...' : 'Send Transmission'}</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}