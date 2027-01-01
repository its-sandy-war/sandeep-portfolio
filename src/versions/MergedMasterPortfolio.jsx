import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  Cpu,
  FileText,
  GraduationCap,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import LiveCVStage from '../components/LiveCVStage';
import ProjectsSection from '../components/ProjectsSection';
import VisitCounter from '../components/VisitCounter';
import {
  dualLens,
  education,
  experiences,
  metrics,
  profile,
  skillGroups,
} from '../data/resumeData';

export default function MergedMasterPortfolio({ onOpenResume, onOpenPalette }) {
  const [lens, setLens] = useState('ml');
  const [copiedKey, setCopiedKey] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const copyText = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setToastMsg(`Copied ${value} to clipboard`);
      setTimeout(() => setToastMsg(''), 2200);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const accessKey = 'a62f8dca-b664-45b7-92e0-062d539c261e';
    setFormStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: `Portfolio Inquiry from ${formState.name || 'Visitor'}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error('Failed to send');
      setFormStatus('sent');
      setFormState({ name: '', email: '', message: '' });
      setToastMsg('Message sent directly to Sandeep!');
      setTimeout(() => setToastMsg(''), 3000);
    } catch {
      setFormStatus('error');
    }
  };

  const activeLens = dualLens[lens];
  const cardStyle = {
    background: 'rgba(17, 24, 39, 0.82)',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '16px',
  };

  return (
    <div id="top" className="lab-grid-bg" style={{ minHeight: '100vh', backgroundColor: '#090d16' }}>
      <Navbar onOpenResume={onOpenResume} onOpenPalette={onOpenPalette} accent="#38bdf8" />

      <main className="no-print">
        {/* HERO: V08 Dual-Lens Switcher + V03 VisionCanvas */}
        <section className="hero-section">
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Layers size={14} color="#38bdf8" /> CAREER LENS:
              </span>
              {Object.entries(dualLens).map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLens(key)}
                  className={`filter-btn ${lens === key ? 'active' : ''}`}
                >
                  {val.label}
                </button>
              ))}
            </div>

            <div className="hero-grid">
              <div>
                <div className="status-chip">
                  <span className="status-dot" />
                  <span>{profile.availability}</span>
                </div>

                <h1 className="hero-title">
                  <span className="hero-gradient">{profile.name}</span>
                </h1>
                <p className="hero-role" style={{ color: '#38bdf8' }}>
                  &gt;_ {activeLens.headline}
                </p>
                <p className="hero-summary">{activeLens.summary}</p>

                <div className="hero-cta-row">
                  <a href="#projects" className="btn btn-primary" style={{ background: '#38bdf8', color: '#041016' }}>
                    <span>Explore Projects</span>
                    <ArrowRight size={16} />
                  </a>
                  <button type="button" onClick={onOpenResume} className="btn btn-secondary">
                    <FileText size={16} />
                    <span>Printable Resume</span>
                  </button>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <div className="hero-meta-row">
                  <span className="hero-meta-item">
                    <MapPin size={15} color="#38bdf8" />
                    {profile.location}
                  </span>
                  <span className="hero-meta-item">
                    <Mail size={15} color="#38bdf8" />
                    {profile.email}
                  </span>
                </div>
              </div>

              <LiveCVStage />
            </div>

            {/* Metrics Strip */}
            <div className="metrics-grid">
              {activeLens.focusMetrics.map((m, idx) => (
                <div
                  key={m.label}
                  className="lab-card metric-card spotlight-card"
                  style={cardStyle}
                  onMouseMove={handleCardPointerMove}
                >
                  <div className={`metric-value ${metrics[idx]?.accent || 'cyan'}`}>{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                  <div className="metric-detail">{m.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag" style={{ color: '#38bdf8' }}>
                <Briefcase size={14} /> // EXPERIENCE_LOG
              </span>
              <h2 className="section-title">Research &amp; Analytical Background</h2>
            </div>

            <div className="timeline">
              {experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="lab-card exp-card spotlight-card"
                  style={cardStyle}
                  onMouseMove={handleCardPointerMove}
                >
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-title">{exp.title}</h3>
                      <p className="exp-org" style={{ color: '#38bdf8' }}>{exp.organization}</p>
                    </div>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                  <ul className="exp-list">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                  <div className="pill-row">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="tech-pill">{tech}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS (align-items: start) */}
        <ProjectsSection cardStyle={cardStyle} accentColor="#38bdf8" alignStart />

        {/* BENTO SKILLS MATRIX + DUAL-LENS HIGHLIGHTS */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag" style={{ color: '#38bdf8' }}>
                <Cpu size={14} /> // TECHNICAL_STACK
              </span>
              <h2 className="section-title">Core Skills &amp; Tooling</h2>
            </div>

            <div className="bento-skills-grid">
              {skillGroups.map((group, idx) => (
                <div
                  key={group.id}
                  className={`lab-card skill-card spotlight-card ${idx === 1 || idx === 2 ? 'bento-wide' : ''}`}
                  style={cardStyle}
                  onMouseMove={handleCardPointerMove}
                >
                  <div className="skill-card-head">
                    <h3 className="skill-card-title">{group.title}</h3>
                    <span className="skill-code">{group.code}</span>
                  </div>
                  <div className="pill-row">
                    {group.items.map((item) => {
                      const highlighted = activeLens.prioritizedSkills.includes(item);
                      return (
                        <span
                          key={item}
                          className="tech-pill"
                          style={highlighted ? { borderColor: '#38bdf8', color: '#38bdf8' } : undefined}
                        >
                          {item}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag" style={{ color: '#38bdf8' }}>
                <GraduationCap size={14} /> // ACADEMIC_RECORD
              </span>
              <h2 className="section-title">Education</h2>
            </div>

            <div className="edu-grid">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="lab-card edu-card spotlight-card"
                  style={cardStyle}
                  onMouseMove={handleCardPointerMove}
                >
                  <div>
                    <h3 className="exp-title" style={{ fontSize: '1.1rem' }}>{edu.degree}</h3>
                    <p className="exp-org" style={{ marginTop: '0.2rem', color: '#38bdf8' }}>{edu.institution}</p>
                    <p style={{ margin: '0.45rem 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{edu.detail}</p>
                  </div>
                  <span className="exp-period">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag" style={{ color: '#38bdf8' }}>
                <Mail size={14} /> // CONTACT_CHANNEL
              </span>
              <h2 className="section-title">Let&apos;s Connect</h2>
            </div>

            <div className="contact-grid">
              <div className="lab-card contact-card" style={{ ...cardStyle, display: 'grid', gap: '0.9rem', alignContent: 'start' }}>
                <div className="contact-item">
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>EMAIL</div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem' }}>{profile.email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(profile.email, 'email')}
                    className="btn btn-secondary"
                    style={{ padding: '0.42rem 0.75rem', fontSize: '0.8rem' }}
                  >
                    {copiedKey === 'email' ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                    <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a href={profile.instagram} target="_blank" rel="noreferrer" className="contact-item">
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      INSTAGRAM
                    </div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem', color: '#38bdf8' }}>
                      {profile.instagramLabel}
                    </div>
                  </div>
                  <Instagram size={18} color="#38bdf8" />
                </a>

                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-item">
                  <div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>LINKEDIN</div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem', color: '#38bdf8' }}>{profile.linkedinLabel}</div>
                  </div>
                  <Linkedin size={18} color="#38bdf8" />
                </a>
              </div>

              <form className="lab-card contact-card contact-form" style={cardStyle} onSubmit={handleContactSubmit}>
                <h3 style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)' }}>Send a Direct Message</h3>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="input-field"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="input-field"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Role details or message..."
                  className="input-field"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="btn btn-primary"
                  style={{ background: '#38bdf8', color: '#041016', opacity: formStatus === 'sending' ? 0.7 : 1 }}
                >
                  <Send size={15} />
                  <span>
                    {formStatus === 'sending'
                      ? 'Sending...'
                      : formStatus === 'sent'
                      ? 'Message Sent!'
                      : 'Send Direct Message'}
                  </span>
                </button>
                {formStatus === 'sent' && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#34d399' }}>
                    ✓ Delivered! Your message has been sent to {profile.email}.
                  </div>
                )}
                {formStatus === 'needs-key' && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#fbbf24' }}>
                    Web3Forms access key not added yet. Get your free key at web3forms.com for {profile.email}.
                  </div>
                )}
                {formStatus === 'error' && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#fbbf24' }}>
                    Could not reach form service. Please email {profile.email} directly.
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer no-print">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
          <span>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}>
            <VisitCounter />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
              {profile.location}
            </span>
          </div>
        </div>
      </footer>

      {toastMsg && (
        <div className="hud-toast no-print">
          <Check size={14} color="#34d399" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
