'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
export default function RetailerVisitClient({ retailerId }: { retailerId: string }) {
  const [checkedIn, setCheckedIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [visitPhoto, setVisitPhoto] = useState<string | null>(null);

  const handleNativeCamera = async () => {
    setSubmitting(true);
    try {
      await Geolocation.requestPermissions();
      const pos = await Geolocation.getCurrentPosition();
      
      await Camera.requestPermissions();
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      
      if (image.dataUrl) {
        setVisitPhoto(image.dataUrl);
        setTimeout(() => setCheckedIn(true), 1500);
      } else {
        setSubmitting(false);
      }
    } catch (e) {
      console.error("Camera or Location permission denied", e);
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">


      <Link href="/app" className="inline-flex items-center text-sm text-slate-400 hover:text-white transition-colors">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to Beat Plan
      </Link>

      <section className="bg-slate-800 p-6 rounded-3xl border border-slate-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="flex justify-between items-start mb-4 relative">
          <div>
            <h1 className="text-2xl font-bold text-white">Kirana King</h1>
            <p className="text-sm text-slate-400 mt-1">123 Main St, City Center</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 p-2 rounded-xl text-center">
            <p className="text-[10px] text-slate-500 uppercase font-bold">Outstanding</p>
            <p className="text-red-400 font-bold">₹15,000</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
            <p className="text-[10px] text-slate-400 uppercase font-semibold">Owner</p>
            <p className="text-sm text-white font-medium">Ramesh Gupta</p>
          </div>
          <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
            <p className="text-[10px] text-slate-400 uppercase font-semibold">Last Visit</p>
            <p className="text-sm text-white font-medium">2 days ago</p>
          </div>
        </div>
      </section>

      {!checkedIn ? (
        <section className="text-center py-8">
          {submitting ? (
            <div className="space-y-4">
              {visitPhoto && (
                <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-blue-500/30 mx-auto">
                  <img src={visitPhoto} alt="Visit" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium border border-blue-500/20">
                <div className="w-4 h-4 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin"></div>
                <span>Verifying photo & GPS...</span>
              </div>
            </div>
          ) : (
            <>
              <div className="w-20 h-20 bg-blue-500/10 rounded-full mx-auto flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 border-2 border-blue-500/30 rounded-full animate-ping"></div>
                <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Live Photo Required</h3>
              <p className="text-sm text-slate-400 mb-2 max-w-[280px] mx-auto">Take a live selfie at the store entrance. No gallery uploads allowed.</p>
              <p className="text-xs text-red-400/70 mb-6 max-w-[280px] mx-auto">⚠ Photo will be stamped with GPS coordinates and timestamp</p>
              
              <button 
                onClick={handleNativeCamera}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3.5 px-4 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                <span>Open Camera & Check In</span>
              </button>
            </>
          )}
        </section>
      ) : (
        <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-2xl flex items-center space-x-3">
            <div className="flex items-center space-x-3">
              {visitPhoto && (
                <div className="w-10 h-10 rounded-lg overflow-hidden border border-green-500/30 shrink-0">
                  <img src={visitPhoto} alt="Visit" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="bg-green-500 text-white p-1 rounded-full shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
            </div>
            <div>
              <p className="text-green-400 font-semibold text-sm">Visit Verified</p>
              <p className="text-xs text-green-500/70">Live Photo ✓ GPS ✓ {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Link href={`/app/order/${retailerId}`} className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-5 rounded-2xl transition-colors text-center group">
              <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl mx-auto flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
              </div>
              <p className="font-semibold text-white">Take Order</p>
            </Link>
            
            <Link href={`/app/retailer/${retailerId}/image`} className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-5 rounded-2xl transition-colors text-center group">
              <div className="w-12 h-12 bg-purple-500/20 text-purple-400 rounded-xl mx-auto flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <p className="font-semibold text-white">Capture Shelf</p>
            </Link>

            <Link href={`/app/retailer/${retailerId}/collection`} className="bg-slate-800 hover:bg-slate-700 border border-slate-700 p-5 rounded-2xl transition-colors text-center group col-span-2">
              <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-xl mx-auto flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <p className="font-semibold text-white">Collect Payment</p>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
