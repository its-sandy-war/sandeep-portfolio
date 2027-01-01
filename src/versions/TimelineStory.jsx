import { useState } from 'react';
import { Calendar, FileText, MapPin } from 'lucide-react';
import { profile, projects, skillGroups, timelineMilestones } from '../data/resumeData';

export default function TimelineStory({ onOpenResume }) {
  const [activeIdx, setActiveIdx] = useState(3);

  return (
    <div style={{ minHeight: '100vh', background: '#090d14', color: '#f1f5f9', padding: '2rem 0 5.5rem' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <span className="section-tag">
              <Calendar size={14} /> // CHRONOLOGICAL_STORY (2015 – 2028)
            </span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(1.9rem, 4vw, 2.9rem)' }}>
              {profile.name}
            </h1>
            <p style={{ margin: '0.4rem 0 0', color: '#94a3b8' }}>{profile.role}</p>
          </div>
          <button type="button" onClick={onOpenResume} className="btn btn-primary">
            <FileText size={16} /> Printable Resume
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {timelineMilestones.map((m, idx) => {
              const active = activeIdx === idx;
              return (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="lab-card"
                  style={{
                    textAlign: 'left',
                    padding: '1rem 1.15rem',
                    borderColor: active ? '#38bdf8' : 'var(--border-subtle)',
                    background: active ? 'rgba(56, 189, 248, 0.09)' : 'var(--bg-panel)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#38bdf8' }}>
                    <span>{m.year}</span>
                    <span>{m.tag}</span>
                  </div>
                  <div style={{ fontWeight: 600, marginTop: '0.3rem', color: '#f8fafc' }}>{m.title}</div>
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '0.15rem' }}>{m.place}</div>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="lab-card" style={{ padding: '1.65rem', borderColor: 'rgba(52, 211, 153, 0.35)' }}>
              <span className="project-badge">{timelineMilestones[activeIdx].tag}</span>
              <h2 style={{ margin: '0.75rem 0 0.3rem', fontFamily: 'var(--font-display)' }}>
                {timelineMilestones[activeIdx].title}
              </h2>
              <p style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#38bdf8' }}>
                {timelineMilestones[activeIdx].place} · {timelineMilestones[activeIdx].year}
              </p>
              <p style={{ margin: '0.9rem 0 0', color: '#cbd5e1', lineHeight: 1.7 }}>
                {timelineMilestones[activeIdx].summary}
              </p>
            </div>

            <div className="lab-card" style={{ padding: '1.4rem' }}>
              <h3 style={{ margin: '0 0 0.75rem', fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                Key Technical Projects
              </h3>
              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {projects.map((p) => (
                  <div key={p.id} style={{ padding: '0.7rem 0.85rem', borderRadius: '8px', background: 'rgba(7,9,13,0.6)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{p.title}</div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '0.2rem' }}>{p.description}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lab-card" style={{ padding: '1.35rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.8rem' }}>
                {skillGroups.flatMap((g) => g.items).map((s) => (
                  <span key={s} className="tech-pill">{s}</span>
                ))}
              </div>
              <div style={{ fontSize: '0.84rem', color: '#94a3b8', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={14} color="#38bdf8" /> {profile.location}
                </span>
                <span>{profile.email}</span>
                <span>{profile.phone} ({profile.phoneNote})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
