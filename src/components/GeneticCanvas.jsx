import { useEffect, useRef, useState } from 'react';
import { Cpu, RotateCcw, Zap } from 'lucide-react';

export default function GeneticCanvas() {
  const canvasRef = useRef(null);
  const [popSize, setPopSize] = useState(40);
  const [mutationRate, setMutationRate] = useState(0.08);
  const [generation, setGeneration] = useState(1);
  const [bestDist, setBestDist] = useState(142);
  const [resetTick, setResetTick] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let gen = 1;
    let step = 0;
    const lifeSpan = 90;

    const createAgent = (dna) => ({
      x: 0.12,
      y: 0.5,
      vx: 0,
      vy: 0,
      dna:
        dna ||
        Array.from({ length: lifeSpan }, () => ({
          ax: (Math.random() - 0.5) * 0.0022,
          ay: (Math.random() - 0.5) * 0.0022,
        })),
      reached: false,
    });

    let population = Array.from({ length: popSize }, () => createAgent());
    const target = { x: 0.86, y: 0.5 };
    const barrier = { x: 0.48, y: 0.25, w: 0.04, h: 0.5 };

    const evolve = () => {
      const scored = population.map((a) => {
        const dx = a.x - target.x;
        const dy = a.y - target.y;
        const d = Math.hypot(dx, dy);
        let fitness = 1 / (d + 0.01);
        if (a.reached) fitness *= 4;
        return { agent: a, fitness, d };
      });
      scored.sort((a, b) => b.fitness - a.fitness);
      setBestDist(Math.round(scored[0].d * 500));

      const pool = scored.slice(0, Math.max(4, Math.floor(popSize * 0.28)));
      population = Array.from({ length: popSize }, () => {
        const p1 = pool[Math.floor(Math.random() * pool.length)].agent;
        const p2 = pool[Math.floor(Math.random() * pool.length)].agent;
        const mid = Math.floor(Math.random() * lifeSpan);
        const childDna = p1.dna.map((gene, idx) => {
          const base = idx < mid ? gene : p2.dna[idx];
          if (Math.random() < mutationRate) {
            return {
              ax: (Math.random() - 0.5) * 0.0024,
              ay: (Math.random() - 0.5) * 0.0024,
            };
          }
          return base;
        });
        return createAgent(childDna);
      });
      gen += 1;
      setGeneration(gen);
    };

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#050a0f';
      ctx.fillRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 28 * dpr) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      // Obstacle barrier
      ctx.fillStyle = 'rgba(248, 113, 113, 0.18)';
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.6)';
      ctx.lineWidth = 1.5 * dpr;
      ctx.fillRect(barrier.x * w, barrier.y * h, barrier.w * w, barrier.h * h);
      ctx.strokeRect(barrier.x * w, barrier.y * h, barrier.w * w, barrier.h * h);

      // Target node
      ctx.beginPath();
      ctx.arc(target.x * w, target.y * h, 10 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(52, 211, 153, 0.25)';
      ctx.fill();
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2 * dpr;
      ctx.stroke();

      // Update and draw agents
      population.forEach((a) => {
        if (!a.reached && step < lifeSpan) {
          const hitBarrier =
            a.x > barrier.x &&
            a.x < barrier.x + barrier.w &&
            a.y > barrier.y &&
            a.y < barrier.y + barrier.h;
          if (!hitBarrier) {
            a.vx = (a.vx + a.dna[step].ax) * 0.94;
            a.vy = (a.vy + a.dna[step].ay) * 0.94;
            a.x = Math.max(0.02, Math.min(0.98, a.x + a.vx));
            a.y = Math.max(0.05, Math.min(0.95, a.y + a.vy));
          }
          if (Math.hypot(a.x - target.x, a.y - target.y) < 0.035) {
            a.reached = true;
          }
        }
        ctx.beginPath();
        ctx.arc(a.x * w, a.y * h, 3.2 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = a.reached ? '#34d399' : '#22d3ee';
        ctx.fill();
      });

      step += 1;
      if (step >= lifeSpan) {
        step = 0;
        evolve();
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [popSize, mutationRate, resetTick]);

  const speedup = (1 + (popSize / 20) * 1.4).toFixed(1);

  return (
    <div className="vision-panel" style={{ borderColor: 'rgba(52, 211, 153, 0.35)' }}>
      <div className="vision-panel-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#34d399' }}>
          <Cpu size={14} /> GA_PARALLEL_SIM // OPENMP + MPI
        </span>
        <span>GEN #{generation} · BEST Δ {bestDist}px</span>
      </div>

      <div style={{ position: 'relative', height: '250px' }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      <div
        className="vision-panel-footer"
        style={{ flexWrap: 'wrap', gap: '0.75rem', padding: '0.75rem 0.95rem' }}
      >
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.72rem' }}>
          <span>Pop: {popSize}</span>
          <input
            type="range"
            min="15"
            max="80"
            value={popSize}
            onChange={(e) => setPopSize(Number(e.target.value))}
            style={{ width: '75px', accentColor: '#34d399' }}
          />
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.72rem' }}>
          <span>Mut: {Math.round(mutationRate * 100)}%</span>
          <input
            type="range"
            min="1"
            max="25"
            value={Math.round(mutationRate * 100)}
            onChange={(e) => setMutationRate(Number(e.target.value) / 100)}
            style={{ width: '75px', accentColor: '#22d3ee' }}
          />
        </label>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#34d399' }}>
          <Zap size={12} /> {speedup}x Est. Speedup
        </span>
        <button
          type="button"
          onClick={() => setResetTick((t) => t + 1)}
          className="filter-btn"
          style={{ padding: '0.22rem 0.55rem', fontSize: '0.7rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
        >
          <RotateCcw size={11} /> Reset
        </button>
      </div>
    </div>
  );
}
