'use client';

import { ReactNode } from 'react';
import { logoutAction } from '@/lib/auth';

export default function RetailerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans max-w-md mx-auto shadow-2xl relative">
      {/* Top Header */}
      <header className="bg-white p-4 sticky top-0 z-10 border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">R</div>
          <h1 className="text-lg font-bold text-slate-800">Retailer App</h1>
        </div>
        <button onClick={() => logoutAction()} className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-slate-600 font-medium transition-colors">
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 pb-24">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="bg-white/80 backdrop-blur-md border-t border-slate-100 p-4 fixed bottom-0 w-full max-w-md flex justify-around items-center">
        <div className="flex flex-col items-center text-orange-500">
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          <span className="text-[10px] font-semibold">Home</span>
        </div>
        <div className="flex flex-col items-center text-slate-400">
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 118 0v4M5 9h14l1 12H4L5 9z" /></svg>
          <span className="text-[10px] font-medium">Shop</span>
        </div>
        <div className="flex flex-col items-center text-slate-400">
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
          <span className="text-[10px] font-medium">Orders</span>
        </div>
      </nav>
    </div>
  );
}
