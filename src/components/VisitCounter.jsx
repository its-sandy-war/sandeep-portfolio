import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

const NAMESPACE = 'its-sandy-war-sandeep-portfolio';
const KEY = 'visits';
const SESSION_FLAG = 'sandeep_portfolio_visited';

export default function VisitCounter() {
  const [visits, setVisits] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const alreadyCounted = sessionStorage.getItem(SESSION_FLAG) === '1';
    const endpoint = alreadyCounted
      ? `https://abacus.jasoncameron.dev/get/${NAMESPACE}/${KEY}`
      : `https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${KEY}`;

    fetch(endpoint)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || typeof data.value !== 'number') return;
        setVisits(data.value);
        if (!alreadyCounted) {
          sessionStorage.setItem(SESSION_FLAG, '1');
        }
      })
      .catch(() => {
        // Fail silently if offline or blocked by an ad-blocker
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <span
      className="tech-pill"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        borderColor: 'rgba(56, 189, 248, 0.28)',
        color: '#38bdf8',
      }}
      title="Live portfolio visit counter"
    >
      <Eye size={13} />
      <span>
        VISITS: {visits !== null ? String(visits).padStart(4, '0') : '----'}
      </span>
    </span>
  );
}
