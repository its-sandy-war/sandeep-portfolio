import { useRef, useState } from 'react';
import { Briefcase, Cpu, FileText, GraduationCap, Mail, Monitor, Terminal } from 'lucide-react';
import { education, experiences, profile, projects, skillGroups } from '../data/resumeData';
import VisionCanvas from '../components/VisionCanvas';

const INITIAL_WINDOWS = [
  { id: 'about', title: 'About_Sandeep.md', icon: Terminal, x: 24, y: 24, z: 3 },
  { id: 'yolo', title: 'YOLO_Lab.exe', icon: Cpu, x: 420, y: 36, z: 2 },
  { id: 'projects', title: 'Projects_DB.app', icon: Briefcase, x: 70, y: 280, z: 1 },
  { id: 'edu', title: 'Education_Record.json', icon: GraduationCap, x: 470, y: 320, z: 1 },
];

export default function SpatialOSView({ onOpenResume }) {
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [mobileApp, setMobileApp] = useState('about');
  const dragRef = useRef({ id: null, offsetX: 0, offsetY: 0 });

  const bringToFront = (id) => {
    setWindows((prev) => {
      const maxZ = Math.max(...prev.map((w) => w.z)) + 1;
      return prev.map((w) => (w.id === id ? { ...w, z: maxZ } : w));
    });
  };

  const startDrag = (id, e) => {
    const win = windows.find((w) => w.id === id);
    if (!win) return;
    bringToFront(id);
    dragRef.current = { id, offsetX: e.clientX - win.x, offsetY: e.clientY - win.y };
  };

  const onMouseMove = (e) => {
    if (!dragRef.current.id) return;
    const { id, offsetX, offsetY } = dragRef.current;
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, x: Math.max(8, e.clientX - offsetX), y: Math.max(8, e.clientY - offsetY) } : w
      )
    );
  };

  const stopDrag = () => {
    dragRef.current.id = null;
  };

  const renderContent = (id) => {
    if (id === 'about') {
      return (
        <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.86rem', lineHeight: 1.55 }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#22d3ee' }}>{profile.name}</div>
          <div style={{ color: '#cbd5e1' }}>{profile.role}</div>
          <p style={{ margin: 0, color: '#94a3b8' }}>{profile.summary}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {skillGroups[1].items.map((s) => <span key={s} className="tech-pill">{s}</span>)}
          </div>
          <div style={{ color: '#94a3b8', fontSize: '0.8rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <span><Mail size={12} /> {profile.email}</span>
            <span>{profile.phone} ({profile.phoneNote})</span>
          </div>
        </div>
      );
    }
    if (id === 'yolo') return <VisionCanvas />;
    if (id === 'projects') {
      return (
        <div style={{ display: 'grid', gap: '0.6rem', fontSize: '0.84rem' }}>
          {projects.map((p) => (
            <div key={p.id} style={{ padding: '0.6rem', borderRadius: '8px', background: 'rgba(5,8,14,0.7)', border: '1px solid var(--border-subtle)' }}>
              <strong style={{ color: '#f8fafc' }}>{p.title}</strong>
              <div style={{ color: '#94a3b8', marginTop: '0.2rem' }}>{p.description}</div>
            </div>
          ))}
        </div>
      );
    }
    return (
      <div style={{ display: 'grid', gap: '0.6rem', fontSize: '0.83rem' }}>
        {education.map((ed, i) => (
          <div key={i} style={{ padding: '0.55rem', borderRadius: '8px', background: 'rgba(5,8,14,0.7)', border: '1px solid var(--border-subtle)' }}>
            <strong style={{ color: '#34d399' }}>{ed.degree}</strong>
            <div style={{ color: '#cbd5e1' }}>{ed.institution} ({ed.period})</div>
          </div>
        ))}
        <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
          UPSC Prep: {experiences[1].period}
        </div>
      </div>
    );
  };

  return (
    <div
      onMouseMove={onMouseMove}
      onMouseUp={stopDrag}
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at 20% 20%, rgba(34,211,238,0.12), transparent 40%), #090d16',
        color: '#f1f5f9',
        paddingBottom: '5.5rem',
      }}
    >
      {/* Top OS Menu Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 1.1rem', borderBottom: '1px solid var(--border-subtle)', background: 'rgba(7,9,13,0.9)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#22d3ee' }}>
          <Monitor size={14} /> SandeepOS v18 // DRAG WINDOWS ON DESKTOP
        </span>
        <button type="button" onClick={onOpenResume} className="btn btn-secondary" style={{ padding: '0.32rem 0.7rem', fontSize: '0.76rem' }}>
          <FileText size={13} /> Resume.pdf
        </button>
      </div>

      {/* Desktop Multi-Window Canvas */}
      <div className="os-desktop-stage">
        {windows.map((w) => {
          const Icon = w.icon;
          return (
            <section
              key={w.id}
              onMouseDown={() => bringToFront(w.id)}
              className="os-window"
              style={{ left: `${w.x}px`, top: `${w.y}px`, zIndex: w.z, width: w.id === 'yolo' ? '440px' : '390px' }}
            >
              <div className="os-titlebar" onMouseDown={(e) => startDrag(w.id, e)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Icon size={13} color="#22d3ee" /> {w.title}
                </span>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#fbbf24' }} />
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#34d399' }} />
                  <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#f43f5e' }} />
                </div>
              </div>
              <div style={{ padding: '0.9rem', maxHeight: '350px', overflowY: 'auto' }}>
                {renderContent(w.id)}
              </div>
            </section>
          );
        })}
      </div>

      {/* Mobile Tabbed OS Fallback (<900px) */}
      <div className="os-mobile-stage container">
        <div className="filter-bar" style={{ marginTop: '1rem' }}>
          {windows.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => setMobileApp(w.id)}
              className={`filter-btn ${mobileApp === w.id ? 'active' : ''}`}
            >
              {w.title.split('.')[0]}
            </button>
          ))}
        </div>
        <div className="lab-card" style={{ padding: '1.15rem' }}>
          {renderContent(mobileApp)}
        </div>
      </div>
    </div>
  );
}
