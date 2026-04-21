import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    id: '01',
    role: 'AI / ML Intern',
    company: 'VIP.S Tech Pvt Ltd',
    period: 'Dec 2025 – Jan 2026',
    type: 'Internship',
    color: 'from-red-500 to-orange-500',
    points: [
      'Built Machine Learning models for prediction and classification tasks.',
      'Improved model performance through feature engineering and hyperparameter tuning.',
      'Evaluated models using industry-standard metrics: Accuracy, Precision, Recall, F1-score.',
      'Developed end-to-end ML pipelines for streamlined model deployment.',
    ],
  },
  {
    id: '02',
    role: 'Data Analyst Intern',
    company: 'Codework Pvt Ltd',
    period: 'Jun 2025 – Jul 2025',
    type: 'Internship',
    color: 'from-purple-500 to-pink-500',
    points: [
      'Cleaned and analyzed large datasets to uncover actionable business insights.',
      'Performed comprehensive Exploratory Data Analysis (EDA) across multiple domains.',
      'Built interactive dashboards and reports to communicate findings to stakeholders.',
    ],
  },
];

export default function Experience() {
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

      const cards = sectionRef.current.querySelectorAll('.exp-card');
      tl.fromTo(
        cards,
        { opacity: 0, x: -60 },
        { opacity: 1, x: 0, duration: 1, stagger: 0.2, ease: 'power3.out' },
        '-=0.6'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="w-full min-h-screen bg-[#030303] py-32 px-6 md:px-12 lg:px-24 flex flex-col justify-center relative overflow-hidden"
    >
      {/* Background ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="max-w-[90rem] mx-auto w-full relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-bold tracking-tighter text-white font-sans leading-none drop-shadow-lg mb-4">
              Work{' '}
              <span className="font-serif italic font-light opacity-80 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white pr-2">
                Experience
              </span>
            </h2>
          </div>
          <p className="text-gray-400 font-light tracking-wide text-base md:text-lg max-w-sm mt-6 md:mt-0 leading-relaxed md:text-right">
            Hands-on internships where theory met real-world impact.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-white/10 hidden md:block" />

          <div className="flex flex-col gap-12">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="exp-card relative md:pl-24 group">
                {/* Timeline dot */}
                <div className={`hidden md:flex absolute left-[26px] top-6 w-5 h-5 rounded-full bg-gradient-to-br ${exp.color} items-center justify-center shadow-lg`}>
                  <div className="w-2 h-2 rounded-full bg-black" />
                </div>

                {/* Card */}
                <div className="relative rounded-xl border border-white/10 bg-white/[0.03] p-8 hover:border-white/20 hover:bg-white/[0.06] transition-all duration-500 overflow-hidden">
                  {/* Glow accent */}
                  <div className={`absolute -top-10 -left-10 w-40 h-40 rounded-full bg-gradient-to-br ${exp.color} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity duration-500`} />

                  {/* Header row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <span className={`inline-block text-xs font-bold tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r ${exp.color} mb-2`}>
                        {exp.type} · {exp.id}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white font-sans">
                        {exp.role}
                      </h3>
                      <p className="text-gray-400 text-base font-light mt-1">{exp.company}</p>
                    </div>
                    <span className="shrink-0 px-4 py-1.5 rounded-full border border-white/10 text-gray-400 text-sm font-mono tracking-wide">
                      {exp.period}
                    </span>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-br ${exp.color} opacity-60`} />
                        <span className="text-gray-400 text-sm md:text-base font-light leading-relaxed">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
