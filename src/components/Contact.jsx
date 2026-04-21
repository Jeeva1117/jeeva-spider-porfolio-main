import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = '917418573315';

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef    = useRef(null);
  const btnRef     = useRef(null);

  // ── Controlled form state ──────────────────────────────────────────────────
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'sent'

  // ── Scroll entrance animation (unchanged) ──────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });
      const elements = sectionRef.current.querySelectorAll('.animate-element');
      tl.fromTo(elements,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // ── Field change handler ───────────────────────────────────────────────────
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFields((prev) => ({ ...prev, [id]: value }));
    // Clear the error for the field being edited
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }));
  };

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = () => {
    const newErrors = {};
    if (!fields.name.trim())    newErrors.name    = 'Name is required.';
    if (!fields.email.trim())   newErrors.email   = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(fields.email))
                                newErrors.email   = 'Enter a valid email.';
    if (!fields.message.trim()) newErrors.message = 'Message is required.';
    return newErrors;
  };

  // ── Submit → WhatsApp redirect ─────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Shake the button to signal error
      gsap.fromTo(btnRef.current,
        { x: -8 },
        { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' }
      );
      return;
    }

    // Show loading state
    setStatus('loading');

    // Brief loading delay for UX feedback, then open WhatsApp
    setTimeout(() => {
      const text =
        `Hello Jeevanantham,\n` +
        `You have received a new message from your portfolio:\n\n` +
        `Name: ${fields.name}\n` +
        `Email: ${fields.email}\n` +
        `Message: ${fields.message}`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');

      // Mark as sent, then reset
      setStatus('sent');
      setFields({ name: '', email: '', message: '' });
      setErrors({});

      // After 2.5 s, return button to idle
      setTimeout(() => setStatus('idle'), 2500);
    }, 800);
  };

  // ── Derived button content ─────────────────────────────────────────────────
  const buttonLabel = {
    idle:    { text: 'Transmit Message', icon: 'send' },
    loading: { text: 'Opening WhatsApp…', icon: 'spinner' },
    sent:    { text: 'Message Sent!',     icon: 'check' },
  }[status];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#030303] flex items-center justify-center py-24 px-6 md:px-12 overflow-hidden"
    >
      {/* Intense Background Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
        <div className="w-[800px] h-[500px] bg-red-600/10 rounded-full blur-[150px] mix-blend-screen opacity-50" />
      </div>

      <div className="max-w-2xl w-full relative z-10 flex flex-col items-center text-center">

        {/* Header Block */}
        <div className="mb-12 animate-element">
          <p className="text-red-500 font-mono text-sm tracking-[0.3em] uppercase font-bold mb-4">
            [ Encrypted Channel ]
          </p>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white font-sans leading-none mb-6 drop-shadow-xl">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white font-serif italic pr-2">Connect</span>
          </h2>
          <p className="text-gray-400 font-light text-lg tracking-wide leading-relaxed max-w-xl mx-auto">
            Have a project that needs AI, a dataset that needs insights, or just want to connect? My inbox is always open. Let's build something intelligent together.
          </p>
        </div>

        {/* Form Block */}
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="w-full flex flex-col space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Name Input */}
            <div className="flex flex-col gap-1 animate-element">
              <div className="relative group">
                <input
                  type="text"
                  id="name"
                  value={fields.name}
                  onChange={handleChange}
                  className={`peer w-full bg-white/5 border text-white text-base rounded-xl px-5 py-4 outline-none transition-all duration-300 focus:bg-white/10 placeholder-transparent ${
                    errors.name
                      ? 'border-red-500/80 shadow-[0_0_16px_rgba(239,68,68,0.25)]'
                      : 'border-white/5 focus:border-red-500/50 focus:shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                  }`}
                  placeholder="Name"
                />
                <label
                  htmlFor="name"
                  className="absolute left-5 top-4 text-gray-500 text-base pointer-events-none transition-all duration-300 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-red-400 peer-valid:-top-3 peer-valid:text-xs peer-valid:text-gray-400 bg-[#030303] px-1 rounded"
                >
                  Name
                </label>
              </div>
              {errors.name && (
                <p className="text-left text-xs text-red-400 font-light pl-1 mt-0.5">{errors.name}</p>
              )}
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-1 animate-element">
              <div className="relative group">
                <input
                  type="email"
                  id="email"
                  value={fields.email}
                  onChange={handleChange}
                  className={`peer w-full bg-white/5 border text-white text-base rounded-xl px-5 py-4 outline-none transition-all duration-300 focus:bg-white/10 placeholder-transparent ${
                    errors.email
                      ? 'border-red-500/80 shadow-[0_0_16px_rgba(239,68,68,0.25)]'
                      : 'border-white/5 focus:border-red-500/50 focus:shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                  }`}
                  placeholder="Email"
                />
                <label
                  htmlFor="email"
                  className="absolute left-5 top-4 text-gray-500 text-base pointer-events-none transition-all duration-300 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-red-400 peer-valid:-top-3 peer-valid:text-xs peer-valid:text-gray-400 bg-[#030303] px-1 rounded"
                >
                  Email
                </label>
              </div>
              {errors.email && (
                <p className="text-left text-xs text-red-400 font-light pl-1 mt-0.5">{errors.email}</p>
              )}
            </div>
          </div>

          {/* Message Textarea */}
          <div className="flex flex-col gap-1 animate-element">
            <div className="relative group">
              <textarea
                id="message"
                rows="5"
                value={fields.message}
                onChange={handleChange}
                className={`peer w-full bg-white/5 border text-white text-base rounded-xl px-5 py-4 outline-none transition-all duration-300 focus:bg-white/10 placeholder-transparent resize-none ${
                  errors.message
                    ? 'border-red-500/80 shadow-[0_0_16px_rgba(239,68,68,0.25)]'
                    : 'border-white/5 focus:border-red-500/50 focus:shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                }`}
                placeholder="Message"
              />
              <label
                htmlFor="message"
                className="absolute left-5 top-4 text-gray-500 text-base pointer-events-none transition-all duration-300 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-red-400 peer-valid:-top-3 peer-valid:text-xs peer-valid:text-gray-400 bg-[#030303] px-1 rounded"
              >
                Message
              </label>
            </div>
            {errors.message && (
              <p className="text-left text-xs text-red-400 font-light pl-1 mt-0.5">{errors.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="animate-element pt-4 flex justify-center">
            <button
              ref={btnRef}
              type="submit"
              disabled={status === 'loading'}
              className={`relative group overflow-hidden rounded-full w-full md:w-auto px-12 py-4 border bg-black text-white text-sm uppercase tracking-[0.2em] font-medium transition-all duration-500 shadow-[0_0_0_rgba(239,68,68,0)] disabled:cursor-not-allowed ${
                status === 'sent'
                  ? 'border-green-500/60 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:border-green-500'
                  : 'border-red-500/30 hover:scale-[1.02] hover:border-red-500 hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]'
              }`}
            >
              {/* Animated Inner Sweep */}
              <span className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-red-600/20 to-red-600/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />

              <span className="relative z-10 flex items-center justify-center space-x-3">
                <span>{buttonLabel.text}</span>

                {/* Send icon */}
                {buttonLabel.icon === 'send' && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300 text-red-500">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                )}

                {/* Spinner icon */}
                {buttonLabel.icon === 'spinner' && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-spin text-red-400">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                )}

                {/* Check icon */}
                {buttonLabel.icon === 'check' && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-400">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </span>
            </button>
          </div>

          {/* WhatsApp hint */}
          <p className="text-gray-600 text-xs tracking-wide font-light animate-element">
            ↗ This will open WhatsApp with your message pre-filled
          </p>

        </form>

        {/* ── Contact Details Strip ─────────────────────────────────────── */}
        <div className="w-full mt-16 pt-10 border-t border-white/10 animate-element">
          <p className="text-red-500 font-mono text-xs tracking-[0.3em] uppercase font-bold mb-8 text-center">
            [ Direct Channels ]
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Phone */}
            <a
              href="tel:+917418573315"
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-red-500/40 hover:bg-white/5 transition-all duration-400"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-xs tracking-widest uppercase font-mono mb-1">Phone</p>
                <p className="text-gray-200 text-sm font-medium group-hover:text-white transition-colors duration-300">+91 74185 73315</p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:arjunjeeva33@gmail.com"
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-red-500/40 hover:bg-white/5 transition-all duration-400"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-xs tracking-widest uppercase font-mono mb-1">Email</p>
                <p className="text-gray-200 text-sm font-medium group-hover:text-white transition-colors duration-300 break-all">arjunjeeva33@gmail.com</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/jeevanantham-arjunkumar-33aj"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-red-500/40 hover:bg-white/5 transition-all duration-400"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-xs tracking-widest uppercase font-mono mb-1">LinkedIn</p>
                <p className="text-gray-200 text-sm font-medium group-hover:text-white transition-colors duration-300">jeevanantham-arjunkumar</p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Jeeva1117"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-red-500/40 hover:bg-white/5 transition-all duration-400"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center group-hover:bg-red-500/20 transition-colors duration-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-red-400">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-xs tracking-widest uppercase font-mono mb-1">GitHub</p>
                <p className="text-gray-200 text-sm font-medium group-hover:text-white transition-colors duration-300">Jeeva1117</p>
              </div>
            </a>

          </div>
        </div>

      </div>

      {/* Shimmer keyframe */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </section>
  );
}
