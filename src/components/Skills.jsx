import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SKILL_GROUPS = [
  {
    category: 'Artificial Intelligence',
    icon: '🤖',
    color: 'from-red-500 to-orange-500',
    skills: [
      'Intelligent System Design',
      'Problem Solving with AI',
      'Model Optimization & Tuning',
      'Real-time AI App Development',
    ],
  },
  {
    category: 'Machine Learning',
    icon: '📊',
    color: 'from-purple-500 to-pink-500',
    skills: [
      'Supervised Learning (Regression, Classification)',
      'Unsupervised Learning (Clustering)',
      'Model Evaluation (Accuracy, F1, Recall)',
      'Cross-Validation & Hyperparameter Tuning',
      'Feature Engineering',
    ],
  },
  {
    category: 'Deep Learning',
    icon: '🧠',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      'Neural Networks (ANN)',
      'Convolutional Neural Networks (CNN)',
      'TensorFlow & Keras',
      'Deep Learning Architectures',
    ],
  },
  {
    category: 'NLP & Generative AI',
    icon: '🗣️',
    color: 'from-green-500 to-teal-500',
    skills: [
      'Text Preprocessing & Cleaning',
      'Tokenization & TF-IDF',
      'Transformer Models (Basics)',
      'Retrieval-Augmented Generation (RAG)',
    ],
  },
  {
    category: 'Data Analysis & Visualization',
    icon: '📈',
    color: 'from-yellow-500 to-amber-500',
    skills: [
      'Exploratory Data Analysis (EDA)',
      'Data Cleaning & Preprocessing',
      'Matplotlib & Seaborn',
      'Insight Generation & Reporting',
    ],
  },
  {
    category: 'Programming & Tools',
    icon: '💻',
    color: 'from-indigo-500 to-violet-500',
    skills: [
      'Python',
      'SQL',
      'FastAPI',
      'Pandas & NumPy',
    ],
  },
];

export default function Skills() {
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

      const cards = sectionRef.current.querySelectorAll('.skill-card');
      tl.fromTo(
        cards,
        { opacity: 0, y: 60, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.12, ease: 'power3.out' },
        '-=0.6'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="w-full min-h-screen bg-black py-32 px-6 md:px-12 lg:px-24 flex flex-col justify-center relative overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-red-900/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      <div className="max-w-[90rem] mx-auto w-full relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-bold tracking-tighter text-white font-sans leading-none drop-shadow-lg mb-4">
              Technical{' '}
              <span className="font-serif italic font-light opacity-80 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white pr-2">
                Arsenal
              </span>
            </h2>
          </div>
          <p className="text-gray-400 font-light tracking-wide text-base md:text-lg max-w-sm mt-6 md:mt-0 leading-relaxed md:text-right">
            A curated stack of AI and data tools refined through real-world projects.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={idx}
              className="skill-card relative rounded-xl border border-white/10 bg-white/[0.03] p-8 hover:border-white/20 hover:bg-white/[0.06] transition-all duration-500 group overflow-hidden"
            >
              {/* Subtle corner glow */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${group.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity duration-500`} />

              {/* Icon + Category */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{group.icon}</span>
                <h3 className={`text-sm font-bold tracking-[0.15em] uppercase text-transparent bg-clip-text bg-gradient-to-r ${group.color}`}>
                  {group.category}
                </h3>
              </div>

              {/* Skills list */}
              <ul className="space-y-3">
                {group.skills.map((skill, i) => (
                  <li key={i} className="flex items-start gap-3 group/item">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-br ${group.color} opacity-60 group-hover/item:opacity-100 transition-opacity duration-300`} />
                    <span className="text-gray-400 text-sm md:text-base font-light leading-relaxed group-hover/item:text-gray-200 transition-colors duration-300">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
