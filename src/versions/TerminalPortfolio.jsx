import { useState } from 'react';
import { FileText, Terminal } from 'lucide-react';
import { education, experiences, profile, projects, skillGroups } from '../data/resumeData';

export default function TerminalPortfolio({ onOpenResume }) {
  const [phosphor, setPhosphor] = useState('green');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'cat welcome.txt',
      out: [
        `${profile.name} — ${profile.role}`,
        `Location: ${profile.location} | ${profile.availability}`,
        'Type or click a command below: help, whoami, experience, projects, skills, education, contact, clear',
      ],
    },
  ]);

  const accent = phosphor === 'green' ? '#4ade80' : '#fbbf24';
  const dim = phosphor === 'green' ? 'rgba(74, 222, 128, 0.25)' : 'rgba(251, 191, 36, 0.25)';

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let out = [];
    if (cmd === 'help') {
      out = ['Available: whoami, experience, projects, skills, education, contact, resume, clear'];
    } else if (cmd === 'whoami') {
      out = [profile.name, profile.role, profile.summary];
    } else if (cmd === 'experience') {
      out = experiences.flatMap((e) => [`[${e.period}] ${e.title} @ ${e.organization}`, ...e.highlights.map((h) => `  - ${h}`)]);
    } else if (cmd === 'projects') {
      out = projects.map((p) => `* ${p.title} (${p.subtitle}) [${p.tech.join(', ')}]`);
    } else if (cmd === 'skills') {
      out = skillGroups.map((g) => `${g.title}: ${g.items.join(', ')}`);
    } else if (cmd === 'education') {
      out = education.map((ed) => `* ${ed.degree} — ${ed.institution} (${ed.period}) | ${ed.detail}`);
    } else if (cmd === 'contact') {
      out = [`Email: ${profile.email}`, `Phone: ${profile.phone} (${profile.phoneNote})`, `LinkedIn: ${profile.linkedinLabel}`];
    } else if (cmd === 'resume') {
      onOpenResume();
      out = ['Opening Printable Resume modal...'];
    } else {
      out = [`bash: ${cmd}: command not found. Try "help".`];
    }
    setHistory((prev) => [...prev, { cmd: raw, out }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#030804',
        color: accent,
        fontFamily: 'var(--font-mono)',
        padding: '1.5rem 0 5.5rem',
      }}
    >
      <div className="container">
        <div
          style={{
            border: `1px solid ${dim}`,
            borderRadius: '12px',
            background: '#040b05',
            boxShadow: `0 0 40px -15px ${dim}`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1rem',
              borderBottom: `1px solid ${dim}`,
              background: '#061108',
              fontSize: '0.78rem',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Terminal size={14} /> sandeep@iiitdm-lab: ~
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setPhosphor((p) => (p === 'green' ? 'amber' : 'green'))}
                className="filter-btn"
                style={{ color: accent, borderColor: dim, padding: '0.25rem 0.6rem', fontSize: '0.72rem' }}
              >
                Phosphor: {phosphor.toUpperCase()}
              </button>
              <button
                type="button"
                onClick={onOpenResume}
                className="filter-btn"
                style={{ color: accent, borderColor: dim, padding: '0.25rem 0.6rem', fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <FileText size={12} /> Resume
              </button>
            </div>
          </div>

          <div style={{ padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.45rem', borderBottom: `1px solid ${dim}` }}>
            {['whoami', 'experience', 'projects', 'skills', 'education', 'contact', 'clear'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => runCommand(c)}
                className="filter-btn"
                style={{ color: accent, borderColor: dim, padding: '0.28rem 0.65rem', fontSize: '0.75rem' }}
              >
                ./{c}
              </button>
            ))}
          </div>

          <div style={{ padding: '1.1rem', display: 'grid', gap: '0.9rem', minHeight: '360px', maxHeight: '58vh', overflowY: 'auto', fontSize: '0.84rem', lineHeight: 1.6 }}>
            {history.map((item, idx) => (
              <div key={idx}>
                <div style={{ opacity: 0.75 }}>$ {item.cmd}</div>
                {item.out.map((line, i) => (
                  <div key={i} style={{ whiteSpace: 'pre-wrap' }}>{line}</div>
                ))}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.8rem 1.1rem',
              borderTop: `1px solid ${dim}`,
              background: '#050e07',
            }}
          >
            <span>$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter command (e.g. whoami, projects, skills)..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                color: accent,
                fontFamily: 'inherit',
                fontSize: '0.86rem',
                outline: 'none',
              }}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
