'use client';

import { ReactNode, useEffect, useState } from 'react';
import { logoutAction } from '@/lib/auth';
import Link from 'next/link';

export default function AppLayout({ children }: { children: ReactNode }) {
  const [orgName, setOrgName] = useState('Bloom Sales');

  useEffect(() => {
    // Client-side session reading for Static Export compatibility
    let sessionData = null;
    const cookie = document.cookie.split('; ').find(row => row.startsWith('session='))?.split('=')[1];
    
    if (cookie) {
      try {
        sessionData = JSON.parse(decodeURIComponent(cookie));
      } catch (e) {}
    }

    if (!sessionData) {
      const local = localStorage.getItem('session');
      if (local) sessionData = JSON.parse(local);
    }

    if (sessionData && sessionData.orgName) {
      setOrgName(sessionData.orgName);
    }
  }, []);

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 font-sans max-w-md mx-auto shadow-2xl relative">
      {/* Top Header — shows the Organization's name (white-labeled) */}
      <header className="bg-slate-800 p-4 sticky top-0 z-10 border-b border-slate-700 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xs">{orgName.charAt(0)}</div>
          <h1 className="text-lg font-bold text-white">{orgName}</h1>
        </div>
        <div className="flex items-center space-x-3">
          {/* Offline Sync Indicator */}
          <div className="flex items-center space-x-1.5 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20" title="All data synced">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-emerald-500 uppercase">Online</span>
          </div>
          <button onClick={() => logoutAction()} className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg text-slate-300 font-medium transition-colors">
            Logout
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 pb-24 space-y-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-slate-800/80 backdrop-blur-md border-t border-slate-700 p-4 fixed bottom-0 w-full max-w-md flex justify-around items-center">
        <Link href="/app" className="flex flex-col items-center text-blue-400">
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span className="text-[10px] font-semibold">Home</span>
        </Link>
        <Link href="/app/gamification" className="flex flex-col items-center text-slate-400 hover:text-purple-400 transition-colors">
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
          <span className="text-[10px] font-medium">Rewards</span>
        </Link>
        <div className="flex flex-col items-center text-slate-400">
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span className="text-[10px] font-medium">Orders</span>
        </div>
        <Link href="/app/expense" className="flex flex-col items-center text-slate-400 hover:text-amber-400 transition-colors">
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2zM10 8.5a.5.5 0 11-1 0 .5.5 0 011 0zm5 5a.5.5 0 11-1 0 .5.5 0 011 0z" />
          </svg>
          <span className="text-[10px] font-medium">Expenses</span>
        </Link>
      </nav>
    </div>
  );
}
