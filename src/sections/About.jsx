import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

const skills = [
  { name: 'Python', level: 85, color: '#3b82f6' },
  { name: 'Java', level: 75, color: '#6366f1' },
  { name: 'HTML/CSS', level: 90, color: '#22d3ee' },
  { name: 'MongoDB', level: 70, color: '#10b981' },
  { name: 'UI/UX Design', level: 88, color: '#f59e0b' },
  { name: 'Machine Learning', level: 72, color: '#ec4899' },
];

function AnimatedCounter({ target, inView }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span>{count}%</span>;
}

function RadialProgress({ skill, index, inView }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (inView ? (skill.level / 100) * circumference : circumference);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="hoverable flex flex-col items-center gap-3 group"
    >
      <div className="relative w-[130px] h-[130px]">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth="8"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={skill.color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: 'stroke-dashoffset 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              filter: `drop-shadow(0 0 6px ${skill.color}40)`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-xl font-bold transition-all duration-300 group-hover:scale-110"
            style={{ color: skill.color }}
          >
            <AnimatedCounter target={skill.level} inView={inView} />
          </span>
        </div>
      </div>
      <span
        className="text-sm font-medium text-center"
        style={{ color: 'var(--text-secondary)' }}
      >
        {skill.name}
      </span>
    </motion.div>
  );
}

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="relative" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex-1"
            ref={ref}
          >
            <span
              className="text-sm font-semibold tracking-widest uppercase mb-4 block"
              style={{ color: 'var(--accent)' }}
            >
              About Me
            </span>
            <h2 className="section-title" style={{ color: 'var(--text-primary)' }}>
              Designing the
              <br />
              <span style={{ color: 'var(--accent)' }}>Future</span>
            </h2>
            <p
              className="text-lg leading-relaxed mt-6"
              style={{ color: 'var(--text-secondary)' }}
            >
              I'm a dynamic and creative engineering professional pursuing B.E. in Computer
              and Communication Engineering at Sri Sairam Institute of Technology, Chennai.
            </p>
            <p
              className="text-base leading-relaxed mt-4"
              style={{ color: 'var(--text-secondary)' }}
            >
              Proficient in Python and front-end design, I excel in innovative problem‑solving
              and user‑centered design. I've delivered five impactful design projects during
              internships, enhancing UI/UX strategies and collaborating effectively with
              developers.
            </p>

            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { num: '7.73', label: 'CGPA' },
                { num: '5+', label: 'Projects' },
                { num: '3', label: 'Internships' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card p-4 text-center group hover:scale-105 transition-transform duration-300"
                >
                  <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                    {stat.num}
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1"
          >
            <span
              className="text-sm font-semibold tracking-widest uppercase mb-6 block"
              style={{ color: 'var(--accent)' }}
            >
              Skills
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {skills.map((skill, i) => (
                <RadialProgress key={skill.name} skill={skill} index={i} inView={inView} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
