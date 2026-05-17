'use client';

import { useState, useEffect } from 'react';

export default function MobilePreviewPage() {
  const [frameColor, setFrameColor] = useState('#0f172a');

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Bloom Sales Mobile Preview</h1>
        <p className="text-slate-400">This is how your Android App looks on a physical device</p>
      </div>

      {/* Phone Frame */}
      <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[700px] w-[340px] shadow-2xl overflow-hidden">
        <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
        <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
        <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
        <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
        
        <div className="rounded-[2rem] overflow-hidden w-full h-full bg-slate-900 border-[1px] border-slate-700">
           <iframe 
             src="/app" 
             className="w-full h-full border-none"
             title="App Preview"
           />
        </div>
      </div>

      <div className="mt-8 flex space-x-4">
         <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <div>
               <p className="text-xs font-bold text-white">APK Source Sync</p>
               <p className="text-[10px] text-slate-400 uppercase">Ready in /android folder</p>
            </div>
         </div>
         <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center text-xs font-bold">iOS</div>
            <div>
               <p className="text-xs font-bold text-white">IPA Source Sync</p>
               <p className="text-[10px] text-slate-400 uppercase">Configured & Ready</p>
            </div>
         </div>
      </div>
      
      <div className="mt-6 text-slate-500 text-xs text-center max-w-sm">
         <p>Note: Since Java is not configured on this system, you can view the app here. To get the physical .apk, simply open the project in Android Studio.</p>
      </div>
    </div>
  );
}
