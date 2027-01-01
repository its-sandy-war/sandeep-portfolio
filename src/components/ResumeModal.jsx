import { Printer, X } from 'lucide-react';
import { education, experiences, profile, projects, skillGroups } from '../data/resumeData';

export default function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Printable Resume">
      <div className="resume-toolbar no-print">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#94a3b8' }}>
          PRINTABLE_RESUME_VIEW // PLACEHOLDER PHONE ACTIVE
        </span>
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-primary"
            style={{ padding: '0.5rem 0.95rem', fontSize: '0.85rem' }}
          >
            <Printer size={15} />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 0.85rem', fontSize: '0.85rem' }}
          >
            <X size={15} />
            <span>Close</span>
          </button>
        </div>
      </div>

      <div className="resume-sheet">
        <header style={{ textAlign: 'center', borderBottom: '2px solid #0f172a', paddingBottom: '0.75rem' }}>
          <h1 style={{ margin: 0, fontSize: '1.6rem', letterSpacing: '0.04em' }}>
            {profile.name.toUpperCase()}
          </h1>
          <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: '#334155' }}>
            {profile.location} | {profile.phone} | {profile.email} | {profile.linkedinLabel}
          </p>
        </header>

        <section style={{ marginTop: '0.9rem' }}>
          <h2 style={headingStyle}>SUMMARY</h2>
          <p style={bodyStyle}>{profile.summary}</p>
        </section>

        <section style={{ marginTop: '0.9rem' }}>
          <h2 style={headingStyle}>PROFESSIONAL EXPERIENCE</h2>
          {experiences.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '0.65rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <strong>
                  {exp.title} | {exp.organization}
                </strong>
                <span style={{ fontStyle: 'italic', color: '#475569' }}>{exp.period}</span>
              </div>
              <ul style={listStyle}>
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section style={{ marginTop: '0.9rem' }}>
          <h2 style={headingStyle}>PROJECTS</h2>
          {projects
            .filter((p) => p.badge === 'Course Project')
            .map((proj) => (
              <div key={proj.id} style={{ marginBottom: '0.45rem' }}>
                <strong style={{ fontSize: '0.88rem' }}>
                  {proj.subtitle} — {proj.title} | {proj.badge}
                </strong>
                <ul style={listStyle}>
                  <li>{proj.description}</li>
                </ul>
              </div>
            ))}
        </section>

        <section style={{ marginTop: '0.9rem' }}>
          <h2 style={headingStyle}>EDUCATION</h2>
          {education.map((edu, idx) => (
            <div key={idx} style={{ marginBottom: '0.45rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                <strong>
                  {edu.degree} | {edu.institution}
                </strong>
                <span style={{ fontStyle: 'italic', color: '#475569' }}>{edu.period}</span>
              </div>
              <p style={{ ...bodyStyle, marginTop: '0.15rem' }}>{edu.detail}</p>
            </div>
          ))}
        </section>

        <section style={{ marginTop: '0.9rem' }}>
          <h2 style={headingStyle}>TECHNICAL SKILLS</h2>
          <div style={{ display: 'grid', gap: '0.25rem', fontSize: '0.84rem', color: '#1e293b' }}>
            {skillGroups.map((group) => (
              <div key={group.id}>
                <strong>{group.title}:</strong> {group.items.join(', ')}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

const headingStyle = {
  margin: '0 0 0.35rem',
  fontSize: '0.84rem',
  letterSpacing: '0.06em',
  color: '#0f172a',
  borderBottom: '1px solid #cbd5e1',
  paddingBottom: '0.18rem',
};

const bodyStyle = {
  margin: 0,
  fontSize: '0.84rem',
  lineHeight: 1.48,
  color: '#1e293b',
};

const listStyle = {
  margin: '0.25rem 0 0',
  paddingLeft: '1.15rem',
  fontSize: '0.83rem',
  lineHeight: 1.45,
  color: '#1e293b',
};
