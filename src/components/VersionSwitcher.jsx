import { useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, X } from 'lucide-react';
import { VERSIONS_META } from '../versions/versionsMeta';

const CATEGORIES = ['All', 'Superhero', 'Avant-Garde', 'Interactive Lab', 'UX / UI', 'Career & Data', 'Creative Theme'];

export default function VersionSwitcher({ currentVersion, onSelectVersion }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [filter, setFilter] = useState('All');

  const currentIdx = VERSIONS_META.findIndex((v) => v.id === currentVersion);
  const currentMeta = VERSIONS_META[currentIdx] || VERSIONS_META[0];

  const goPrev = () => {
    const prev = VERSIONS_META[(currentIdx - 1 + VERSIONS_META.length) % VERSIONS_META.length];
    onSelectVersion(prev.id);
  };

  const goNext = () => {
    const next = VERSIONS_META[(currentIdx + 1) % VERSIONS_META.length];
    onSelectVersion(next.id);
  };

  const filtered =
    filter === 'All'
      ? VERSIONS_META
      : VERSIONS_META.filter((v) => v.category === filter);

  return (
    <>
      <div className="version-dock no-print" role="region" aria-label="Portfolio Version Switcher">
        <button type="button" onClick={goPrev} className="dock-btn" aria-label="Previous version">
          <ChevronLeft size={16} />
        </button>

        <button
          type="button"
          onClick={() => setGalleryOpen(true)}
          className="dock-center"
          title="Browse all 16 portfolio versions"
        >
          <span className="dock-code">{currentMeta.code}</span>
          <span className="dock-name">{currentMeta.name}</span>
          <Grid size={14} color="#22d3ee" />
        </button>

        <button type="button" onClick={goNext} className="dock-btn" aria-label="Next version">
          <ChevronRight size={16} />
        </button>
      </div>

      {galleryOpen && (
        <div
          className="modal-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-label="All 16 Portfolio Versions"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGalleryOpen(false);
          }}
        >
          <div className="gallery-modal">
            <div className="gallery-head">
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>
                  PORTFOLIO DESIGN LAB // {VERSIONS_META.length} MOBILE-FRIENDLY VERSIONS
                </div>
                <h2 style={{ margin: '0.25rem 0 0', fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                  Choose a Version to Preview
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="btn btn-secondary"
                style={{ padding: '0.45rem 0.8rem' }}
              >
                <X size={16} /> Close
              </button>
            </div>

            <div className="filter-bar" style={{ marginBottom: '1rem' }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`filter-btn ${filter === c ? 'active' : ''}`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="gallery-grid">
              {filtered.map((v) => {
                const isActive = v.id === currentVersion;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      onSelectVersion(v.id);
                      setGalleryOpen(false);
                    }}
                    className={`gallery-card ${isActive ? 'active' : ''}`}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                      <span className="dock-code">{v.code}</span>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {v.palette.map((hex) => (
                          <span
                            key={hex}
                            style={{
                              width: '12px',
                              height: '12px',
                              borderRadius: '50%',
                              background: hex,
                              border: '1px solid rgba(255,255,255,0.25)',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.98rem', color: '#f8fafc', marginTop: '0.5rem' }}>
                      {v.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: '#34d399', marginTop: '0.15rem' }}>
                      {v.category}
                    </div>
                    <p style={{ margin: '0.45rem 0 0', fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.45 }}>
                      {v.idea}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
