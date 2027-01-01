import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Compass, FileText, Terminal } from 'lucide-react';
import { education, experiences, profile, projects, skillGroups } from '../data/resumeData';

export default function BetaVersionLab({ onExitBeta, onOpenResume }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 300, y: 110 });
  const [phosphor, setPhosphor] = useState('green');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'cat beta_manifest.txt',
      out: [
        'BETA-VERSION LAB // V11 (CRT Terminal) + V20 (Magnetic Vector Field)',
        `${profile.name} — ${profile.role}`,
        'Type or click: whoami, experience, projects, skills, education, contact, resume, clear',
      ],
    },
  ]);

  const accent = phosphor === 'green' ? '#4ade80' : '#facc15';
  const dim = phosphor === 'green' ? 'rgba(74, 222, 128, 0.28)' : 'rgba(250, 204, 21, 0.28)';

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
      if (w <= 0 || h <= 0) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#070907';
      ctx.fillRect(0, 0, w, h);

      const cols = w < 520 ? 10 : 18;
      const rows = 5;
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
          ctx.strokeStyle = active ? accent : 'rgba(255, 255, 255, 0.22)';
          ctx.lineWidth = active ? 2.1 : 1.2;
          ctx.beginPath();
          ctx.moveTo(-9, 0);
          ctx.lineTo(9, 0);
          ctx.stroke();

          ctx.fillStyle = active ? accent : 'rgba(255, 255, 255, 0.35)';
          ctx.beginPath();
          ctx.arc(9, 0, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [accent]);

  const updatePointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    if (pt && rect.width > 0 && rect.height > 0) {
      pointerRef.current = { x: pt.clientX - rect.left, y: pt.clientY - rect.top };
    }
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase().replace(/^\.\//, '');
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
      out = experiences.flatMap((e) => [
        `[${e.period}] ${e.title} @ ${e.organization}`,
        ...e.highlights.map((h) => `  - ${h}`),
      ]);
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

  return (
    <div style={{ minHeight: '100vh', background: '#050706', color: '#ffffff', padding: '1.25rem 0 5.5rem' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <button
            type="button"
            onClick={onExitBeta}
            className="btn btn-secondary"
            style={{ borderColor: accent, color: accent, borderRadius: 0, padding: '0.48rem 0.9rem', fontSize: '0.84rem' }}
          >
            <ArrowLeft size={15} /> Back to Main Portfolio
          </button>

          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setPhosphor((p) => (p === 'green' ? 'amber' : 'green'))}
              className="filter-btn"
              style={{ color: accent, borderColor: dim, borderRadius: 0 }}
            >
              Phosphor: {phosphor.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="btn btn-primary"
              style={{ background: accent, color: '#050706', borderRadius: 0, padding: '0.48rem 0.9rem', fontSize: '0.84rem' }}
            >
              <FileText size={14} /> Resume
            </button>
          </div>
        </div>

        {/* V20 Magnetic Vector Field + Kinetic Header */}
        <div style={{ border: `2px solid ${accent}`, marginBottom: '1.25rem', background: '#070907' }}>
          <div style={{ padding: '1.15rem 1.25rem', borderBottom: `1px solid ${dim}`, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: accent, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Compass size={13} /> BETA-VERSION // V11 TERMINAL × V20 MAGNETIC FIELD
              </span>
              <h1 style={{ margin: '0.25rem 0 0', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 5vw, 3.1rem)', lineHeight: 1, textTransform: 'uppercase' }}>
                {profile.name}
              </h1>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#94a3b8' }}>
              MOVE CURSOR / TOUCH FIELD
            </span>
          </div>

          <div style={{ height: '165px', touchAction: 'none' }}>
            <canvas
              ref={canvasRef}
              onMouseMove={updatePointer}
              onTouchMove={updatePointer}
              style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
            />
          </div>
        </div>

        {/* V11 Interactive CRT Terminal */}
        <div style={{ border: `2px solid ${dim}`, background: '#040b05', color: accent, fontFamily: 'var(--font-mono)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.65rem 1rem', borderBottom: `1px solid ${dim}`, background: '#061108', fontSize: '0.78rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Terminal size={14} /> sandeep@beta-lab: ~
            </span>
            <span>READY</span>
          </div>

          <div style={{ padding: '0.8rem 1rem', display: 'flex', flexWrap: 'wrap', gap: '0.45rem', borderBottom: `1px solid ${dim}` }}>
            {['whoami', 'experience', 'projects', 'skills', 'education', 'contact', 'clear'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => runCommand(c)}
                className="filter-btn"
                style={{ color: accent, borderColor: dim, borderRadius: 0, padding: '0.26rem 0.62rem', fontSize: '0.74rem' }}
              >
                ./{c}
              </button>
            ))}
          </div>

          <div style={{ padding: '1rem', display: 'grid', gap: '0.8rem', minHeight: '260px', maxHeight: '45vh', overflowY: 'auto', fontSize: '0.83rem', lineHeight: 1.58 }}>
            {history.map((item, idx) => (
              <div key={idx}>
                <div style={{ opacity: 0.72 }}>$ {item.cmd}</div>
                {item.out.map((line, i) => (
                  <div key={i} style={{ whiteSpace: 'pre-wrap' }}>{line}</div>
                ))}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
              setInput('');
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem', borderTop: `1px solid ${dim}`, background: '#050e07' }}
          >
            <span>$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type command (whoami, projects, skills, clear)..."
              style={{ flex: 1, background: 'transparent', border: 'none', color: accent, fontFamily: 'inherit', fontSize: '0.85rem', outline: 'none' }}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
