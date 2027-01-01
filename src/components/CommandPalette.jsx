import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  Search,
  Terminal,
  User,
} from 'lucide-react';
import { education, profile, skillGroups } from '../data/resumeData';

export default function CommandPalette({ open, onClose, onOpenResume }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [terminalOutput, setTerminalOutput] = useState(null);
  const inputRef = useRef(null);

  const commands = useMemo(
    () => [
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Go to Experience',
        hint: '#experience',
        icon: Briefcase,
        action: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Go to Projects Lab',
        hint: '#projects',
        icon: Terminal,
        action: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Go to Skills Matrix',
        hint: '#skills',
        icon: Cpu,
        action: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-education',
        group: 'Navigate',
        label: 'Go to Education',
        hint: '#education',
        icon: GraduationCap,
        action: () => {
          document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Go to Contact',
        hint: '#contact',
        icon: Mail,
        action: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Printable Resume',
        hint: 'PDF / Print',
        icon: FileText,
        action: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: profile.email,
        icon: Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
          } catch {
            // Fallback silently if clipboard is restricted
          }
          setTerminalOutput({
            cmd: 'copy --email',
            lines: [`Copied ${profile.email} to clipboard.`],
            success: true,
          });
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: profile.linkedinLabel,
        icon: Linkedin,
        action: () => {
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'term-whoami',
        group: 'Terminal',
        label: 'whoami',
        hint: 'Profile & role summary',
        icon: User,
        action: () =>
          setTerminalOutput({
            cmd: 'whoami',
            lines: [
              `${profile.name} — ${profile.role}`,
              `Location: ${profile.location}`,
              `Status: ${profile.availability}`,
            ],
          }),
      },
      {
        id: 'term-skills-ml',
        group: 'Terminal',
        label: 'skills --ml',
        hint: 'ML & Computer Vision stack',
        icon: Cpu,
        action: () => {
          const ml = skillGroups.find((g) => g.id === 'ml-data');
          setTerminalOutput({
            cmd: 'skills --ml',
            lines: [ml ? ml.items.join(' · ') : ''],
          });
        },
      },
      {
        id: 'term-skills-sys',
        group: 'Terminal',
        label: 'skills --systems',
        hint: 'C/C++, OpenMP, MPI & Core CS',
        icon: Cpu,
        action: () => {
          const sys = skillGroups.find((g) => g.id === 'core-cs');
          setTerminalOutput({
            cmd: 'skills --systems',
            lines: ['C · C++ · OpenGL', sys ? sys.items.join(' · ') : ''],
          });
        },
      },
      {
        id: 'term-edu',
        group: 'Terminal',
        label: 'education --list',
        hint: 'Academic degrees',
        icon: GraduationCap,
        action: () =>
          setTerminalOutput({
            cmd: 'education --list',
            lines: education.map((e) => `${e.degree} — ${e.institution} (${e.period})`),
          }),
      },
    ],
    [onClose, onOpenResume]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTerminalOutput(null);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="cmd-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-palette">
        <div className="cmd-input-row">
          <Search size={17} color="#22d3ee" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command or search (e.g. projects, whoami, skills, resume)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="cmd-kbd">ESC</kbd>
        </div>

        {terminalOutput && (
          <div className="cmd-terminal-output">
            <div className="cmd-terminal-header">
              <span>&gt;_ {terminalOutput.cmd}</span>
              {terminalOutput.success && (
                <span style={{ color: '#34d399', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Check size={13} /> Done
                </span>
              )}
            </div>
            {terminalOutput.lines.map((line, i) => (
              <div key={i} className="cmd-terminal-line">
                {line}
              </div>
            ))}
          </div>
        )}

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching commands for &ldquo;{query}&rdquo;</div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  className={`cmd-item ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => item.action()}
                >
                  <div className="cmd-item-left">
                    <Icon size={15} color={isActive ? '#22d3ee' : '#94a3b8'} />
                    <span>{item.label}</span>
                    <span className="cmd-group-tag">{item.group}</span>
                  </div>
                  <span className="cmd-hint">
                    {item.hint}
                    {item.id === 'act-linkedin' && <ExternalLink size={12} />}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ Navigate · ↵ Run · ESC Close</span>
          <span style={{ color: '#22d3ee' }}>v2 // COMMAND_PALETTE</span>
        </div>
      </div>
    </div>
  );
}
