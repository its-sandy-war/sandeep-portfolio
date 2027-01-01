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

export default function Navbar({ onOpenResume, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar no-print">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-badge">{profile.initials}</span>
          <span>{profile.name}</span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            onClick={onOpenPalette}
            className="cmd-trigger"
            title="Open Command Palette (Ctrl+K)"
          >
            <Terminal size={13} color="#22d3ee" />
            <span>Commands</span>
            <kbd className="cmd-kbd">Ctrl K</kbd>
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 0.9rem', fontSize: '0.84rem' }}
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
