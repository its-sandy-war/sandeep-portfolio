import { useState } from 'react';
import { FileText, Linkedin, Mail, Shield, Zap } from 'lucide-react';
import HeroPowerCanvas from '../components/HeroPowerCanvas';
import ProjectsSection from '../components/ProjectsSection';
import { education, experiences, metrics, profile, skillGroups } from '../data/resumeData';
import { SUPERHEROES } from './superheroesData';

const F4_MODES = ['Mr. Fantastic (Stretch)', 'Invisible Woman (Shield)', 'Human Torch (Flame)', 'The Thing (Strength)'];

export default function SuperheroPortfolio({ versionId, onOpenResume }) {
  const hero = SUPERHEROES.find((h) => h.id === versionId) || SUPERHEROES[0];
  const [surge, setSurge] = useState(false);
  const [pymScale, setPymScale] = useState(1);
  const [f4Index, setF4Index] = useState(0);

  const triggerPower = () => {
    if (hero.id === 34) {
      setF4Index((i) => (i + 1) % F4_MODES.length);
    }
    setSurge((s) => !s);
  };

  const cardStyle = {
    background: hero.card,
    border: `1px solid ${hero.border}`,
    color: hero.text,
    transform:
      hero.id === 32
        ? `scale(${pymScale})`
        : surge && hero.id === 27
        ? 'scale(1.02)'
        : undefined,
    opacity: hero.id === 26 && surge ? 0.88 : 1,
    boxShadow: surge ? `0 0 28px -8px ${hero.accent}` : undefined,
    transition: 'all 0.25s ease',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: `radial-gradient(circle at 18% 12%, ${hero.accent}18, transparent 42%), ${hero.bg}`,
        color: hero.text,
        padding: '1.5rem 0 5.5rem',
        '--text-primary': hero.text,
        '--text-secondary': hero.muted,
        '--border-subtle': hero.border,
        '--accent-cyan': hero.accent,
        '--accent-emerald': hero.accent2,
      }}
    >
      <div className="container">
        {/* Top Hero Banner */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.5rem',
          }}
        >
          <span
            className="status-chip"
            style={{
              marginBottom: 0,
              color: hero.accent,
              borderColor: hero.border,
              background: `${hero.accent}14`,
            }}
          >
            <Shield size={13} /> {hero.code} · {hero.hero.toUpperCase()} EDITION
          </span>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            <button
              type="button"
              onClick={triggerPower}
              className="btn btn-primary"
              style={{ background: hero.accent, color: '#050507', padding: '0.5rem 0.95rem', fontSize: '0.84rem' }}
            >
              <Zap size={14} /> {hero.powerAction}
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="btn btn-secondary"
              style={{ borderColor: hero.border, color: hero.text, padding: '0.5rem 0.95rem', fontSize: '0.84rem' }}
            >
              <FileText size={14} /> Resume
            </button>
          </div>
        </div>

        {/* Ant-Man Pym Scale Control */}
        {hero.id === 32 && (
          <div className="lab-card" style={{ ...cardStyle, padding: '0.85rem 1.1rem', marginBottom: '1.25rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: hero.accent }}>
              PYM PARTICLE SCALE: {pymScale.toFixed(2)}x
            </span>
            <input
              type="range"
              min="0.85"
              max="1.08"
              step="0.01"
              value={pymScale}
              onChange={(e) => setPymScale(Number(e.target.value))}
              style={{ accentColor: hero.accent }}
            />
          </div>
        )}

        {/* Hero Grid */}
        <div className="hero-grid">
          <div>
            <h1 className="hero-title" style={{ color: hero.text }}>
              {profile.name}
            </h1>
            <p className="hero-role" style={{ color: hero.accent }}>
              &gt;_ {profile.role}
            </p>
            <p className="hero-summary" style={{ color: hero.muted }}>
              {profile.summary}
            </p>
            {hero.id === 30 && surge && (
              <div
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  border: `1px dashed ${hero.accent}`,
                  marginBottom: '1rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: hero.accent,
                }}
              >
                X-RAY SCAN: 29,000+ Dashcam Images · ~86% YOLO Acc · B.Tech+M.Tech CSE · MA Applied Economics
              </div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.86rem', color: hero.muted }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Mail size={14} color={hero.accent} /> {profile.email}
              </span>
              <span>{profile.phone} ({profile.phoneNote})</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: hero.accent, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </div>

          <HeroPowerCanvas
            heroSpec={hero}
            surge={surge}
            elementMode={hero.id === 34 ? F4_MODES[f4Index] : undefined}
          />
        </div>

        {/* Metrics */}
        <div className="metrics-grid">
          {metrics.map((m) => (
            <div key={m.label} className="lab-card metric-card" style={cardStyle}>
              <div className="metric-value" style={{ color: hero.accent }}>{m.value}</div>
              <div className="metric-label" style={{ color: hero.text }}>{m.label}</div>
              <div className="metric-detail" style={{ color: hero.muted }}>{m.detail}</div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <section className="section" style={{ paddingBottom: '2rem' }}>
          <h2 className="section-title" style={{ color: hero.text, marginBottom: '1.25rem' }}>
            Experience
          </h2>
          <div className="timeline">
            {experiences.map((exp) => (
              <article key={exp.id} className="lab-card exp-card" style={cardStyle}>
                <div className="exp-top">
                  <div>
                    <h3 className="exp-title" style={{ color: hero.text }}>{exp.title}</h3>
                    <p className="exp-org" style={{ color: hero.accent }}>{exp.organization}</p>
                  </div>
                  <span className="exp-period" style={{ color: hero.muted, borderColor: hero.border }}>
                    {exp.period}
                  </span>
                </div>
                <ul className="exp-list" style={{ color: hero.muted }}>
                  {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <ProjectsSection
          cardStyle={cardStyle}
          textColor={hero.text}
          mutedColor={hero.muted}
          accentColor={hero.accent}
          alignStart
        />

        {/* Skills & Education */}
        <div className="skills-grid" style={{ marginTop: '1.5rem' }}>
          <div className="lab-card skill-card" style={cardStyle}>
            <h3 style={{ margin: '0 0 0.85rem', color: hero.accent }}>Technical Arsenal</h3>
            <div className="pill-row">
              {skillGroups.flatMap((g) => g.items).map((s) => (
                <span key={s} className="tech-pill" style={{ borderColor: hero.border, color: hero.text }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="lab-card skill-card" style={cardStyle}>
            <h3 style={{ margin: '0 0 0.85rem', color: hero.accent }}>Education</h3>
            {education.slice(0, 3).map((ed, i) => (
              <div key={i} style={{ marginBottom: '0.65rem', fontSize: '0.88rem' }}>
                <strong>{ed.degree}</strong>
                <div style={{ color: hero.muted }}>{ed.institution} ({ed.period})</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
