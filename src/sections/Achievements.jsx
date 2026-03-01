import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiStar, FiCode, FiCpu } from 'react-icons/fi';

const achievements = [
  {
    icon: FiAward,
    title: 'First Prize',
    subtitle: 'BIS Paper Presentation',
    color: '#f59e0b',
  },
  {
    icon: FiStar,
    title: 'Second Prize',
    subtitle: 'BIS Writing Competition',
    color: '#3b82f6',
  },
  {
    icon: FiCode,
    title: 'Participant',
    subtitle: 'IEEE Xtreme Hackathon 2024',
    color: '#8b5cf6',
  },
  {
    icon: FiCpu,
    title: 'Participant',
    subtitle: 'AI SDG 24 Hrs Hackathon',
    color: '#22d3ee',
  },
];

function AchievementCard({ item, index }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="hoverable glass-card p-8 text-center group hover:scale-[1.05] transition-all duration-300 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(ellipse at center, ${item.color}10, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div
          className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center transition-all duration-500 group-hover:scale-110"
          style={{
            background: `${item.color}15`,
          }}
        >
          <Icon
            size={28}
            style={{
              color: item.color,
              filter: `drop-shadow(0 0 8px ${item.color}60)`,
            }}
          />
        </div>

        <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
          {item.title}
        </h3>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {item.subtitle}
        </p>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="achievements" className="relative" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span
            className="text-sm font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: 'var(--accent)' }}
          >
            Achievements
          </span>
          <h2 className="section-title mx-auto" style={{ color: 'var(--text-primary)' }}>
            Awards & <span style={{ color: 'var(--accent)' }}>Recognition</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <AchievementCard key={item.subtitle} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
