import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { FiChevronDown, FiBriefcase } from 'react-icons/fi';

const experiences = [
  {
    title: 'Web Developer Intern',
    company: 'Win Win Web',
    period: 'Dec 2023 — Jan 2024',
    description:
      'Enhanced user interface and experience through focused UI/UX design. Applied modern website design principles and best practices in hands-on projects.',
    details: [
      'Developed new design models to improve usability and aesthetics',
      'Improved front-end design proficiency and explored advanced UI/UX strategies',
      'Completed a 30-day internship delivering five design projects',
      'Employed creative techniques to enhance web development projects',
    ],
    color: '#3b82f6',
  },
  {
    title: 'UI/UX Designer Intern',
    company: 'ProEdge NextGen',
    period: 'Jan 2025 — Feb 2025',
    description:
      'Completed 30-day internship delivering five design projects, enhancing front-end design proficiency and exploring advanced UI/UX strategies.',
    details: [
      'Applied creativity and technical expertise in web development',
      'Created wireframes and prototypes for web and mobile applications',
      'Conducted user research to gather insights on user needs and behaviors',
      'Collaborated with developers to ensure design feasibility and implementation',
    ],
    color: '#8b5cf6',
  },
  {
    title: 'Engineering Intern',
    company: 'Srinar Electronic Pvt Ltd',
    period: 'June 2025 — July 2026',
    description:
      'Gained hands-on experience with electronic systems and industrial workflows. Assisted in hardware testing and quality assurance procedures.',
    details: [
      'Worked with electronic systems and industrial workflows',
      'Assisted in hardware testing and quality assurance',
      'Strengthened knowledge of engineering processes and hardware components',
    ],
    color: '#22d3ee',
  },
];

function TimelineCard({ exp, index }) {
  const [expanded, setExpanded] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={`flex items-start gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex-1 glass-card p-6 group hover:scale-[1.02] transition-transform duration-300"
      >
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${exp.color}20`, color: exp.color }}
          >
            <FiBriefcase size={18} />
          </div>
          <div>
            <h3
              className="text-lg font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {exp.title}
            </h3>
            <p className="text-sm" style={{ color: exp.color }}>
              {exp.company}
            </p>
          </div>
        </div>

        <p className="text-xs font-medium mb-3 tracking-wide" style={{ color: 'var(--text-secondary)' }}>
          {exp.period}
        </p>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {exp.description}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="hoverable flex items-center gap-1 mt-4 text-sm font-medium transition-colors"
          style={{ color: exp.color }}
        >
          {expanded ? 'Show Less' : 'Show More'}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <FiChevronDown size={16} />
          </motion.span>
        </button>

        <motion.div
          initial={false}
          animate={{
            height: expanded ? 'auto' : 0,
            opacity: expanded ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <ul className="mt-3 space-y-2">
            {exp.details.map((detail, i) => (
              <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                {detail}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="hidden md:flex flex-col items-center"
      >
        <div
          className="w-4 h-4 rounded-full border-2 flex-shrink-0"
          style={{ borderColor: exp.color, background: `${exp.color}30` }}
        />
        <div className="w-px h-24" style={{ background: 'var(--border)' }} />
      </motion.div>

      <div className="hidden md:block flex-1" />
    </div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="relative" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span
            className="text-sm font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: 'var(--accent)' }}
          >
            Experience
          </span>
          <h2 className="section-title" style={{ color: 'var(--text-primary)' }}>
            Professional <span style={{ color: 'var(--accent)' }}>Journey</span>
          </h2>
        </motion.div>

        <div className="space-y-8 md:space-y-0">
          {experiences.map((exp, i) => (
            <TimelineCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
