import { useEffect, useState } from 'react';
import CommandPalette from './components/CommandPalette';
import ResumeModal from './components/ResumeModal';
import MergedMasterPortfolio from './versions/MergedMasterPortfolio';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <MergedMasterPortfolio
        onOpenResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
      />
    </>
  );
}
