'use client';

import { ReactNode } from 'react';
import { logoutAction } from '@/lib/auth';

export default function DistributorLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col">
        <div className="p-6 border-b border-zinc-800">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">Distributor ERP</h1>
          <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-semibold">Distributor A</p>
        </div>

        <nav className="flex-1 py-6 space-y-2 px-4">
          <div className="flex items-center space-x-3 text-white bg-teal-500/10 border border-teal-500/20 px-4 py-3 rounded-xl transition-colors cursor-pointer">
            <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            <span className="font-medium">Dashboard</span>
          </div>
          <div className="flex items-center space-x-3 text-zinc-400 hover:text-white hover:bg-zinc-800/50 px-4 py-3 rounded-xl transition-colors cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
            <span className="font-medium">Invoicing</span>
          </div>
          <div className="flex items-center space-x-3 text-zinc-400 hover:text-white hover:bg-zinc-800/50 px-4 py-3 rounded-xl transition-colors cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
            <span className="font-medium">Inventory</span>
          </div>
          <div className="flex items-center space-x-3 text-zinc-400 hover:text-white hover:bg-zinc-800/50 px-4 py-3 rounded-xl transition-colors cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
            <span className="font-medium">Dispatch</span>
          </div>
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button onClick={() => logoutAction()} className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold py-2 px-4 rounded-xl transition-colors border border-zinc-700">
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-zinc-950 p-8">
        {children}
      </main>
    </div>
  );
}
