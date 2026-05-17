'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';

// Mocked Data since DB seed was skipped for manual flow
const MOCK_RETAILERS = [
  { id: 'RET-001', name: 'Kirana King', distance: '1.2 km', address: '123 Main St', visited: false },
  { id: 'RET-002', name: 'Super Mart', distance: '3.5 km', address: '456 MG Road', visited: true },
  { id: 'RET-003', name: 'Daily Needs', distance: '4.1 km', address: '789 Link Road', visited: false },
];

export default function SalespersonDashboard() {
  const [attendance, setAttendance] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selfieUrl, setSelfieUrl] = useState<string | null>(null);

  const handleNativeCamera = async () => {
    setSubmitting(true);
    try {
      // 1. Request OS Location Permission & Get Coordinates
      await Geolocation.requestPermissions();
      const pos = await Geolocation.getCurrentPosition();
      
      // 2. Request OS Camera Permission & Launch Native Camera App
      await Camera.requestPermissions();
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera // Force live camera (no gallery)
      });
      
      if (image.dataUrl) {
        setSelfieUrl(image.dataUrl);
        // Simulate sending to server with location data
        setTimeout(() => setAttendance(true), 1000);
      } else {
        setSubmitting(false);
      }
    } catch (e) {
      console.error("Camera or Location permission denied", e);
      setSubmitting(false);
    }
  };

  return (
    <>


      {/* Morning Flow - Attendance */}
      <section className="bg-slate-800 p-5 rounded-2xl border border-slate-700 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <h2 className="text-sm text-slate-400 font-medium mb-1 relative">Good Morning, John</h2>
        <div className="flex items-end justify-between relative">
          <div className="flex-1">
            <p className="text-2xl font-bold text-white mb-4">Start your day</p>
            {submitting ? (
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-lg text-sm font-medium border border-blue-500/20">
                <div className="w-4 h-4 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin"></div>
                <span>Verifying selfie...</span>
              </div>
            ) : attendance ? (
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 bg-green-500/10 text-green-400 px-3 py-1.5 rounded-lg text-sm font-medium border border-green-500/20">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Checked In</span>
                </div>
                {selfieUrl && (
                  <div className="w-10 h-10 rounded-lg overflow-hidden border border-green-500/30">
                    <img src={selfieUrl} alt="Attendance" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={handleNativeCamera}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>Check In (GPS + Photo)</span>
              </button>
            )}
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Today&apos;s Target</p>
            <p className="text-xl font-bold text-white mt-1">₹50k</p>
          </div>
        </div>
      </section>

      {/* KPI Stats */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1">Visits Done</p>
          <div className="flex items-baseline space-x-1">
            <span className="text-2xl font-bold text-white">1</span>
            <span className="text-sm text-slate-400">/ 15</span>
          </div>
        </div>
        <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1">Orders Value</p>
          <span className="text-2xl font-bold text-emerald-400">₹12k</span>
        </div>
      </section>

      {/* Gamification Leaderboard */}
      <section className="bg-slate-900 border border-slate-800 p-4 rounded-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center font-bold">#4</div>
             <div>
                <p className="text-xs font-bold text-white">Your Rank</p>
                <p className="text-[10px] text-slate-400">Regional Leaderboard</p>
             </div>
          </div>
          <div className="flex -space-x-2">
             {[1,2,3].map(i => (
               <div key={i} className="w-7 h-7 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center text-[8px] font-bold text-white">
                  {['JD', 'MS', 'AK'][i-1]}
               </div>
             ))}
             <div className="w-7 h-7 rounded-full border-2 border-slate-900 bg-blue-500 flex items-center justify-center text-[8px] font-bold text-white">+12</div>
          </div>
        </div>
      </section>


      {/* Schedule Link */}
      <Link href="/app/schedule" className="block bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 rounded-2xl p-4 hover:from-indigo-500/20 hover:to-purple-500/20 transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-500/20 text-indigo-400 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">Weekly Schedule</h3>
              <p className="text-xs text-slate-400">View your daily beat calendar</p>
            </div>
          </div>
          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </div>
      </Link>

      {/* Beat Plan (Retailer List) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Today&apos;s Beat Route</h2>
          <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded-md font-medium border border-slate-700">Route A</span>
        </div>
        
        <div className="space-y-3">
          {MOCK_RETAILERS.map(retailer => (
            <Link href={`/app/retailer/${retailer.id}`} key={retailer.id}>
              <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-colors flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${retailer.visited ? 'bg-green-500/20 text-green-400' : 'bg-slate-700 text-slate-300 group-hover:bg-blue-500/20 group-hover:text-blue-400'} transition-colors`}>
                    {retailer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{retailer.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{retailer.address}</p>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end">
                  <span className="text-xs font-medium text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-700">{retailer.distance}</span>
                  {retailer.visited && <span className="text-[10px] text-green-400 mt-1 font-semibold">Completed</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
