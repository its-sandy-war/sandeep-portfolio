import { useState } from 'react';
import { BarChart3 } from 'lucide-react';

const SERIES = [
  { label: 'Q1', gdp: 6.1, mlScore: 74, note: 'Baseline feature extraction' },
  { label: 'Q2', gdp: 6.8, mlScore: 79, note: 'Time-series lag features added' },
  { label: 'Q3', gdp: 7.4, mlScore: 83, note: 'Cross-validation & regularization' },
  { label: 'Q4', gdp: 7.9, mlScore: 86, note: 'Final statistical + ML ensemble' },
];

export default function EconChartCanvas() {
  const [selected, setSelected] = useState(3);
  const current = SERIES[selected];

  return (
    <div className="vision-panel" style={{ borderColor: 'rgba(16, 185, 129, 0.35)' }}>
      <div className="vision-panel-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#34d399' }}>
          <BarChart3 size={14} /> ECON_ML_ANALYTICS // PANDAS + STATS
        </span>
        <span>TAP BAR TO INSPECT</span>
      </div>

      <div style={{ padding: '1.25rem 1rem', background: '#050c0a' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '0.75rem',
            alignItems: 'end',
            height: '170px',
            paddingTop: '1rem',
          }}
        >
          {SERIES.map((item, idx) => {
            const isSel = selected === idx;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setSelected(idx)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.4rem',
                  height: '100%',
                  justifyContent: 'flex-end',
                  padding: 0,
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: isSel ? '#fbbf24' : '#94a3b8' }}>
                  {item.mlScore}%
                </span>
                <div
                  style={{
                    width: '100%',
                    maxWidth: '48px',
                    height: `${item.mlScore * 1.3}px`,
                    borderRadius: '8px 8px 3px 3px',
                    background: isSel
                      ? 'linear-gradient(180deg, #34d399, #059669)'
                      : 'rgba(52, 211, 153, 0.28)',
                    border: isSel ? '1px solid #fbbf24' : '1px solid rgba(52, 211, 153, 0.45)',
                    transition: 'all 0.2s ease',
                  }}
                />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#f1f5f9' }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="vision-panel-footer" style={{ flexWrap: 'wrap' }}>
        <span style={{ color: '#34d399' }}>
          {current.label}: Index {current.gdp} · Fit {current.mlScore}%
        </span>
        <span>{current.note}</span>
      </div>
    </div>
  );
}
