import { useEffect, useRef, useState } from 'react';
import { Activity, FileText, Volume2, VolumeX } from 'lucide-react';
import { education, experiences, metrics, profile, projects, skillGroups } from '../data/resumeData';

const HARMONICS = [
  { label: '220 Hz · YOLO 29K', freq: 220, mod: 3, amp: 0.7 },
  { label: '330 Hz · OpenMP/MPI', freq: 330, mod: 5, amp: 0.85 },
  { label: '440 Hz · Applied Econ', freq: 440, mod: 2, amp: 0.6 },
];

export default function OscilloscopeSynthView({ onOpenResume }) {
  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const [soundOn, setSoundOn] = useState(false);
  const [presetIdx, setPresetIdx] = useState(0);
  const preset = HARMONICS[presetIdx];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let phase = 0;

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
      ctx.fillStyle = '#040908';
      ctx.fillRect(0, 0, w, h);

      // Oscilloscope graticule
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Harmonic waveform
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const t = (x / w) * Math.PI * 4;
        const y =
          h / 2 +
          Math.sin(t * preset.mod + phase) * (h * 0.28 * preset.amp) +
          Math.cos(t * 1.5 - phase * 0.7) * (h * 0.1);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Secondary cyan harmonic
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const t = (x / w) * Math.PI * 4;
        const y = h / 2 + Math.sin(t * (preset.mod + 1) - phase * 1.2) * (h * 0.18);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.restore();
      phase += 0.045;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [preset]);

  useEffect(() => {
    if (oscRef.current && audioCtxRef.current) {
      oscRef.current.frequency.setValueAtTime(preset.freq, audioCtxRef.current.currentTime);
    }
  }, [preset]);

  useEffect(() => {
    return () => {
      if (oscRef.current) {
        try { oscRef.current.stop(); } catch { /* ignore */ }
      }
      if (audioCtxRef.current) {
        try { audioCtxRef.current.close(); } catch { /* ignore */ }
      }
    };
  }, []);

  const toggleSound = () => {
    if (!soundOn) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = preset.freq;
      gain.gain.value = 0.035;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioCtxRef.current = ctx;
      oscRef.current = osc;
      setSoundOn(true);
    } else {
      if (oscRef.current) {
        try { oscRef.current.stop(); } catch { /* ignore */ }
      }
      if (audioCtxRef.current) {
        try { audioCtxRef.current.close(); } catch { /* ignore */ }
      }
      oscRef.current = null;
      audioCtxRef.current = null;
      setSoundOn(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#040908', color: '#ecfdf5', padding: '1.75rem 0 5.5rem' }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.8rem', marginBottom: '1.25rem' }}>
          <span className="status-chip" style={{ marginBottom: 0 }}>
            <Activity size={13} /> INSTRUMENT_21 // WEBAUDIO OSCILLOSCOPE
          </span>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button type="button" onClick={toggleSound} className="btn btn-secondary" style={{ borderColor: soundOn ? '#10b981' : undefined, color: soundOn ? '#10b981' : undefined }}>
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>{soundOn ? 'Mute Synth' : 'Play Tone'}</span>
            </button>
            <button type="button" onClick={onOpenResume} className="btn btn-primary" style={{ background: '#10b981', color: '#040908' }}>
              <FileText size={15} /> Resume
            </button>
          </div>
        </div>

        <div className="vision-panel" style={{ borderColor: 'rgba(16, 185, 129, 0.4)', marginBottom: '1.75rem' }}>
          <div className="vision-panel-header">
            <span style={{ color: '#10b981' }}>CH1: {preset.label}</span>
            <span>{soundOn ? 'AUDIO: ACTIVE' : 'AUDIO: MUTED'}</span>
          </div>
          <div style={{ height: '180px' }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
          </div>
          <div className="vision-panel-footer" style={{ flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {HARMONICS.map((h, i) => (
                <button
                  key={h.label}
                  type="button"
                  onClick={() => setPresetIdx(i)}
                  className={`filter-btn ${presetIdx === i ? 'active' : ''}`}
                  style={{ padding: '0.25rem 0.6rem', fontSize: '0.72rem' }}
                >
                  {h.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lab-card" style={{ padding: '1.5rem', marginBottom: '1.5rem', borderColor: 'rgba(16, 185, 129, 0.25)' }}>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.7rem)' }}>{profile.name}</h1>
          <p style={{ margin: '0.35rem 0 0.85rem', fontFamily: 'var(--font-mono)', color: '#10b981' }}>{profile.role}</p>
          <p style={{ margin: 0, color: '#cbd5e1', lineHeight: 1.65 }}>{profile.summary}</p>
          <div className="metrics-grid" style={{ marginTop: '1.25rem' }}>
            {metrics.map((m) => (
              <div key={m.label} style={{ padding: '0.85rem', borderRadius: '10px', background: 'rgba(4,9,8,0.7)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className={`metric-value ${m.accent}`} style={{ fontSize: '1.25rem' }}>{m.value}</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          <div className="lab-card" style={{ padding: '1.35rem' }}>
            <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem', color: '#10b981' }}>Experience &amp; Projects</h2>
            {experiences.map((e) => (
              <div key={e.id} style={{ marginBottom: '0.75rem', fontSize: '0.88rem' }}>
                <strong>{e.title}</strong> ({e.period})
              </div>
            ))}
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: '0.5rem', fontSize: '0.86rem', color: '#94a3b8' }}>
                • <strong style={{ color: '#f1f5f9' }}>{p.title}</strong> — {p.subtitle}
              </div>
            ))}
          </div>
          <div className="lab-card" style={{ padding: '1.35rem' }}>
            <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.1rem', color: '#22d3ee' }}>Education &amp; Stack</h2>
            {education.slice(0, 2).map((ed, i) => (
              <div key={i} style={{ marginBottom: '0.6rem', fontSize: '0.86rem' }}>
                <strong>{ed.degree}</strong> — {ed.institution} ({ed.period})
              </div>
            ))}
            <div className="pill-row" style={{ marginTop: '0.75rem' }}>
              {skillGroups.flatMap((g) => g.items).slice(0, 10).map((s) => (
                <span key={s} className="tech-pill">{s}</span>
              ))}
            </div>
            <div style={{ marginTop: '0.85rem', fontSize: '0.82rem', color: '#94a3b8' }}>
              {profile.email} · {profile.phone} ({profile.phoneNote})
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
