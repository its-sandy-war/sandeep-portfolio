import { useEffect, useRef, useState } from 'react';
import { Box, RotateCcw } from 'lucide-react';

export default function HeadPoseCanvas() {
  const canvasRef = useRef(null);
  const [angles, setAngles] = useState({ pitch: 12, yaw: -22, roll: 4 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const anglesRef = useRef(angles);
  anglesRef.current = angles;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const vertices = [
      [-1, -1.2, -0.8],
      [1, -1.2, -0.8],
      [1, 1.2, -0.8],
      [-1, 1.2, -0.8],
      [-1, -1.2, 0.8],
      [1, -1.2, 0.8],
      [1, 1.2, 0.8],
      [-1, 1.2, 0.8],
      // Facial landmark nose tip & eyes
      [0, 0.1, 1.25],
      [-0.45, -0.3, 0.85],
      [0.45, -0.3, 0.85],
    ];

    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      [9, 8], [10, 8],
    ];

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#06070d';
      ctx.fillRect(0, 0, w, h);

      const rx = (anglesRef.current.pitch * Math.PI) / 180;
      const ry = (anglesRef.current.yaw * Math.PI) / 180;
      const rz = (anglesRef.current.roll * Math.PI) / 180;

      const project = ([x, y, z]) => {
        // Rotate Y (yaw)
        let x1 = x * Math.cos(ry) + z * Math.sin(ry);
        let z1 = -x * Math.sin(ry) + z * Math.cos(ry);
        // Rotate X (pitch)
        let y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
        let z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        // Rotate Z (roll)
        let x3 = x1 * Math.cos(rz) - y2 * Math.sin(rz);
        let y3 = x1 * Math.sin(rz) + y2 * Math.cos(rz);

        const scale = (Math.min(w, h) * 0.24) / (3.4 - z2 * 0.45);
        return [w / 2 + x3 * scale, h / 2 + y3 * scale];
      };

      const pts = vertices.map(project);

      ctx.lineWidth = 1.6 * dpr;
      edges.forEach(([a, b], idx) => {
        ctx.strokeStyle = idx >= 12 ? '#34d399' : '#818cf8';
        ctx.beginPath();
        ctx.moveTo(pts[a][0], pts[a][1]);
        ctx.lineTo(pts[b][0], pts[b][1]);
        ctx.stroke();
      });

      // Nose vector
      ctx.beginPath();
      ctx.arc(pts[8][0], pts[8][1], 4.5 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = '#22d3ee';
      ctx.fill();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const startDrag = (clientX, clientY) => {
    dragRef.current = { active: true, lastX: clientX, lastY: clientY };
  };

  const moveDrag = (clientX, clientY) => {
    if (!dragRef.current.active) return;
    const dx = clientX - dragRef.current.lastX;
    const dy = clientY - dragRef.current.lastY;
    dragRef.current.lastX = clientX;
    dragRef.current.lastY = clientY;
    setAngles((prev) => ({
      ...prev,
      yaw: Math.max(-75, Math.min(75, Math.round(prev.yaw + dx * 0.6))),
      pitch: Math.max(-60, Math.min(60, Math.round(prev.pitch - dy * 0.6))),
    }));
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  const cosY = Math.cos((angles.yaw * Math.PI) / 180).toFixed(2);
  const sinY = Math.sin((angles.yaw * Math.PI) / 180).toFixed(2);

  return (
    <div className="vision-panel" style={{ borderColor: 'rgba(129, 140, 248, 0.35)' }}>
      <div className="vision-panel-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#818cf8' }}>
          <Box size={14} /> 3D_HEAD_POSE // OPENGL_MATRIX
        </span>
        <span>DRAG TO ROTATE</span>
      </div>

      <div style={{ position: 'relative', height: '240px', touchAction: 'none' }}>
        <canvas
          ref={canvasRef}
          onMouseDown={(e) => startDrag(e.clientX, e.clientY)}
          onMouseMove={(e) => moveDrag(e.clientX, e.clientY)}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          onTouchStart={(e) => e.touches[0] && startDrag(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchMove={(e) => e.touches[0] && moveDrag(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchEnd={endDrag}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab' }}
        />
      </div>

      <div className="vision-panel-footer" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
        <span>
          P: {angles.pitch}° · Y: {angles.yaw}° · R: {angles.roll}°
        </span>
        <span style={{ color: '#818cf8' }}>
          R_y = [{cosY}, {sinY}]
        </span>
        <button
          type="button"
          onClick={() => setAngles({ pitch: 12, yaw: -22, roll: 4 })}
          className="filter-btn"
          style={{ padding: '0.22rem 0.55rem', fontSize: '0.7rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
        >
          <RotateCcw size={11} /> Reset
        </button>
      </div>
    </div>
  );
}
