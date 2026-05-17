'use client';

import { ReactNode } from 'react';
import { logoutAction } from '@/lib/auth';
import Link from 'next/link';

export default function OrgAdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans">
      <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#0066ff] rounded-xl flex items-center justify-center text-white font-bold text-lg">R</div>
            <div>
              <h1 className="text-xl font-bold text-white">Reliance Retail</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Organization Admin</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-6 space-y-1 px-4">
          <Link href="/orgadmin" className="flex items-center space-x-3 text-white bg-blue-500/10 border border-blue-500/20 px-4 py-3 rounded-xl transition-colors">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link href="/orgadmin/products" className="flex items-center space-x-3 text-slate-400 hover:text-white hover:bg-slate-800/50 px-4 py-3 rounded-xl transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
            <span className="font-medium">Products</span>
          </Link>
          <Link href="/orgadmin/team" className="flex items-center space-x-3 text-slate-400 hover:text-white hover:bg-slate-800/50 px-4 py-3 rounded-xl transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <span className="font-medium">Team</span>
          </Link>
          <Link href="/orgadmin/retailers" className="flex items-center space-x-3 text-slate-400 hover:text-white hover:bg-slate-800/50 px-4 py-3 rounded-xl transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            <span className="font-medium">Retailers</span>
          </Link>
          <Link href="/orgadmin/reports" className="flex items-center space-x-3 text-slate-400 hover:text-white hover:bg-slate-800/50 px-4 py-3 rounded-xl transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            <span className="font-medium">Standard Reports</span>
          </Link>
          <Link href="/orgadmin/reports/ai-insights" className="flex items-center space-x-3 text-purple-400 bg-purple-500/10 border border-purple-500/20 px-4 py-3 rounded-xl transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            <span className="font-medium">AI Insights</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button onClick={() => logoutAction()} className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2 px-4 rounded-xl transition-colors border border-slate-700">
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-slate-950 p-8">
        {children}
      </main>
    </div>
  );
}
