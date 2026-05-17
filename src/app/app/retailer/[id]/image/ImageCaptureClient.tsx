'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export default function ImageCaptureClient({ retailerId }: { retailerId: string }) {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const handleNativeCamera = async () => {
    try {
      await Camera.requestPermissions();
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      if (photo.dataUrl) setImage(photo.dataUrl);
    } catch (e) {
      console.error("Camera permission denied", e);
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      alert('Shelf image uploaded successfully!');
      router.push(`/app/retailer/${retailerId}`);
    }, 1500);
  };

  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="flex items-center justify-between">
        <Link href={`/app/retailer/${retailerId}`} className="inline-flex items-center text-sm text-slate-400 hover:text-white transition-colors">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-white">Capture Shelf</h1>

      <div className="flex-1 flex flex-col items-center justify-center">
        {image ? (
          <div className="relative w-full aspect-[3/4] bg-slate-800 rounded-2xl overflow-hidden">
            <img src={image} alt="Shelf" className="w-full h-full object-cover" />
            <button onClick={() => setImage(null)} className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-red-500/80 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        ) : (
          <div 
            onClick={handleNativeCamera}
            className="w-full aspect-[3/4] bg-slate-800/50 border-2 border-dashed border-slate-700 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-800 transition-all group"
          >
            <div className="w-16 h-16 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <p className="font-semibold text-slate-300">Tap to open Camera</p>
          </div>
        )}
      </div>

      {image && (
        <button 
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-purple-500/50 text-white font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center shadow-[0_4px_14px_0_rgba(168,85,247,0.39)]"
        >
          {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Upload & Analyze'}
        </button>
      )}
    </div>
  );
}
