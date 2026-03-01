import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const projects = [
  {
    title: 'AgriGuard',
    subtitle: 'Plant Disease Detection & Management',
    description:
      'AI-powered plant disease identification using YOLOv12 and Few Shot learning with 98.5% accuracy. Integrated treatment recommendations, fertilizer and pesticide suggestions.',
    github: 'https://github.com/Vedhavikram/AGRIGUARD',
    live: 'https://wine-agri-guard-grow.base44.app',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    tags: ['Python', 'YOLOv12', 'Computer Vision', 'AI'],
    icon: '🌿',
  },
  {
    title: 'Deep Sea AI',
    subtitle: 'Underwater Image Enhancement System',
    description:
      'Advanced AI system for enhancing underwater imagery quality, enabling accurate deep-sea object detection with real-time processing and overlay visualizations.',
    live: 'https://huggingface.co/spaces/MadhudhanushK/DeepSeaDetect',
    gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    tags: ['Deep Learning', 'Image Processing', 'HuggingFace'],
    icon: '🌊',
  },
  {
    title: 'E-Commerce Platform',
    subtitle: 'Modern Shopping Dashboard',
    description:
      'Full-featured e-commerce website with a modern dashboard UI, built during internship. Features product browsing, cart management, and responsive design.',
    github: 'https://github.com/Vedhavikram/CODSOFT/tree/main/TASK%204',
    gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    tags: ['React', 'UI/UX', 'E-Commerce'],
    icon: '🛒',
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="w-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="hoverable glass-card overflow-hidden group relative"
        style={{
          transition: 'transform 0.15s ease-out, box-shadow 0.3s ease',
        }}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59,130,246,0.06), transparent 40%)`,
          }}
        />

        <div className="h-2 w-full" style={{ background: project.gradient }} />

        <div className="p-8">
          <div className="flex items-start gap-4 mb-4">
            <span className="text-4xl">{project.icon}</span>
            <div>
              <h3
                className="text-xl font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                {project.title}
              </h3>
              <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                {project.subtitle}
              </p>
            </div>
          </div>

          <p
            className="text-sm leading-relaxed mb-5"
            style={{ color: 'var(--text-secondary)' }}
          >
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full font-medium"
                style={{
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--accent)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 opacity-80 group-hover:opacity-100 transition-opacity">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn primary text-sm hoverable"
                style={{ padding: '10px 20px', fontSize: '0.85rem' }}
              >
                <FiExternalLink /> View Live
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn secondary text-sm hoverable"
                style={{ padding: '10px 20px', fontSize: '0.85rem' }}
              >
                <FiGithub /> View Code
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);

  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="projects" className="relative" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-container" ref={containerRef}>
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
            Projects
          </span>
          <h2 className="section-title" style={{ color: 'var(--text-primary)' }}>
            Featured <span style={{ color: 'var(--accent)' }}>Work</span>
          </h2>
          <p className="section-subtitle">
            Projects that showcase my expertise in AI, full-stack development, and UI/UX design.
          </p>
        </motion.div>

        <motion.div style={{ x }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
