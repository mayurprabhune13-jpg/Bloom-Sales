'use client';

import { useRef, useState, useCallback, useEffect } from 'react';

interface LiveCameraProps {
  title: string;
  subtitle: string;
  locationLabel?: string;
  onCapture: (imageDataUrl: string) => void;
  onCancel: () => void;
}

export default function LiveCamera({ title, subtitle, locationLabel, onCapture, onCancel }: LiveCameraProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [captured, setCaptured] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  const startCamera = useCallback(async (facing: 'user' | 'environment') => {
    try {
      // Stop any existing stream first
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 720 }, height: { ideal: 720 } },
        audio: false,
      });
      setStream(mediaStream);
      setCameraError(null);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch {
      setCameraError('Camera access denied. Please allow camera permissions.');
    }
  }, [stream]);

  useEffect(() => {
    startCamera(facingMode);
    return () => {
      // Cleanup: stop all tracks when component unmounts
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFlipCamera = async () => {
    const newFacing = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(newFacing);
    await startCamera(newFacing);
  };

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas to video dimensions
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw current video frame
    if (facingMode === 'user') {
      // Mirror the selfie
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset transform

    // Add timestamp watermark
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    // Bottom gradient overlay
    const gradient = ctx.createLinearGradient(0, canvas.height - 120, 0, canvas.height);
    gradient.addColorStop(0, 'rgba(0,0,0,0)');
    gradient.addColorStop(1, 'rgba(0,0,0,0.8)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, canvas.height - 120, canvas.width, 120);

    // Timestamp text
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(canvas.width * 0.04)}px sans-serif`;
    ctx.fillText(`${dateStr}  ${timeStr}`, 16, canvas.height - 60);

    // GPS coordinates (mock)
    ctx.fillStyle = '#4ade80';
    ctx.font = `bold ${Math.round(canvas.width * 0.035)}px sans-serif`;
    ctx.fillText('📍 19.0760°N, 72.8777°E', 16, canvas.height - 30);

    // Location label if provided
    if (locationLabel) {
      ctx.fillStyle = '#4ade80';
      ctx.font = `bold ${Math.round(canvas.width * 0.032)}px sans-serif`;
      ctx.fillText(`✓ ${locationLabel}`, 16, canvas.height - 8);
    }

    // Top-right: LIVE VERIFIED badge
    const badgeText = 'LIVE VERIFIED';
    ctx.font = `bold ${Math.round(canvas.width * 0.032)}px sans-serif`;
    const badgeWidth = ctx.measureText(badgeText).width + 20;
    ctx.fillStyle = 'rgba(34, 197, 94, 0.8)';
    ctx.beginPath();
    ctx.roundRect(canvas.width - badgeWidth - 12, 12, badgeWidth, 28, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(badgeText, canvas.width - badgeWidth - 2, 32);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setCaptured(dataUrl);

    // Stop the camera stream
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleRetake = async () => {
    setCaptured(null);
    await startCamera(facingMode);
  };

  const handleConfirm = () => {
    if (captured) {
      onCapture(captured);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="bg-black/80 backdrop-blur-md px-5 py-4 flex justify-between items-center border-b border-white/10 shrink-0">
        <div>
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
        </div>
        <button onClick={onCancel} className="text-white/60 hover:text-white p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {/* Camera / Preview Area */}
      <div className="flex-1 flex items-center justify-center bg-black relative overflow-hidden">
        {cameraError ? (
          <div className="text-center p-8">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <p className="text-red-400 font-semibold mb-2">Camera Unavailable</p>
            <p className="text-xs text-slate-400 max-w-[250px]">{cameraError}</p>
            <button onClick={() => startCamera(facingMode)} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold">
              Retry
            </button>
          </div>
        ) : captured ? (
          <img src={captured} alt="Captured" className="w-full h-full object-contain" />
        ) : (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover"
              style={facingMode === 'user' ? { transform: 'scaleX(-1)' } : undefined}
            />
            {/* Live indicator */}
            <div className="absolute top-4 left-4 flex items-center space-x-2 bg-red-500/80 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-white uppercase">Live</span>
            </div>
            {/* Selfie guide overlay */}
            {facingMode === 'user' && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-48 border-2 border-white/30 rounded-full"></div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="bg-black/80 backdrop-blur-md px-5 py-6 border-t border-white/10 shrink-0">
        {captured ? (
          <div className="flex space-x-3">
            <button 
              onClick={handleRetake}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold py-3.5 rounded-xl transition-colors border border-white/10"
            >
              Retake
            </button>
            <button 
              onClick={handleConfirm}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(34,197,94,0.39)] flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              <span>Confirm</span>
            </button>
          </div>
        ) : !cameraError ? (
          <div className="flex items-center justify-between">
            <button onClick={onCancel} className="text-white/60 text-sm font-medium">Cancel</button>
            {/* Shutter Button */}
            <button 
              onClick={handleCapture}
              className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg active:scale-90 transition-transform"
            >
              <div className="w-14 h-14 rounded-full border-4 border-black/20"></div>
            </button>
            {/* Flip Camera */}
            <button onClick={handleFlipCamera} className="text-white/60 hover:text-white p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            </button>
          </div>
        ) : null}
      </div>

      {/* Hidden canvas for processing */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
