import { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Eye, Sliders } from 'lucide-react';
import VisionCanvas from './VisionCanvas';

export default function LiveCVStage() {
  const [mode, setMode] = useState('sim'); // 'sim' | 'webcam' | 'sobel-test'
  const [threshold, setThreshold] = useState(48);
  const [camError, setCamError] = useState('');
  const videoRef = useRef(null);
  const offscreenRef = useRef(null);
  const outCanvasRef = useRef(null);
  const streamRef = useRef(null);
  const thresholdRef = useRef(threshold);
  thresholdRef.current = threshold;

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  const startCamera = async () => {
    setCamError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamError('Camera API unavailable in this browser. Showing Sobel Test Pattern instead.');
      setMode('sobel-test');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 360 } },
        audio: false,
      });
      streamRef.current = stream;
      setMode('webcam');
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 30);
    } catch {
      setCamError('Camera permission denied or unavailable. Running Sobel kernel on synthetic motion.');
      setMode('sobel-test');
    }
  };

  useEffect(() => {
    if (mode === 'sim') {
      stopCamera();
      return;
    }

    const outCanvas = outCanvasRef.current;
    if (!outCanvas) return;
    const outCtx = outCanvas.getContext('2d', { willReadFrequently: true });
    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement('canvas');
    }
    const offCanvas = offscreenRef.current;
    const offCtx = offCanvas.getContext('2d', { willReadFrequently: true });

    let animId;
    let tick = 0;
    const W = 240;
    const H = 180;
    offCanvas.width = W;
    offCanvas.height = H;
    outCanvas.width = W;
    outCanvas.height = H;

    const runSobelFrame = () => {
      if (mode === 'webcam' && videoRef.current && videoRef.current.readyState >= 2) {
        offCtx.drawImage(videoRef.current, 0, 0, W, H);
      } else {
        // Synthetic moving geometric scene for Sobel kernel when camera is off/unavailable
        offCtx.fillStyle = '#0a0f18';
        offCtx.fillRect(0, 0, W, H);
        const cx = W / 2 + Math.sin(tick * 0.04) * 48;
        const cy = H / 2 + Math.cos(tick * 0.03) * 26;
        offCtx.fillStyle = '#e2e8f0';
        offCtx.beginPath();
        offCtx.arc(cx, cy, 34, 0, Math.PI * 2);
        offCtx.fill();
        offCtx.fillStyle = '#94a3b8';
        offCtx.fillRect(cx - 58, cy - 18, 28, 36);
        offCtx.strokeStyle = '#f8fafc';
        offCtx.lineWidth = 4;
        offCtx.strokeRect(24, 24, W - 48, H - 48);
      }

      const src = offCtx.getImageData(0, 0, W, H);
      const dst = outCtx.createImageData(W, H);
      const s = src.data;
      const d = dst.data;

      // Grayscale luminance buffer
      const gray = new Float32Array(W * H);
      for (let i = 0; i < W * H; i++) {
        const idx = i * 4;
        gray[i] = 0.299 * s[idx] + 0.587 * s[idx + 1] + 0.114 * s[idx + 2];
      }

      const thresh = thresholdRef.current;
      // 3x3 Sobel convolution kernel
      for (let y = 1; y < H - 1; y++) {
        for (let x = 1; x < W - 1; x++) {
          const i = y * W + x;
          const gx =
            -gray[i - W - 1] + gray[i - W + 1] +
            -2 * gray[i - 1] + 2 * gray[i + 1] +
            -gray[i + W - 1] + gray[i + W + 1];
          const gy =
            -gray[i - W - 1] - 2 * gray[i - W] - gray[i - W + 1] +
            gray[i + W - 1] + 2 * gray[i + W] + gray[i + W + 1];

          const mag = Math.sqrt(gx * gx + gy * gy);
          const outIdx = i * 4;
          if (mag > thresh) {
            const intensity = Math.min(255, mag * 1.4);
            d[outIdx] = 34;
            d[outIdx + 1] = Math.min(255, 180 + intensity * 0.3);
            d[outIdx + 2] = 238;
            d[outIdx + 3] = 255;
          } else {
            d[outIdx] = 5;
            d[outIdx + 1] = 8;
            d[outIdx + 2] = 14;
            d[outIdx + 3] = 255;
          }
        }
      }

      outCtx.putImageData(dst, 0, 0);
      tick += 1;
      animId = requestAnimationFrame(runSobelFrame);
    };

    animId = requestAnimationFrame(runSobelFrame);
    return () => cancelAnimationFrame(animId);
  }, [mode]);

  useEffect(() => () => stopCamera(), []);

  return (
    <div style={{ display: 'grid', gap: '0.65rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          <button
            type="button"
            onClick={() => { stopCamera(); setMode('sim'); setCamError(''); }}
            className={`filter-btn ${mode === 'sim' ? 'active' : ''}`}
            style={{ padding: '0.32rem 0.65rem', fontSize: '0.73rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Eye size={13} /> YOLO Sim
          </button>
          <button
            type="button"
            onClick={() => (mode === 'webcam' ? (stopCamera(), setMode('sim')) : startCamera())}
            className={`filter-btn ${mode === 'webcam' ? 'active' : ''}`}
            style={{ padding: '0.32rem 0.65rem', fontSize: '0.73rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
          >
            {mode === 'webcam' ? <CameraOff size={13} /> : <Camera size={13} />}
            {mode === 'webcam' ? 'Stop Camera' : 'Live Camera Sobel CV'}
          </button>
          <button
            type="button"
            onClick={() => { stopCamera(); setMode('sobel-test'); setCamError(''); }}
            className={`filter-btn ${mode === 'sobel-test' ? 'active' : ''}`}
            style={{ padding: '0.32rem 0.65rem', fontSize: '0.73rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Sliders size={13} /> Sobel Kernel Test
          </button>
        </div>
      </div>

      {mode === 'sim' ? (
        <VisionCanvas />
      ) : (
        <div className="vision-panel">
          <div className="vision-panel-header">
            <span style={{ color: '#22d3ee' }}>
              {mode === 'webcam' ? 'LIVE_WEBCAM // 3x3 SOBEL EDGE' : 'SYNTHETIC_FEED // 3x3 SOBEL EDGE'}
            </span>
            <span>CLIENT-SIDE ONLY</span>
          </div>
          <div style={{ position: 'relative', height: '270px', background: '#05080e' }}>
            <video ref={videoRef} playsInline muted style={{ display: 'none' }} />
            <canvas ref={outCanvasRef} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }} />
          </div>
          <div className="vision-panel-footer" style={{ flexWrap: 'wrap' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.72rem' }}>
              <span>Edge Threshold: {threshold}</span>
              <input
                type="range"
                min="15"
                max="120"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                style={{ width: '90px', accentColor: '#22d3ee' }}
              />
            </label>
            <span style={{ color: '#34d399', fontSize: '0.7rem' }}>Gx/Gy Gradient Magnitude</span>
          </div>
        </div>
      )}

      {camError && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#fbbf24' }}>
          {camError}
        </div>
      )}
    </div>
  );
}
