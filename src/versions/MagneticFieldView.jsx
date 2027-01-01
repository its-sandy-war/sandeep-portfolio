import { useEffect, useRef } from 'react';
import { Compass, FileText, Linkedin } from 'lucide-react';
import { education, experiences, profile, projects, skillGroups } from '../data/resumeData';

export default function MagneticFieldView({ onOpenResume }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 300, y: 200 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      const w = rect.width;
      const h = rect.height;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, w, h);

      const cols = w < 500 ? 10 : 16;
      const rows = 7;
      const cellW = w / cols;
      const cellH = h / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = (c + 0.5) * cellW;
          const cy = (r + 0.5) * cellH;
          const dx = pointerRef.current.x - cx;
          const dy = pointerRef.current.y - cy;
          const angle = Math.atan2(dy, dx);
          const dist = Math.hypot(dx, dy);
          const active = dist < 140;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);
          ctx.strokeStyle = active ? '#facc15' : 'rgba(255, 255, 255, 0.25)';
          ctx.lineWidth = active ? 2.2 : 1.3;
          ctx.beginPath();
          ctx.moveTo(-10, 0);
          ctx.lineTo(10, 0);
          ctx.stroke();

          ctx.fillStyle = active ? '#facc15' : 'rgba(255, 255, 255, 0.4)';
          ctx.beginPath();
          ctx.arc(10, 0, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const updatePointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    if (pt) {
      pointerRef.current = { x: pt.clientX - rect.left, y: pt.clientY - rect.top };
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#ffffff', padding: '1.75rem 0 5.5rem' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#facc15', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <Compass size={14} /> VECTOR_FIELD_20 // MOVE CURSOR OR TOUCH
          </span>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="button" onClick={onOpenResume} className="btn btn-primary" style={{ background: '#facc15', color: '#0a0a0a', borderRadius: 0 }}>
              <FileText size={15} /> RESUME
            </button>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ borderRadius: 0, borderColor: '#facc15', color: '#facc15' }}>
              <Linkedin size={15} /> LINKEDIN
            </a>
          </div>
        </div>

        <div style={{ border: '2px solid #ffffff', position: 'relative', marginBottom: '2rem' }}>
          <div style={{ padding: 'clamp(1.25rem, 3vw, 2.25rem)', borderBottom: '2px solid #ffffff' }}>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(2.3rem, 7vw, 4.7rem)', lineHeight: 0.95, letterSpacing: '-0.04em', textTransform: 'uppercase' }}>
              {profile.name}
            </h1>
            <p style={{ margin: '0.75rem 0 0', fontFamily: 'var(--font-mono)', color: '#facc15', fontSize: '0.95rem' }}>
              {profile.role}
            </p>
          </div>
          <div style={{ height: '210px', touchAction: 'none' }}>
            <canvas
              ref={canvasRef}
              onMouseMove={updatePointer}
              onTouchMove={updatePointer}
              style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
            />
          </div>
        </div>

        <div className="projects-grid">
          <div style={{ border: '2px solid #ffffff', padding: '1.35rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', color: '#facc15', fontSize: '0.76rem', marginBottom: '0.6rem' }}>01 // EXPERIENCE</div>
            {experiences.map((e) => (
              <div key={e.id} style={{ marginBottom: '1rem' }}>
                <strong style={{ fontSize: '1.05rem' }}>{e.title}</strong>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#a3a3a3' }}>{e.organization} · {e.period}</div>
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: '#d4d4d4', lineHeight: 1.55 }}>{e.highlights[0]}</p>
              </div>
            ))}
          </div>

          <div style={{ border: '2px solid #ffffff', padding: '1.35rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', color: '#facc15', fontSize: '0.76rem', marginBottom: '0.6rem' }}>02 // PROJECTS &amp; EDUCATION</div>
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: '0.7rem' }}>
                <strong>{p.title}</strong> <span style={{ color: '#facc15', fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>[{p.subtitle}]</span>
              </div>
            ))}
            <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid #333' }}>
              {education.slice(0, 2).map((ed, i) => (
                <div key={i} style={{ fontSize: '0.85rem', color: '#d4d4d4', marginBottom: '0.35rem' }}>
                  <strong style={{ color: '#facc15' }}>{ed.degree}</strong> — {ed.institution} ({ed.period})
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', border: '2px solid #facc15', padding: '1rem 1.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
          <span>{skillGroups[1].items.join(' / ')}</span>
          <span style={{ color: '#facc15' }}>{profile.email} · {profile.phone} ({profile.phoneNote})</span>
        </div>
      </div>
    </div>
  );
}
