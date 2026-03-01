import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { FiAward, FiX, FiFilter } from 'react-icons/fi';

const certifications = [
  { name: 'Arduino Training', org: 'Spoken Tutorial', score: '92.5%', category: 'Programming', badge: true },
  { name: 'JavaScript Training', org: 'Spoken Tutorial', score: '90%', category: 'Programming', badge: false },
  { name: 'Python Training', org: 'Spoken Tutorial', score: null, category: 'Programming', badge: false },
  { name: 'IEEE Student Membership 2025', org: 'IEEE', score: null, category: 'Professional', badge: false },
  { name: 'Cloud Computing', org: 'NPTEL', score: 'Elite 75%', category: 'Cloud', badge: true },
  { name: 'Entrepreneurship & IP Strategy', org: 'NPTEL', score: 'Elite 60%', category: 'Professional', badge: true },
  { name: 'GenAI Bootcamp', org: 'Ivy Professional School', score: null, category: 'AI', badge: false },
];

const filters = ['All', 'Programming', 'AI', 'Cloud', 'Professional'];

function CertCard({ cert, index, onClick }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onClick={onClick}
      className="hoverable glass-card p-6 cursor-pointer group hover:scale-[1.03] transition-all duration-300 relative overflow-hidden"
    >
      {cert.badge && (
        <div
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
            boxShadow: '0 0 12px rgba(245, 158, 11, 0.4)',
          }}
        >
          <FiAward size={14} className="text-white" />
        </div>
      )}

      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
          style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
        >
          <FiAward size={18} style={{ color: 'var(--accent)' }} />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
            {cert.name}
          </h4>
          <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
            {cert.org}
          </p>
          {cert.score && (
            <span
              className="inline-block mt-2 text-xs font-bold px-3 py-1 rounded-full"
              style={{
                background: cert.badge
                  ? 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(239,68,68,0.15))'
                  : 'rgba(59,130,246,0.1)',
                color: cert.badge ? '#f59e0b' : 'var(--accent)',
                border: cert.badge ? '1px solid rgba(245,158,11,0.3)' : '1px solid rgba(59,130,246,0.2)',
              }}
            >
              {cert.score}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered =
    activeFilter === 'All'
      ? certifications
      : certifications.filter((c) => c.category === activeFilter);

  return (
    <section id="certifications" className="relative" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span
            className="text-sm font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: 'var(--accent)' }}
          >
            Certifications
          </span>
          <h2 className="section-title" style={{ color: 'var(--text-primary)' }}>
            Credentials & <span style={{ color: 'var(--accent)' }}>Learning</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center gap-3 mb-10"
        >
          <FiFilter size={16} style={{ color: 'var(--text-secondary)' }} />
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`hoverable text-sm px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === f ? 'text-white' : ''
              }`}
              style={{
                background: activeFilter === f ? 'var(--accent)' : 'var(--glass-bg)',
                border: `1px solid ${activeFilter === f ? 'var(--accent)' : 'var(--glass-border)'}`,
                color: activeFilter === f ? 'white' : 'var(--text-secondary)',
                boxShadow: activeFilter === f ? '0 4px 15px var(--accent-glow)' : 'none',
              }}
            >
              {f}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((cert, i) => (
              <CertCard
                key={cert.name}
                cert={cert}
                index={i}
                onClick={() => setSelectedCert(cert)}
              />
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[2000] flex items-center justify-center p-6"
              style={{ background: 'rgba(0,0,0,0.6)' }}
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: 'spring', damping: 25 }}
                className="glass-card p-8 max-w-md w-full relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedCert(null)}
                  className="hoverable absolute top-4 right-4"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <FiX size={20} />
                </button>

                <div className="text-center">
                  <div
                    className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                    style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--accent)' }}
                  >
                    <FiAward size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                    {selectedCert.name}
                  </h3>
                  <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {selectedCert.org}
                  </p>
                  {selectedCert.score && (
                    <span
                      className="inline-block text-sm font-bold px-5 py-2 rounded-full"
                      style={{
                        background: selectedCert.badge
                          ? 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(239,68,68,0.2))'
                          : 'rgba(59,130,246,0.15)',
                        color: selectedCert.badge ? '#f59e0b' : 'var(--accent)',
                      }}
                    >
                      {selectedCert.score}
                    </span>
                  )}
                  <p className="mt-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Category: {selectedCert.category}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
