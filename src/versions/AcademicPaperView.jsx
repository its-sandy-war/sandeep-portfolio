import { useState } from 'react';
import { BookOpen, Copy, Check, FileText } from 'lucide-react';
import { education, experiences, profile, projects, skillGroups } from '../data/resumeData';

export default function AcademicPaperView({ onOpenResume }) {
  const [copiedBib, setCopiedBib] = useState(null);

  const copyBib = async (proj) => {
    const bib = `@misc{ahirwar_${proj.id},\n  author = {Sandeep Ahirwar},\n  title = {${proj.title}},\n  note = {${proj.subtitle}}\n}`;
    try {
      await navigator.clipboard.writeText(bib);
      setCopiedBib(proj.id);
      setTimeout(() => setCopiedBib(null), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fdfdfc', color: '#1e293b', padding: '2.25rem 0 5.5rem', fontFamily: 'Georgia, Cambria, "Times New Roman", serif' }}>
      <div className="container" style={{ maxWidth: '820px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', fontFamily: 'var(--font-sans)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: '#1d4ed8', fontWeight: 600 }}>
            <BookOpen size={15} /> ACADEMIC CURRICULUM VITAE
          </span>
          <button type="button" onClick={onOpenResume} className="btn btn-primary" style={{ background: '#1d4ed8', color: '#fff', padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}>
            <FileText size={14} /> Printable PDF
          </button>
        </div>

        <article style={{ background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: 'clamp(1.25rem, 4vw, 2.75rem)', boxShadow: '0 8px 30px rgba(15,23,42,0.06)' }}>
          <header style={{ textAlign: 'center', borderBottom: '1px solid #cbd5e1', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
            <h1 style={{ margin: 0, fontSize: 'clamp(1.7rem, 3.5vw, 2.25rem)', color: '#0f172a' }}>{profile.name}</h1>
            <p style={{ margin: '0.4rem 0 0', fontSize: '0.96rem', color: '#334155' }}>{profile.role}</p>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.85rem', color: '#64748b', fontFamily: 'var(--font-sans)' }}>
              {profile.location} · {profile.email} · {profile.phone} ({profile.phoneNote})
            </p>
          </header>

          <section style={{ marginBottom: '1.5rem', background: '#f8fafc', padding: '1rem 1.2rem', borderLeft: '3px solid #1d4ed8' }}>
            <strong style={{ fontSize: '0.85rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Abstract — </strong>
            <span style={{ fontSize: '0.95rem', lineHeight: 1.65 }}>{profile.summary}</span>
          </section>

          <section style={{ marginBottom: '1.5rem' }}>
            <h2 style={secTitle}>1. Research &amp; Analytical Experience</h2>
            {experiences.map((e) => (
              <div key={e.id} style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>{e.title}, <em>{e.organization}</em></span>
                  <span style={{ fontWeight: 400, color: '#475569' }}>{e.period}</span>
                </div>
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.25rem', lineHeight: 1.6, fontSize: '0.93rem' }}>
                  {e.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section style={{ marginBottom: '1.5rem' }}>
            <h2 style={secTitle}>2. Technical Systems &amp; Coursework Projects</h2>
            {projects.map((p, idx) => (
              <div key={p.id} style={{ marginBottom: '0.9rem', paddingBottom: '0.75rem', borderBottom: '1px dashed #e2e8f0' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <strong>[P{idx + 1}] {p.title}</strong>
                  <button
                    type="button"
                    onClick={() => copyBib(p)}
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '0.2rem 0.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    {copiedBib === p.id ? <Check size={12} color="#16a34a" /> : <Copy size={12} />}
                    {copiedBib === p.id ? 'Copied BibTeX' : 'Cite'}
                  </button>
                </div>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.92rem', lineHeight: 1.55 }}>{p.description}</p>
              </div>
            ))}
          </section>

          <section style={{ marginBottom: '1.5rem' }}>
            <h2 style={secTitle}>3. Education</h2>
            {education.map((ed, i) => (
              <div key={i} style={{ marginBottom: '0.6rem', fontSize: '0.93rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                  <strong>{ed.degree} — {ed.institution}</strong>
                  <span style={{ color: '#475569' }}>{ed.period}</span>
                </div>
                <div style={{ color: '#475569', fontSize: '0.88rem' }}>{ed.detail}</div>
              </div>
            ))}
          </section>

          <section>
            <h2 style={secTitle}>4. Technical Competencies</h2>
            {skillGroups.map((g) => (
              <div key={g.id} style={{ fontSize: '0.92rem', marginBottom: '0.3rem' }}>
                <strong>{g.title}:</strong> {g.items.join(', ')}
              </div>
            ))}
          </section>
        </article>
      </div>
    </div>
  );
}

const secTitle = {
  fontSize: '1.08rem',
  borderBottom: '1px solid #0f172a',
  paddingBottom: '0.25rem',
  marginBottom: '0.75rem',
  color: '#0f172a',
};
