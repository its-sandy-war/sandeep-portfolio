import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

export default function HeroPowerCanvas({ heroSpec, surge, elementMode }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let tick = 0;

    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.004,
      vy: (Math.random() - 0.5) * 0.004,
      size: 1.5 + Math.random() * 2.5,
    }));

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

      const rw = w / dpr;
      const rh = h / dpr;
      const cx = (pointerRef.current.active ? pointerRef.current.x : 0.5) * rw;
      const cy = (pointerRef.current.active ? pointerRef.current.y : 0.5) * rh;
      const speedMult = surge ? 2.6 : 1;
      const { accent, accent2, bg, canvasMode } = heroSpec;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, rw, rh);

      if (canvasMode === 'arc-reactor' || canvasMode === 'shield') {
        const rings = canvasMode === 'shield' ? 4 : 5;
        for (let r = 1; r <= rings; r++) {
          ctx.beginPath();
          ctx.arc(rw / 2, rh / 2, r * 24 + (surge ? Math.sin(tick * 0.2) * 4 : 0), 0, Math.PI * 2);
          ctx.strokeStyle = r % 2 === 0 ? accent2 : accent;
          ctx.lineWidth = r === 1 ? 3 : 1.8;
          ctx.stroke();
        }
        ctx.save();
        ctx.translate(rw / 2, rh / 2);
        ctx.rotate(tick * 0.02 * speedMult);
        for (let i = 0; i < (canvasMode === 'shield' ? 5 : 8); i++) {
          ctx.rotate((Math.PI * 2) / (canvasMode === 'shield' ? 5 : 8));
          ctx.beginPath();
          ctx.moveTo(16, 0);
          ctx.lineTo(canvasMode === 'shield' ? 42 : 95, 0);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.restore();
      } else if (canvasMode === 'web-slinger') {
        const anchors = 10;
        for (let i = 0; i < anchors; i++) {
          const ang = (i / anchors) * Math.PI * 2 + tick * 0.003;
          const ax = rw / 2 + Math.cos(ang) * rw * 0.48;
          const ay = rh / 2 + Math.sin(ang) * rh * 0.48;
          ctx.strokeStyle = i % 2 === 0 ? accent : accent2;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(ax, ay);
          ctx.stroke();
        }
        for (let r = 25; r <= 110; r += 28) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.stroke();
        }
      } else if (canvasMode === 'lightning') {
        const bolts = surge ? 5 : 2;
        for (let b = 0; b < bolts; b++) {
          ctx.beginPath();
          let lx = (rw / (bolts + 1)) * (b + 1);
          let ly = 0;
          ctx.moveTo(lx, ly);
          while (ly < rh) {
            lx += (Math.random() - 0.5) * 34;
            ly += 18 + Math.random() * 14;
            ctx.lineTo(lx, ly);
          }
          ctx.strokeStyle = b % 2 === 0 ? accent : accent2;
          ctx.lineWidth = surge ? 2.6 : 1.8;
          ctx.stroke();
        }
      } else if (canvasMode === 'mandala' || canvasMode === 'ten-rings') {
        const count = canvasMode === 'ten-rings' ? 10 : 6;
        ctx.save();
        ctx.translate(rw / 2, rh / 2);
        ctx.rotate(tick * 0.015 * speedMult);
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2;
          const rx = Math.cos(ang) * 58;
          const ry = Math.sin(ang) * 58;
          ctx.beginPath();
          ctx.arc(rx, ry, canvasMode === 'ten-rings' ? 18 : 34, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? accent : accent2;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
        ctx.restore();
      } else if (canvasMode === 'sonar-waves' || canvasMode === 'gamma-pulse' || canvasMode === 'quantum') {
        const maxR = Math.max(rw, rh) * 0.55;
        for (let i = 0; i < 4; i++) {
          const r = ((tick * 1.6 * speedMult + i * 45) % maxR);
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? accent : accent2;
          ctx.globalAlpha = Math.max(0.1, 1 - r / maxR);
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else if (canvasMode === 'bat-signal') {
        const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 130);
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.55)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, rw, rh);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 42, 0, Math.PI * 2);
        ctx.stroke();
      } else if (canvasMode === 'crosshair') {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.moveTo(cx - 52, cy);
        ctx.lineTo(cx + 52, cy);
        ctx.moveTo(cx, cy - 52);
        ctx.lineTo(cx, cy + 52);
        ctx.stroke();
      } else {
        // cosmic-aura, voxel-matrix, illusion, xray, elements
        particles.forEach((p, idx) => {
          p.x += p.vx * speedMult;
          p.y += p.vy * speedMult;
          if (p.x < 0 || p.x > 1) p.vx *= -1;
          if (p.y < 0 || p.y > 1) p.vy *= -1;
          ctx.fillStyle = idx % 2 === 0 ? accent : accent2;
          if (canvasMode === 'voxel-matrix') {
            ctx.fillRect(p.x * rw, p.y * rh, p.size * 2.5, p.size * 2.5);
          } else {
            ctx.beginPath();
            ctx.arc(p.x * rw, p.y * rh, p.size * (surge ? 1.4 : 1), 0, Math.PI * 2);
            ctx.fill();
          }
        });
        if (canvasMode === 'elements' && elementMode) {
          ctx.font = '600 13px "JetBrains Mono", monospace';
          ctx.fillStyle = accent;
          ctx.fillText(`ACTIVE: ${elementMode.toUpperCase()}`, 14, rh - 14);
        }
      }

      ctx.restore();
      tick += 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [heroSpec, surge, elementMode]);

  const updatePointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    if (pt && rect.width > 0 && rect.height > 0) {
      pointerRef.current = {
        x: Math.max(0, Math.min(1, (pt.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (pt.clientY - rect.top) / rect.height)),
        active: true,
      };
    }
  };

  return (
    <div className="vision-panel" style={{ borderColor: heroSpec.border }}>
      <div className="vision-panel-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: heroSpec.accent }}>
          <Sparkles size={14} /> {heroSpec.hero.toUpperCase()} // {heroSpec.powerName.toUpperCase()}
        </span>
        <span>{surge ? 'SURGE: MAX' : 'INTERACTIVE'}</span>
      </div>
      <div style={{ position: 'relative', height: '240px', touchAction: 'none' }}>
        <canvas
          ref={canvasRef}
          onMouseMove={updatePointer}
          onMouseLeave={() => { pointerRef.current.active = false; }}
          onTouchMove={updatePointer}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
        />
      </div>
      <div className="vision-panel-footer">
        <span style={{ color: heroSpec.accent }}>{heroSpec.powerDesc}</span>
      </div>
    </div>
  );
}
