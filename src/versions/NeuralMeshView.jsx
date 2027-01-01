import { useEffect, useRef, useState } from 'react';
import { FileText, Linkedin, Mail, Sparkles } from 'lucide-react';
import { education, experiences, metrics, profile, projects, skillGroups } from '../data/resumeData';

export default function NeuralMeshView({ onOpenResume }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999 });
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const COUNT = window.innerWidth < 700 ? 45 : 85;
    const nodes = Array.from({ length: COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      r: 1.8 + Math.random() * 2,
    }));

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#03050a';
      ctx.fillRect(0, 0, w, h);

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dxp = px - n.x;
        const dyp = py - n.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 180 && distP > 1) {
          n.vx += (dxp / distP) * 0.04;
          n.vy += (dyp / distP) * 0.04;
        }
        n.vx *= 0.99;
        n.vy *= 0.99;
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 135) {
            const alpha = (1 - d / 135) * 0.35;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = distP < 150 ? '#c084fc' : '#38bdf8';
        ctx.fill();
      }
      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    const onMove = (e) => {
      const pt = e.touches ? e.touches[0] : e;
      if (pt) pointerRef.current = { x: pt.clientX, y: pt.clientY };
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });
    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#f8fafc', paddingBottom: '5.5rem' }}>
      <canvas
        ref={canvasRef}
        style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '2rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.8rem', marginBottom: '1.75rem' }}>
          <span className="status-chip" style={{ marginBottom: 0, borderColor: 'rgba(192,132,252,0.45)', color: '#c084fc', background: 'rgba(192,132,252,0.1)' }}>
            <Sparkles size={13} /> SYNAPTIC_FIELD // MOVE CURSOR OR TOUCH
          </span>
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button type="button" onClick={onOpenResume} className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #38bdf8, #c084fc)', color: '#03050a', padding: '0.5rem 0.95rem' }}>
              <FileText size={15} /> Resume
            </button>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 0.95rem' }}>
              <Linkedin size={15} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="lab-card" style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', background: 'rgba(6, 10, 20, 0.72)', borderColor: 'rgba(56, 189, 248, 0.3)' }}>
          <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.3rem)' }}>
            <span className="hero-gradient">{profile.name}</span>
          </h1>
          <p className="hero-role" style={{ color: '#c084fc' }}>&gt;_ {profile.role}</p>
          <p style={{ color: '#cbd5e1', lineHeight: 1.7, maxWidth: '64ch', margin: '0 0 1.25rem' }}>{profile.summary}</p>

          <div className="filter-bar" style={{ marginBottom: '1.25rem' }}>
            {['overview', 'experience', 'projects', 'education'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTab(t)}
                className={`filter-btn ${activeTab === t ? 'active' : ''}`}
                style={{ textTransform: 'uppercase' }}
              >
                {t}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="metrics-grid" style={{ marginTop: 0 }}>
              {metrics.map((m) => (
                <div key={m.label} className="lab-card metric-card" style={{ background: 'rgba(3, 5, 10, 0.72)' }}>
                  <div className={`metric-value ${m.accent}`}>{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                  <div className="metric-detail">{m.detail}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'experience' && (
            <div style={{ display: 'grid', gap: '1rem' }}>
              {experiences.map((e) => (
                <div key={e.id} className="lab-card" style={{ padding: '1.2rem', background: 'rgba(3, 5, 10, 0.72)' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong>{e.title} — {e.organization}</strong>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#38bdf8' }}>{e.period}</span>
                  </div>
                  <ul className="exp-list" style={{ marginTop: '0.5rem', marginBottom: 0 }}>
                    {e.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="projects-grid">
              {projects.map((p) => (
                <div key={p.id} className="lab-card" style={{ padding: '1.2rem', background: 'rgba(3, 5, 10, 0.72)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#c084fc' }}>{p.subtitle}</div>
                  <h3 style={{ margin: '0.35rem 0', fontSize: '1.08rem' }}>{p.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: '#94a3b8', lineHeight: 1.55 }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'education' && (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {education.map((ed, i) => (
                <div key={i} className="lab-card" style={{ padding: '1.1rem', background: 'rgba(3, 5, 10, 0.72)' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.4rem' }}>
                    <strong>{ed.degree}</strong>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#34d399' }}>{ed.period}</span>
                  </div>
                  <div style={{ color: '#38bdf8', fontSize: '0.88rem', marginTop: '0.2rem' }}>{ed.institution}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.25rem' }}>{ed.detail}</div>
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: '1.35rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {skillGroups.flatMap((g) => g.items).slice(0, 12).map((s) => (
              <span key={s} className="tech-pill">{s}</span>
            ))}
          </div>
          <div style={{ marginTop: '0.9rem', fontSize: '0.84rem', color: '#94a3b8', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}><Mail size={14} color="#38bdf8" /> {profile.email}</span>
            <span>{profile.phone} ({profile.phoneNote})</span>
          </div>
        </div>
      </div>
    </div>
  );
}
