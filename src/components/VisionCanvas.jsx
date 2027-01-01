import { useEffect, useRef, useState } from 'react';
import { Eye, Pause, Play, Crosshair } from 'lucide-react';

const DETECTIONS = [
  { label: 'vehicle', conf: 0.91, x: 0.18, y: 0.44, w: 0.24, h: 0.22, vx: 0.0005, color: '#22d3ee' },
  { label: 'vehicle', conf: 0.86, x: 0.52, y: 0.41, w: 0.18, h: 0.18, vx: -0.0004, color: '#22d3ee' },
  { label: 'pedestrian', conf: 0.88, x: 0.71, y: 0.47, w: 0.11, h: 0.25, vx: -0.0003, color: '#34d399' },
  { label: 'road_sign', conf: 0.94, x: 0.08, y: 0.18, w: 0.13, h: 0.14, vx: 0.0002, color: '#fbbf24' },
];

export default function VisionCanvas() {
  const canvasRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [coords, setCoords] = useState({ x: 240, y: 160 });
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let tick = 0;

    const boxes = DETECTIONS.map((d) => ({ ...d }));

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      const w = canvas.width;
      const h = canvas.height;
      if (w <= 0 || h <= 0) {
        animId = requestAnimationFrame(render);
        return;
      }
      ctx.save();
      ctx.clearRect(0, 0, w, h);

      // Deep lab background
      ctx.fillStyle = '#05080e';
      ctx.fillRect(0, 0, w, h);

      // Optional coordinate grid
      if (showGrid) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
        ctx.lineWidth = 1;
        const step = 28 * dpr;
        for (let gx = 0; gx < w; gx += step) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        for (let gy = 0; gy < h; gy += step) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }
      }

      // Perspective dashcam horizon + lane lines
      const horizonY = h * 0.42;
      const vanishX = w * (0.5 + (pointerRef.current.active ? (pointerRef.current.x - 0.5) * 0.08 : 0));

      ctx.strokeStyle = 'rgba(34, 211, 238, 0.18)';
      ctx.lineWidth = 1.25 * dpr;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(w, horizonY);
      ctx.stroke();

      // Road lane rays
      const laneOffsets = [-0.45, -0.16, 0.16, 0.45];
      laneOffsets.forEach((offset, idx) => {
        ctx.strokeStyle = idx === 1 || idx === 2 ? 'rgba(52, 211, 153, 0.28)' : 'rgba(34, 211, 238, 0.16)';
        ctx.setLineDash(idx === 1 || idx === 2 ? [8 * dpr, 8 * dpr] : []);
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(w * (0.5 + offset), h);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Update and draw YOLO-style bounding boxes
      boxes.forEach((b, i) => {
        if (!paused) {
          b.x += b.vx;
          if (b.x < 0.04 || b.x + b.w > 0.96) b.vx *= -1;
        }
        const bx = b.x * w;
        const by = (b.y + Math.sin(tick * 0.03 + i) * 0.008) * h;
        const bw = b.w * w;
        const bh = b.h * h;

        // Box fill & outline
        ctx.fillStyle = `${b.color}14`;
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 1.5 * dpr;
        ctx.strokeRect(bx, by, bw, bh);

        // Corner brackets
        const cLen = 8 * dpr;
        ctx.lineWidth = 2.5 * dpr;
        ctx.beginPath();
        ctx.moveTo(bx, by + cLen);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx + cLen, by);
        ctx.moveTo(bx + bw - cLen, by);
        ctx.lineTo(bx + bw, by);
        ctx.lineTo(bx + bw, by + cLen);
        ctx.stroke();

        // Label tag (clamped inside canvas bounds)
        const label = `${b.label} ${b.conf.toFixed(2)}`;
        ctx.font = `${11 * dpr}px "JetBrains Mono", monospace`;
        const textW = ctx.measureText(label).width + 10 * dpr;
        const labelX = Math.min(bx, w - textW - 4 * dpr);
        ctx.fillStyle = b.color;
        ctx.fillRect(labelX, by - 18 * dpr, textW, 18 * dpr);
        ctx.fillStyle = '#041016';
        ctx.fillText(label, labelX + 5 * dpr, by - 5 * dpr);
      });

      // Mouse tracking reticle
      if (pointerRef.current.active) {
        const px = pointerRef.current.x * w;
        const py = pointerRef.current.y * h;
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.45)';
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        ctx.arc(px, py, 14 * dpr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px - 20 * dpr, py);
        ctx.lineTo(px + 20 * dpr, py);
        ctx.moveTo(px, py - 20 * dpr);
        ctx.lineTo(px, py + 20 * dpr);
        ctx.stroke();
      }

      // Subtle scanline sweep
      if (!paused) {
        const scanY = ((tick * 1.4) % (h / dpr)) * dpr;
        const grad = ctx.createLinearGradient(0, scanY - 16 * dpr, 0, scanY + 2 * dpr);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, 'rgba(34, 211, 238, 0.14)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 16 * dpr, w, 18 * dpr);
        tick += 1;
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [paused, showGrid]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    pointerRef.current = { x: nx, y: ny, active: true };
    setCoords({ x: Math.round(nx * 640), y: Math.round(ny * 480) });
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div id="vision-lab" className="vision-panel">
      <div className="vision-panel-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#22d3ee' }}>
          <Eye size={14} /> YOLO_PERCEPTION_SIM // DASHCAM_29K
        </span>
        <span>ACC ~86% · 30 FPS</span>
      </div>

      <div style={{ position: 'relative', height: '300px' }}>
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
        />
      </div>

      <div className="vision-panel-footer">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Crosshair size={13} color="#34d399" />
          ROI ({coords.x}, {coords.y})
        </span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className="filter-btn"
            style={{ padding: '0.22rem 0.55rem', fontSize: '0.7rem' }}
          >
            Grid: {showGrid ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="filter-btn"
            style={{
              padding: '0.22rem 0.55rem',
              fontSize: '0.7rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            {paused ? <Play size={11} /> : <Pause size={11} />}
            {paused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </div>
    </div>
  );
}
