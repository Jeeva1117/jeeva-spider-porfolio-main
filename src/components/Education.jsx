import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EDUCATION = [
  {
    degree: 'B.Tech – Artificial Intelligence & Data Science',
    institution: 'Gojan School of Business and Technology',
    period: '2023 – 2027',
    cgpa: '8.3',
    icon: '🎓',
    color: 'from-red-500 to-orange-500',
    highlights: [
      'Specialization in AI, Machine Learning, and Data Science',
      'Hands-on project work in NLP and real-time AI systems',
      'Consistent academic performer with 8.3 CGPA',
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: 'Programming in Python',
    issuer: 'Meta',
    icon: '🐍',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Machine Learning & Generative AI',
    issuer: 'IBM',
    icon: '🤖',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Google Data Analytics',
    issuer: 'Google / Coursera',
    icon: '📊',
    color: 'from-green-500 to-teal-500',
  },
  {
    title: 'Business Forecasting',
    issuer: 'NPTEL',
    icon: '📈',
    color: 'from-yellow-500 to-amber-500',
  },
];

export default function Education() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );

      const cards = sectionRef.current.querySelectorAll('.edu-card');
      tl.fromTo(
        cards,
        { opacity: 0, y: 60, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.15, ease: 'power3.out' },
        '-=0.6'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="w-full min-h-screen bg-black py-32 px-6 md:px-12 lg:px-24 flex flex-col justify-center relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-900/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-[90rem] mx-auto w-full relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-bold tracking-tighter text-white font-sans leading-none drop-shadow-lg mb-4">
              Education &{' '}
              <span className="font-serif italic font-light opacity-80 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white pr-2">
                Certifications
              </span>
            </h2>
          </div>
          <p className="text-gray-400 font-light tracking-wide text-base md:text-lg max-w-sm mt-6 md:mt-0 leading-relaxed md:text-right">
            Academic foundation backed by industry-recognized credentials.
          </p>
        </div>

        {/* Education Cards */}
        <div className="mb-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-red-500/80 font-mono mb-8">[ Academic Background ]</p>
          <div className="grid grid-cols-1 gap-8">
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                className="edu-card relative rounded-xl border border-white/10 bg-white/[0.03] p-8 hover:border-white/20 hover:bg-white/[0.06] transition-all duration-500 group overflow-hidden"
              >
                <div className={`absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gradient-to-br ${edu.color} opacity-5 blur-3xl group-hover:opacity-10 transition-opacity duration-500`} />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{edu.icon}</span>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight font-sans">
                          {edu.degree}
                        </h3>
                        <p className="text-gray-400 font-light mt-1">{edu.institution}</p>
                      </div>
                    </div>
                    <ul className="space-y-2 mt-4">
                      {edu.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-br ${edu.color} opacity-60`} />
                          <span className="text-gray-400 text-sm md:text-base font-light">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-row md:flex-col items-center md:items-end gap-4 shrink-0">
                    <span className="px-4 py-1.5 rounded-full border border-white/10 text-gray-400 text-sm font-mono">
                      {edu.period}
                    </span>
                    <div className="text-center">
                      <p className={`text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br ${edu.color}`}>
                        {edu.cgpa}
                      </p>
                      <p className="text-gray-500 text-xs tracking-widest uppercase mt-1">CGPA</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-red-500/80 font-mono mb-8">[ Certifications ]</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <div
                key={idx}
                className="edu-card relative rounded-xl border border-white/10 bg-white/[0.03] p-6 hover:border-white/20 hover:bg-white/[0.06] transition-all duration-500 group overflow-hidden"
              >
                <div className={`absolute -top-8 -right-8 w-28 h-28 rounded-full bg-gradient-to-br ${cert.color} opacity-5 blur-2xl group-hover:opacity-15 transition-opacity duration-500`} />
                <span className="text-2xl mb-4 block">{cert.icon}</span>
                <h4 className="text-white font-semibold text-sm md:text-base leading-snug mb-2">
                  {cert.title}
                </h4>
                <p className={`text-xs font-bold tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r ${cert.color}`}>
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
