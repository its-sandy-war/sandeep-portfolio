import { useState } from 'react';
import { Check, Copy, FileText, Linkedin, Mail, Maximize2, Minimize2, Zap } from 'lucide-react';
import { education, experiences, metrics, profile, projects, skillGroups } from '../data/resumeData';

export default function RecruiterModeView({ onOpenResume }) {
  const [fullMode, setFullMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0b1120', color: '#f8fafc', padding: '1.5rem 0 5.5rem' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <span className="status-chip" style={{ marginBottom: 0 }}>
            <Zap size={13} /> 30-SECOND RECRUITER BRIEF
          </span>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setFullMode((f) => !f)}
              className="btn btn-secondary"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
            >
              {fullMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span>{fullMode ? 'Compact 30s Scan' : 'Expand Full Details'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="btn btn-primary"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
            >
              <FileText size={14} />
              <span>Printable Resume</span>
            </button>
          </div>
        </div>

        {/* Executive Brief Card */}
        <div className="lab-card" style={{ padding: '1.65rem', background: '#0f172a', borderColor: 'rgba(16, 185, 129, 0.35)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.1rem' }}>
            <div>
              <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)' }}>
                {profile.name}
              </h1>
              <p style={{ margin: '0.3rem 0 0', color: '#34d399', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
                {profile.role} · {profile.location}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button type="button" onClick={copyEmail} className="btn btn-secondary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}>
                {copied ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                <span>{copied ? 'Copied Email' : profile.email}</span>
              </button>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}>
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* 4 Key Signals */}
          <div className="metrics-grid" style={{ marginTop: '1.25rem' }}>
            {metrics.map((m) => (
              <div key={m.label} style={{ padding: '0.9rem', borderRadius: '10px', background: 'rgba(2, 6, 23, 0.65)', border: '1px solid var(--border-subtle)' }}>
                <div className={`metric-value ${m.accent}`} style={{ fontSize: '1.25rem' }}>{m.value}</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Core Stack + Latest Education */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
            <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(2, 6, 23, 0.5)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#34d399', marginBottom: '0.5rem' }}>
                CORE STACK
              </div>
              <div className="pill-row">
                {['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MediaPipe', 'C', 'C++', 'OpenMP', 'MPI', 'OpenGL'].map((s) => (
                  <span key={s} className="tech-pill">{s}</span>
                ))}
              </div>
            </div>
            <div style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(2, 6, 23, 0.5)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#34d399', marginBottom: '0.5rem' }}>
                EDUCATION &amp; CURRENT
              </div>
              <div style={{ fontSize: '0.88rem', lineHeight: 1.55, color: '#cbd5e1' }}>
                <div><strong>MA Applied Economics</strong> · Bundelkhand University (2026–2028)</div>
                <div><strong>B.Tech + M.Tech CSE</strong> · IIITDM Kancheepuram (2019–2024)</div>
                <div style={{ color: '#94a3b8', marginTop: '0.2rem' }}>UPSC Prep: July 2024 – Present</div>
              </div>
            </div>
          </div>

          {fullMode && (
            <div style={{ marginTop: '1.5rem', display: 'grid', gap: '1rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
              <div>
                <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem', color: '#34d399' }}>Experience</h2>
                {experiences.map((e) => (
                  <div key={e.id} style={{ marginBottom: '0.75rem' }}>
                    <strong>{e.title}</strong> — {e.organization} ({e.period})
                    <ul className="exp-list" style={{ marginTop: '0.35rem' }}>
                      {e.highlights.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <div>
                <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem', color: '#34d399' }}>Projects</h2>
                <div style={{ display: 'grid', gap: '0.6rem' }}>
                  {projects.map((p) => (
                    <div key={p.id} style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
                      <strong>{p.title}</strong> ({p.subtitle}) — {p.description}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem', color: '#34d399' }}>All Technical Skills</h2>
                {skillGroups.map((g) => (
                  <div key={g.id} style={{ fontSize: '0.88rem', color: '#cbd5e1', marginBottom: '0.25rem' }}>
                    <strong>{g.title}:</strong> {g.items.join(', ')}
                  </div>
                ))}
              </div>
              <div>
                <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem', color: '#34d399' }}>All Education</h2>
                {education.map((ed, idx) => (
                  <div key={idx} style={{ fontSize: '0.88rem', color: '#cbd5e1', marginBottom: '0.25rem' }}>
                    <strong>{ed.degree}</strong> — {ed.institution} ({ed.period})
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: '#94a3b8' }}>
            <Mail size={14} color="#34d399" /> Phone: {profile.phone} ({profile.phoneNote})
          </div>
        </div>
      </div>
    </div>
  );
}
