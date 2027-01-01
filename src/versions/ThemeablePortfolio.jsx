import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  Cpu,
  FileText,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import VisionCanvas from '../components/VisionCanvas';
import GeneticCanvas from '../components/GeneticCanvas';
import HeadPoseCanvas from '../components/HeadPoseCanvas';
import EconChartCanvas from '../components/EconChartCanvas';
import ProjectsSection from '../components/ProjectsSection';
import {
  dualLens,
  education,
  experiences,
  metrics,
  profile,
  skillGroups,
  skillProofs,
} from '../data/resumeData';

const THEME_CONFIGS = {
  1: { mode: 'dark', accent: '#22d3ee', accent2: '#34d399', bg: '#07090d', card: 'rgba(15, 21, 31, 0.78)', border: 'rgba(148, 163, 184, 0.14)', text: '#f1f5f9', muted: '#94a3b8', radius: '14px' },
  2: { mode: 'dark', accent: '#22d3ee', accent2: '#34d399', bg: '#07090d', card: 'rgba(15, 21, 31, 0.78)', border: 'rgba(148, 163, 184, 0.14)', text: '#f1f5f9', muted: '#94a3b8', radius: '14px' },
  3: { mode: 'dark', accent: '#38bdf8', accent2: '#fbbf24', bg: '#090d16', card: 'rgba(17, 24, 39, 0.82)', border: 'rgba(56, 189, 248, 0.2)', text: '#f8fafc', muted: '#94a3b8', radius: '16px' },
  4: { mode: 'light', accent: '#c2410c', accent2: '#0f766e', bg: '#faf8f5', card: '#ffffff', border: '#e5e0d8', text: '#111827', muted: '#4b5563', radius: '10px' },
  6: { mode: 'dark', accent: '#34d399', accent2: '#22d3ee', bg: '#060b10', card: 'rgba(10, 18, 26, 0.84)', border: 'rgba(52, 211, 153, 0.2)', text: '#f1f5f9', muted: '#94a3b8', radius: '14px' },
  7: { mode: 'dark', accent: '#818cf8', accent2: '#22d3ee', bg: '#07080f', card: 'rgba(15, 16, 30, 0.84)', border: 'rgba(129, 140, 248, 0.22)', text: '#f1f5f9', muted: '#94a3b8', radius: '14px' },
  8: { mode: 'dark', accent: '#22d3ee', accent2: '#f59e0b', bg: '#080c14', card: 'rgba(15, 23, 42, 0.82)', border: 'rgba(148, 163, 184, 0.16)', text: '#f1f5f9', muted: '#94a3b8', radius: '14px' },
  9: { mode: 'dark', accent: '#10b981', accent2: '#fbbf24', bg: '#07110e', card: 'rgba(10, 24, 20, 0.84)', border: 'rgba(16, 185, 129, 0.22)', text: '#ecfdf5', muted: '#94a3b8', radius: '14px' },
  10: { mode: 'dark', accent: '#06b6d4', accent2: '#f43f5e', bg: '#05080f', card: 'rgba(12, 18, 30, 0.84)', border: 'rgba(6, 182, 212, 0.22)', text: '#f1f5f9', muted: '#94a3b8', radius: '12px' },
  12: { mode: 'light', accent: '#000000', accent2: '#facc15', bg: '#ffffff', card: '#ffffff', border: '#000000', text: '#000000', muted: '#333333', radius: '0px' },
  13: { mode: 'dark', accent: '#c084fc', accent2: '#38bdf8', bg: '#0b081a', card: 'rgba(26, 20, 52, 0.58)', border: 'rgba(192, 132, 252, 0.26)', text: '#f8fafc', muted: '#cbd5e1', radius: '20px' },
  16: { mode: 'dark', accent: '#22d3ee', accent2: '#34d399', bg: '#07090d', card: 'rgba(15, 21, 31, 0.78)', border: 'rgba(148, 163, 184, 0.16)', text: '#f1f5f9', muted: '#94a3b8', radius: '14px' },
};

const SECTIONS = [
  { id: 'top', label: '01 HERO' },
  { id: 'experience', label: '02 EXP' },
  { id: 'projects', label: '03 PROJ' },
  { id: 'skills', label: '04 SKILL' },
  { id: 'education', label: '05 EDU' },
  { id: 'contact', label: '06 CONTACT' },
];

export default function ThemeablePortfolio({ versionId, onOpenResume, onOpenPalette }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [lens, setLens] = useState('ml');
  const [hudAccent, setHudAccent] = useState('#22d3ee');
  const [selectedSkill, setSelectedSkill] = useState('Python');
  const [activeSection, setActiveSection] = useState('top');
  const [scrollPct, setScrollPct] = useState(0);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const cfg = THEME_CONFIGS[versionId] || THEME_CONFIGS[2];
  const activeAccent = versionId === 16 ? hudAccent : cfg.accent;
  const isLight = cfg.mode === 'light';
  const isBrutalist = versionId === 12;

  useEffect(() => {
    if (versionId !== 10) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const pct = Math.min(100, Math.round((window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight)) * 100));
      setScrollPct(pct);
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [versionId]);

  const copyText = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (versionId === 3 || versionId === 16) {
        setToastMsg(`Copied ${value} to clipboard`);
        setTimeout(() => setToastMsg(''), 2200);
      }
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name || 'Visitor'}`);
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleCardPointerMove = (e) => {
    if (versionId !== 3) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const themeVars = {
    '--bg-primary': cfg.bg,
    '--bg-panel': cfg.card,
    '--border-subtle': cfg.border,
    '--text-primary': cfg.text,
    '--text-secondary': cfg.muted,
    '--accent-cyan': activeAccent,
    '--accent-emerald': cfg.accent2,
    backgroundColor: cfg.bg,
    color: cfg.text,
    minHeight: '100vh',
    paddingBottom: '4.5rem',
    backgroundImage:
      versionId === 13
        ? 'radial-gradient(circle at 18% 15%, rgba(192, 132, 252, 0.2), transparent 40%), radial-gradient(circle at 82% 30%, rgba(56, 189, 248, 0.16), transparent 38%)'
        : undefined,
  };

  const cardStyle = {
    background: cfg.card,
    border: `${isBrutalist ? '2px' : '1px'} solid ${cfg.border}`,
    borderRadius: cfg.radius,
    boxShadow: isBrutalist ? '5px 5px 0px #000000' : undefined,
    color: cfg.text,
  };

  const renderHeroVisual = () => {
    if (versionId === 6) return <GeneticCanvas />;
    if (versionId === 7) return <HeadPoseCanvas />;
    if (versionId === 9) return <EconChartCanvas />;
    return <VisionCanvas />;
  };

  const activeLens = dualLens[lens];

  return (
    <div id="top" className={isLight ? '' : 'lab-grid-bg'} style={themeVars}>
      <Navbar
        onOpenResume={onOpenResume}
        onOpenPalette={versionId !== 1 ? onOpenPalette : undefined}
        isLight={isLight}
        accent={activeAccent}
      />

      {/* V10 Scroll-Spy Telemetry Rail */}
      {versionId === 10 && (
        <aside className="telemetry-rail no-print" aria-label="Section progress">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: activeAccent, marginBottom: '0.35rem' }}>
            HUD {scrollPct}%
          </div>
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`telemetry-dot ${activeSection === s.id ? 'active' : ''}`}
              style={{ color: activeSection === s.id ? activeAccent : cfg.muted }}
            >
              {s.label}
            </a>
          ))}
        </aside>
      )}

      <main className="no-print">
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="container">
            {/* V16 Multi-Theme Switcher Bar */}
            {versionId === 16 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: cfg.muted, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Palette size={14} color={activeAccent} /> HUD THEME:
                </span>
                {[
                  { label: 'Cyan YOLO', color: '#22d3ee' },
                  { label: 'Emerald Matrix', color: '#34d399' },
                  { label: 'Amber Scope', color: '#fbbf24' },
                ].map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => setHudAccent(t.color)}
                    className={`filter-btn ${hudAccent === t.color ? 'active' : ''}`}
                    style={{ borderColor: hudAccent === t.color ? t.color : undefined, color: hudAccent === t.color ? t.color : undefined }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}

            {/* V08 Dual-Lens Switcher */}
            {versionId === 8 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: cfg.muted, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Layers size={14} color={activeAccent} /> CAREER LENS:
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
            )}

            <div className="hero-grid">
              <div>
                <div
                  className="status-chip"
                  style={
                    isBrutalist
                      ? { background: '#facc15', color: '#000000', border: '2px solid #000', borderRadius: 0 }
                      : undefined
                  }
                >
                  <span className="status-dot" style={isBrutalist ? { background: '#000' } : undefined} />
                  <span>{profile.availability}</span>
                </div>

                <h1 className="hero-title" style={{ color: cfg.text }}>
                  {isLight ? profile.name : <span className="hero-gradient">{profile.name}</span>}
                </h1>
                <p className="hero-role" style={{ color: activeAccent }}>
                  &gt;_ {versionId === 8 ? activeLens.headline : profile.role}
                </p>
                <p className="hero-summary" style={{ color: cfg.muted }}>
                  {versionId === 8 ? activeLens.summary : profile.summary}
                </p>

                <div className="hero-cta-row">
                  <a
                    href="#projects"
                    className="btn btn-primary"
                    style={
                      isBrutalist
                        ? { background: '#facc15', color: '#000', border: '2px solid #000', borderRadius: 0 }
                        : { background: activeAccent, color: isLight ? '#fff' : '#041016' }
                    }
                  >
                    <span>Explore Projects</span>
                    <ArrowRight size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="btn btn-secondary"
                    style={
                      isLight
                        ? { background: '#fff', color: cfg.text, borderColor: cfg.border, borderRadius: cfg.radius }
                        : undefined
                    }
                  >
                    <FileText size={16} />
                    <span>Printable Resume</span>
                  </button>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    style={
                      isLight
                        ? { background: '#fff', color: cfg.text, borderColor: cfg.border, borderRadius: cfg.radius }
                        : undefined
                    }
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                </div>

                <div className="hero-meta-row" style={{ color: cfg.muted }}>
                  <span className="hero-meta-item">
                    <MapPin size={15} color={activeAccent} />
                    {profile.location}
                  </span>
                  <span className="hero-meta-item">
                    <Mail size={15} color={activeAccent} />
                    {profile.email}
                  </span>
                </div>
              </div>

              {renderHeroVisual()}
            </div>

            {/* METRICS STRIP */}
            <div className="metrics-grid">
              {metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`lab-card metric-card ${versionId === 3 ? 'spotlight-card' : ''}`}
                  style={cardStyle}
                  onMouseMove={handleCardPointerMove}
                >
                  <div className={`metric-value ${isLight ? '' : m.accent}`} style={{ color: isLight ? activeAccent : undefined }}>
                    {versionId === 8 ? activeLens.focusMetrics[idx]?.value : m.value}
                  </div>
                  <div className="metric-label" style={{ color: cfg.text }}>
                    {versionId === 8 ? activeLens.focusMetrics[idx]?.label : m.label}
                  </div>
                  <div className="metric-detail" style={{ color: cfg.muted }}>
                    {versionId === 8 ? activeLens.focusMetrics[idx]?.detail : m.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag" style={{ color: activeAccent }}>
                <Briefcase size={14} /> {isBrutalist ? '01 // EXPERIENCE' : '// EXPERIENCE_LOG'}
              </span>
              <h2 className="section-title" style={{ color: cfg.text }}>Research &amp; Analytical Background</h2>
            </div>

            <div className="timeline">
              {experiences.map((exp) => (
                <article
                  key={exp.id}
                  className={`lab-card exp-card ${versionId === 3 ? 'spotlight-card' : ''}`}
                  style={cardStyle}
                  onMouseMove={handleCardPointerMove}
                >
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-title" style={{ color: cfg.text }}>{exp.title}</h3>
                      <p className="exp-org" style={{ color: activeAccent }}>{exp.organization}</p>
                    </div>
                    <span className="exp-period" style={{ color: cfg.muted, borderColor: cfg.border }}>
                      {exp.period}
                    </span>
                  </div>

                  <ul className="exp-list" style={{ color: cfg.muted }}>
                    {exp.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="pill-row">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="tech-pill"
                        style={isLight ? { background: '#f1f5f9', color: '#1e293b', borderColor: cfg.border } : undefined}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <ProjectsSection
          cardStyle={cardStyle}
          textColor={cfg.text}
          mutedColor={cfg.muted}
          accentColor={activeAccent}
          isLight={isLight}
          alignStart={versionId === 3 || versionId === 10 || versionId === 16}
        />

        {/* SKILLS MATRIX */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag" style={{ color: activeAccent }}>
                <Cpu size={14} /> {isBrutalist ? '03 // TECHNICAL STACK' : '// TECHNICAL_STACK'}
              </span>
              <h2 className="section-title" style={{ color: cfg.text }}>Core Skills &amp; Tooling</h2>
            </div>

            {/* V16 Skill Proof Inspector */}
            {versionId === 16 && (
              <div className="lab-card" style={{ ...cardStyle, padding: '1rem 1.25rem', marginBottom: '1.25rem', borderColor: activeAccent }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: activeAccent }}>
                  SKILL_PROOF_INSPECTOR // CLICK ANY SKILL BELOW
                </div>
                <div style={{ marginTop: '0.35rem', fontSize: '0.94rem' }}>
                  <strong>{selectedSkill}:</strong>{' '}
                  <span style={{ color: cfg.muted }}>
                    {skillProofs[selectedSkill] || 'Applied across academic coursework & technical projects.'}
                  </span>
                </div>
              </div>
            )}

            <div className={versionId === 3 ? 'bento-skills-grid' : 'skills-grid'}>
              {skillGroups.map((group, idx) => (
                <div
                  key={group.id}
                  className={`lab-card skill-card ${versionId === 3 ? 'spotlight-card' : ''} ${versionId === 3 && idx === 1 ? 'bento-wide' : ''}`}
                  style={cardStyle}
                  onMouseMove={handleCardPointerMove}
                >
                  <div className="skill-card-head">
                    <h3 className="skill-card-title" style={{ color: cfg.text }}>{group.title}</h3>
                    <span className="skill-code" style={{ color: cfg.muted }}>{group.code}</span>
                  </div>
                  <div className="pill-row">
                    {group.items.map((item) => {
                      const isHighlighted = versionId === 8 && activeLens.prioritizedSkills.includes(item);
                      const isSelected = versionId === 16 && selectedSkill === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => versionId === 16 && setSelectedSkill(item)}
                          className="tech-pill"
                          style={{
                            cursor: versionId === 16 ? 'pointer' : 'default',
                            background: isLight ? '#f1f5f9' : undefined,
                            color: isLight ? '#1e293b' : undefined,
                            borderColor: isHighlighted || isSelected ? activeAccent : isLight ? cfg.border : undefined,
                          }}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag" style={{ color: activeAccent }}>
                <GraduationCap size={14} /> // ACADEMIC_RECORD
              </span>
              <h2 className="section-title" style={{ color: cfg.text }}>Education</h2>
            </div>

            <div className="edu-grid">
              {education.map((edu, idx) => (
                <div key={idx} className="lab-card edu-card" style={cardStyle}>
                  <div>
                    <h3 className="exp-title" style={{ fontSize: '1.1rem', color: cfg.text }}>{edu.degree}</h3>
                    <p className="exp-org" style={{ marginTop: '0.2rem', color: activeAccent }}>{edu.institution}</p>
                    <p style={{ margin: '0.45rem 0 0', color: cfg.muted, fontSize: '0.9rem' }}>{edu.detail}</p>
                  </div>
                  <span className="exp-period" style={{ color: cfg.muted, borderColor: cfg.border }}>{edu.period}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-tag" style={{ color: activeAccent }}>
                <Mail size={14} /> // CONTACT_CHANNEL
              </span>
              <h2 className="section-title" style={{ color: cfg.text }}>Let&apos;s Connect</h2>
            </div>

            <div className="contact-grid">
              <div className="lab-card contact-card" style={{ ...cardStyle, display: 'grid', gap: '0.9rem', alignContent: 'start' }}>
                <div className="contact-item" style={{ background: isLight ? '#f8fafc' : undefined, borderColor: cfg.border }}>
                  <div>
                    <div style={{ fontSize: '0.76rem', color: cfg.muted, fontFamily: 'var(--font-mono)' }}>EMAIL</div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem' }}>{profile.email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(profile.email, 'email')}
                    className="btn btn-secondary"
                    style={{ padding: '0.42rem 0.75rem', fontSize: '0.8rem', background: isLight ? '#fff' : undefined, color: isLight ? cfg.text : undefined, borderColor: cfg.border }}
                  >
                    {copiedKey === 'email' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                    <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-item" style={{ background: isLight ? '#f8fafc' : undefined, borderColor: cfg.border }}>
                  <div>
                    <div style={{ fontSize: '0.76rem', color: cfg.muted, fontFamily: 'var(--font-mono)' }}>
                      PHONE ({profile.phoneNote.toUpperCase()})
                    </div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Phone size={14} color={activeAccent} />
                      {profile.phone}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(profile.phone, 'phone')}
                    className="btn btn-secondary"
                    style={{ padding: '0.42rem 0.75rem', fontSize: '0.8rem', background: isLight ? '#fff' : undefined, color: isLight ? cfg.text : undefined, borderColor: cfg.border }}
                  >
                    {copiedKey === 'phone' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                    <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item"
                  style={{ background: isLight ? '#f8fafc' : undefined, borderColor: cfg.border }}
                >
                  <div>
                    <div style={{ fontSize: '0.76rem', color: cfg.muted, fontFamily: 'var(--font-mono)' }}>LINKEDIN</div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem', color: activeAccent }}>{profile.linkedinLabel}</div>
                  </div>
                  <Linkedin size={18} color={activeAccent} />
                </a>
              </div>

              <form className="lab-card contact-card contact-form" style={cardStyle} onSubmit={handleContactSubmit}>
                <h3 style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)' }}>Send a Direct Message</h3>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="input-field"
                  style={isLight ? { background: '#f8fafc', color: cfg.text, borderColor: cfg.border } : undefined}
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="input-field"
                  style={isLight ? { background: '#f8fafc', color: cfg.text, borderColor: cfg.border } : undefined}
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Role details or message..."
                  className="input-field"
                  style={isLight ? { background: '#f8fafc', color: cfg.text, borderColor: cfg.border } : undefined}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ background: isBrutalist ? '#facc15' : activeAccent, color: isLight && !isBrutalist ? '#fff' : '#041016' }}
                >
                  <Send size={15} />
                  <span>Open Email Draft</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Floating Command Palette Button for versions with palette */}
      {versionId !== 1 && onOpenPalette && (
        <button
          type="button"
          onClick={onOpenPalette}
          className="mobile-cmd-fab no-print"
          aria-label="Open Command Palette"
        >
          <Terminal size={16} />
        </button>
      )}

      {/* HUD Copy Toast (V03 & V16) */}
      {toastMsg && (
        <div className="hud-toast no-print">
          <Check size={14} color="#34d399" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
