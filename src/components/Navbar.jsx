import { useState } from 'react';
import { FileText, Menu, Terminal, X } from 'lucide-react';
import { profile } from '../data/resumeData';

const navItems = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume, onOpenPalette, isLight = false, accent = '#22d3ee' }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="navbar no-print"
      style={
        isLight
          ? { background: 'rgba(255, 255, 255, 0.9)', borderBottomColor: 'var(--border-subtle)', color: 'var(--text-primary)' }
          : undefined
      }
    >
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span
            className="brand-badge"
            style={{ color: accent, borderColor: accent, background: isLight ? 'transparent' : undefined }}
          >
            {profile.initials}
          </span>
          <span>{profile.name}</span>
        </a>

        <nav
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          aria-label="Primary navigation"
          style={isLight && menuOpen ? { background: '#ffffff' } : undefined}
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              className="cmd-trigger"
              title="Open Command Palette (Ctrl+K)"
              style={isLight ? { background: '#ffffff', color: 'var(--text-primary)', borderColor: 'var(--border-subtle)' } : undefined}
            >
              <Terminal size={13} color={accent} />
              <span>Commands</span>
              <kbd className="cmd-kbd">Ctrl K</kbd>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenResume}
            className="btn btn-secondary"
            style={{
              padding: '0.5rem 0.9rem',
              fontSize: '0.84rem',
              background: isLight ? '#ffffff' : undefined,
              color: isLight ? 'var(--text-primary)' : undefined,
              borderColor: isLight ? 'var(--border-subtle)' : undefined,
            }}
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((o) => !o)}
            style={isLight ? { color: 'var(--text-primary)', borderColor: 'var(--border-subtle)' } : undefined}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
