import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiDownload, FiArrowRight } from 'react-icons/fi';
import gsap from 'gsap';

/* ---- Floating Particles Background ---- */
function ParticlesBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height)
          this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 60; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => { p.update(); p.draw(); });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

/* ---- 3D Profile Card ---- */
function ProfileCard() {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotation({ x: y * -15, y: x * 15 });
  };

  const resetRotation = () => setRotation({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouse}
      onMouseLeave={resetRotation}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="hoverable relative"
      style={{
        perspective: '1000px',
      }}
    >
      <div
        className="relative w-[280px] h-[340px] md:w-[320px] md:h-[400px] rounded-3xl overflow-hidden glass-card"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* Glow behind card */}
        <div
          className="absolute -inset-4 rounded-3xl blur-2xl opacity-30"
          style={{
            background: 'linear-gradient(135deg, var(--accent), var(--neon))',
            animation: 'pulse-glow 4s ease-in-out infinite',
          }}
        />

        {/* Photo */}
        <div className="relative z-10 p-4 h-full flex flex-col">
          <div className="flex-1 rounded-2xl overflow-hidden mb-4">
            <img
              src="/profile.jpg"
              alt="Vedhavikram R M"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <div className="text-center pb-2">
            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Vedhavikram R M
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--accent)' }}>
              AI Developer • UI/UX Designer
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---- Hero Section ---- */
export default function Hero() {
  const headingRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current?.querySelectorAll('.char') || [], {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power3.out',
        delay: 2.6,
      });
      gsap.from(subRef.current?.children || [], {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 3.2,
      });
    });
    return () => ctx.revert();
  }, []);

  const nameChars ='VEDHAVIKRAM R M'.split('');

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background gradient mesh */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(59,130,246,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.06) 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, rgba(34,211,238,0.05) 0%, transparent 50%)',
        }}
      />
      <ParticlesBg />

      <div className="section-container relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Left - Text */}
          <div className="flex-1 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-xs font-medium tracking-wide"
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                color: 'var(--accent)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </motion.div>

            <h1
              ref={headingRef}
              className="font-black tracking-tighter leading-[0.9] mb-6"
              style={{ color: 'var(--text-primary)', fontSize: 'clamp(2.5rem, 7vw, 6rem)', whiteSpace: 'nowrap' }}
            >
              {nameChars.map((char, i) => (
                <span key={i} className="char inline-block" style={char === ' ' ? { width: '0.3em' } : {}}>
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>

            <div ref={subRef} className="space-y-2 mb-8">
              <p className="text-lg md:text-xl font-medium" style={{ color: 'var(--text-secondary)' }}>
                Computer & Communication Engineering Student
              </p>
              <p className="text-lg md:text-xl" style={{ color: 'var(--accent)' }}>
                UI/UX Designer • AI Developer
              </p>
              <p
                className="text-base md:text-lg mt-4 leading-relaxed max-w-lg"
                style={{ color: 'var(--text-secondary)' }}
              >
                Building intelligent systems and designing human-centered digital experiences.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.6, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a href="#projects" className="magnetic-btn primary hoverable">
                View Projects <FiArrowRight />
              </a>
              <a href="https://drive.google.com/file/d/1j_yJLZ8Vgl7iVvk5uK4Ov4GmjN5638aF/view?usp=drive_link" download className="magnetic-btn secondary hoverable">
                <FiDownload /> Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4.0, duration: 0.6 }}
              className="flex items-center gap-4 mt-8"
            >
              <a
                href="https://www.linkedin.com/in/vedhavikram-r-m-a672a1258"
                target="_blank"
                rel="noopener noreferrer"
                className="hoverable w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href="https://github.com/Vedhavikram"
                target="_blank"
                rel="noopener noreferrer"
                className="hoverable w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                <FiGithub size={18} />
              </a>
            </motion.div>
          </div>

          {/* Right - Profile Card */}
          <ProfileCard />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-secondary)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
          style={{ border: '1.5px solid var(--border)' }}
        >
          <div className="w-1 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
