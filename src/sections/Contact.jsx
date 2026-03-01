import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiSend, FiMail, FiUser, FiMessageSquare, FiCheckCircle } from 'react-icons/fi';

function FloatingInput({ icon: Icon, label, name, type = 'text', textarea = false }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');
  const active = focused || value;
  const Component = textarea ? 'textarea' : 'input';

  return (
    <div className="relative group">
      <div
        className="absolute left-4 transition-all duration-300 pointer-events-none flex items-center gap-2"
        style={{
          top: active ? '8px' : textarea ? '16px' : '50%',
          transform: active ? 'none' : textarea ? 'none' : 'translateY(-50%)',
          fontSize: active ? '0.7rem' : '0.9rem',
          color: focused ? 'var(--accent)' : 'var(--text-secondary)',
        }}
      >
        <Icon size={active ? 12 : 16} />
        {label}
      </div>
      <Component
        name={name}
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full rounded-xl outline-none transition-all duration-300"
        style={{
          background: 'var(--glass-bg)',
          border: `1.5px solid ${focused ? 'var(--accent)' : 'var(--glass-border)'}`,
          color: 'var(--text-primary)',
          padding: active ? '28px 16px 12px' : textarea ? '16px' : '16px',
          minHeight: textarea ? '140px' : 'auto',
          resize: textarea ? 'vertical' : 'none',
          boxShadow: focused ? '0 0 20px var(--accent-glow)' : 'none',
          fontSize: '0.95rem',
        }}
      />
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative" style={{ background: 'var(--bg-primary)' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 30% 80%, rgba(59,130,246,0.06), transparent 50%), radial-gradient(ellipse at 70% 20%, rgba(139,92,246,0.04), transparent 50%)',
        }}
      />

      <div className="section-container relative z-10">
        <div className="max-w-2xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span
              className="text-sm font-semibold tracking-widest uppercase mb-4 block"
              style={{ color: 'var(--accent)' }}
            >
              Contact
            </span>
            <h2 className="section-title" style={{ color: 'var(--text-primary)' }}>
              Let's <span style={{ color: 'var(--accent)' }}>Connect</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Have a project in mind or want to collaborate? Drop me a message.
            </p>
          </motion.div>

          {!submitted ? (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FloatingInput icon={FiUser} label="Your Name" name="name" />
                <FloatingInput icon={FiMail} label="Email Address" name="email" type="email" />
              </div>
              <FloatingInput icon={FiMessageSquare} label="Your Message" name="message" textarea />

              <div className="text-center pt-4">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="magnetic-btn primary hoverable text-base"
                  style={{ padding: '16px 40px' }}
                >
                  <FiSend /> Send Message
                </motion.button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 20 }}
              className="glass-card p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <FiCheckCircle size={56} style={{ color: '#10b981', margin: '0 auto 16px' }} />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                Message Sent!
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Thank you for reaching out. I'll get back to you soon.
              </p>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-center mt-10"
          >
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Or reach me directly at{' '}
              <a
                href="mailto:Vedhavikram504@gmail.com"
                className="hoverable font-semibold transition-colors hover:text-[var(--accent)]"
                style={{ color: 'var(--accent)' }}
              >
                Vedhavikram504@gmail.com
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
