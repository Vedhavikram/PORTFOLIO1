import { FiGithub, FiLinkedin, FiYoutube, FiInstagram, FiHeart } from 'react-icons/fi';

const socials = [
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/vedhavikram-r-m-a672a1258', label: 'LinkedIn' },
  { icon: FiGithub, href: 'https://github.com/Vedhavikram', label: 'GitHub' },
  { icon: FiYoutube, href: 'https://youtube.com/@journeywithvv-v9e', label: 'YouTube' },
  { icon: FiInstagram, href: 'https://www.instagram.com/vedhavikram504?igsh=MTkwczc4dTE2MWNtdQ==', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="relative" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <a
            href="#hero"
            className="hoverable text-xl font-black tracking-tighter"
            style={{ color: 'var(--text-primary)' }}
          >
            VR<span style={{ color: 'var(--accent)' }}>M</span>
          </a>

          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="hoverable w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:text-[var(--accent)]"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          <p className="text-sm flex items-center gap-1" style={{ color: 'var(--text-secondary)' }}>
            © 2025 Vedhavikram R M. Built with Portfolio <FiHeart size={14} style={{ color: '#ef4444' }} />
          </p>
        </div>
      </div>
    </footer>
  );
}
