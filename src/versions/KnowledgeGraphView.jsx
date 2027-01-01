import { useEffect, useRef, useState } from 'react';
import { FileText, Network } from 'lucide-react';
import { profile } from '../data/resumeData';

const GRAPH_NODES = [
  { id: 'sandeep', label: 'Sandeep Ahirwar', group: 'Core', color: '#22d3ee', r: 22, desc: profile.summary },
  { id: 'yolo', label: 'YOLO 29k Dashcam', group: 'Research', color: '#34d399', r: 17, desc: 'Analyzed 29,000+ road-scene images & trained CNN/YOLO detector (~86% accuracy) with TensorFlow/Keras.' },
  { id: 'headpose', label: 'Head-Pose (OpenCV)', group: 'Project', color: '#34d399', r: 15, desc: 'Real-time facial landmark tracking & orientation estimation using Python, OpenCV & MediaPipe.' },
  { id: 'hpc', label: 'Parallel GA (OpenMP/MPI)', group: 'Project', color: '#818cf8', r: 16, desc: 'Shared-memory (OpenMP) & distributed multi-VM (MPI) Genetic Algorithm optimization in C.' },
  { id: 'opengl', label: 'OpenGL Geometric Suite', group: 'Project', color: '#818cf8', r: 14, desc: 'Line/polygon rasterization & 2D/3D affine transformations in C++ and OpenGL.' },
  { id: 'iiitdm', label: 'IIITDM B.Tech+M.Tech', group: 'Education', color: '#fbbf24', r: 16, desc: 'Dual Degree in Computer Science & Engineering (2019–July 2024).' },
  { id: 'econ', label: 'MA Applied Economics', group: 'Education', color: '#f43f5e', r: 16, desc: 'Bundelkhand University, Jhansi (2026–2028): Macroeconomics, Microeconomics, Statistics, Research Methodology.' },
  { id: 'upsc', label: 'UPSC CSE Prep', group: 'Experience', color: '#fbbf24', r: 14, desc: 'July 2024 – Present: Full-time analytical, public administration & economics preparation.' },
];

const GRAPH_EDGES = [
  ['sandeep', 'yolo'], ['sandeep', 'headpose'], ['sandeep', 'hpc'], ['sandeep', 'opengl'],
  ['sandeep', 'iiitdm'], ['sandeep', 'econ'], ['sandeep', 'upsc'],
  ['iiitdm', 'yolo'], ['iiitdm', 'hpc'], ['econ', 'upsc'],
];

export default function KnowledgeGraphView({ onOpenResume }) {
  const canvasRef = useRef(null);
  const [selected, setSelected] = useState(GRAPH_NODES[0]);
  const nodesRef = useRef(
    GRAPH_NODES.map((n, idx) => ({
      ...n,
      x: 180 + Math.cos(idx * 0.9) * 110,
      y: 180 + Math.sin(idx * 0.9) * 110,
      vx: 0,
      vy: 0,
    }))
  );
  const dragIdxRef = useRef(-1);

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
      const nodes = nodesRef.current;

      // Force-directed physics step
      for (let i = 0; i < nodes.length; i++) {
        // Center gravity
        nodes[i].vx += (w / 2 - nodes[i].x) * 0.0025;
        nodes[i].vy += (h / 2 - nodes[i].y) * 0.0025;
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const d = Math.max(20, Math.hypot(dx, dy));
          const repulse = 1200 / (d * d);
          nodes[i].vx -= (dx / d) * repulse;
          nodes[i].vy -= (dy / d) * repulse;
          nodes[j].vx += (dx / d) * repulse;
          nodes[j].vy += (dy / d) * repulse;
        }
      }

      GRAPH_EDGES.forEach(([aId, bId]) => {
        const a = nodes.find((n) => n.id === aId);
        const b = nodes.find((n) => n.id === bId);
        if (!a || !b) return;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.max(1, Math.hypot(dx, dy));
        const spring = (d - 115) * 0.008;
        a.vx += (dx / d) * spring;
        a.vy += (dy / d) * spring;
        b.vx -= (dx / d) * spring;
        b.vy -= (dy / d) * spring;
      });

      nodes.forEach((n, idx) => {
        if (dragIdxRef.current !== idx) {
          n.vx *= 0.88;
          n.vy *= 0.88;
          n.x = Math.max(n.r + 12, Math.min(w - n.r - 12, n.x + n.vx));
          n.y = Math.max(n.r + 12, Math.min(h - n.r - 12, n.y + n.vy));
        }
      });

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, w, h);

      GRAPH_EDGES.forEach(([aId, bId]) => {
        const a = nodes.find((n) => n.id === aId);
        const b = nodes.find((n) => n.id === bId);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `${n.color}28`;
        ctx.fill();
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = '500 11px "Inter", sans-serif';
        ctx.fillStyle = '#f1f5f9';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.x, n.y + n.r + 14);
      });

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const findNodeAt = (clientX, clientY) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    return nodesRef.current.findIndex((n) => Math.hypot(n.x - x, n.y - y) <= n.r + 12);
  };

  const handleDown = (clientX, clientY) => {
    const idx = findNodeAt(clientX, clientY);
    if (idx !== -1) {
      dragIdxRef.current = idx;
      setSelected(nodesRef.current[idx]);
    }
  };

  const handleMove = (clientX, clientY) => {
    if (dragIdxRef.current === -1) return;
    const rect = canvasRef.current.getBoundingClientRect();
    nodesRef.current[dragIdxRef.current].x = clientX - rect.left;
    nodesRef.current[dragIdxRef.current].y = clientY - rect.top;
  };

  return (
    <div style={{ minHeight: '100vh', background: '#050811', color: '#f1f5f9', padding: '1.5rem 0 5.5rem' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
          <div>
            <span className="section-tag"><Network size={14} /> FORCE_DIRECTED_KNOWLEDGE_GRAPH</span>
            <h1 style={{ margin: '0.2rem 0 0', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)' }}>
              {profile.name} — Interactive Universe
            </h1>
          </div>
          <button type="button" onClick={onOpenResume} className="btn btn-primary" style={{ padding: '0.5rem 0.95rem' }}>
            <FileText size={15} /> Printable Resume
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem', alignItems: 'start' }}>
          <div className="vision-panel" style={{ height: '420px', touchAction: 'none' }}>
            <canvas
              ref={canvasRef}
              onMouseDown={(e) => handleDown(e.clientX, e.clientY)}
              onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
              onMouseUp={() => { dragIdxRef.current = -1; }}
              onMouseLeave={() => { dragIdxRef.current = -1; }}
              onTouchStart={(e) => e.touches[0] && handleDown(e.touches[0].clientX, e.touches[0].clientY)}
              onTouchMove={(e) => e.touches[0] && handleMove(e.touches[0].clientX, e.touches[0].clientY)}
              onTouchEnd={() => { dragIdxRef.current = -1; }}
              style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab' }}
            />
          </div>

          <div className="lab-card" style={{ padding: '1.4rem', borderColor: selected.color }}>
            <span className="project-badge" style={{ color: selected.color, borderColor: selected.color }}>
              {selected.group}
            </span>
            <h2 style={{ margin: '0.7rem 0 0.4rem', fontFamily: 'var(--font-display)' }}>{selected.label}</h2>
            <p style={{ margin: 0, color: '#cbd5e1', lineHeight: 1.65 }}>{selected.desc}</p>
            <div style={{ marginTop: '1.2rem', fontSize: '0.82rem', color: '#94a3b8' }}>
              Drag or tap any node in the physics graph to inspect connections.
            </div>
            <div style={{ marginTop: '1rem', paddingTop: '0.9rem', borderTop: '1px solid var(--border-subtle)', fontSize: '0.84rem', color: '#94a3b8' }}>
              <div>{profile.email} · {profile.phone} ({profile.phoneNote})</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
