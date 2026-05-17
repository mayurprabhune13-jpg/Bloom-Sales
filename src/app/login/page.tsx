'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAction } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [debug, setDebug] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setDebug('Authenticating...');

    try {
      const formData = new FormData(e.currentTarget);
      const res = await loginAction(formData);

      if (res?.error) {
        setError(res.error);
        setDebug(`Error: ${res.error}`);
        setLoading(false);
      } else if (res?.success && res.redirectPath) {
        setDebug(`Success! Navigating to ${res.redirectPath}`);
        // Use router for internal navigation (works better in Capacitor)
        router.push(res.redirectPath);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      setDebug(`Exception: ${err}`);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        
        <div className="text-center mb-8 relative">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Bloom Sales</h1>
          <p className="text-slate-500 text-sm mt-1">Sign in to your work account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative">
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs flex items-center">
              <svg className="w-4 h-4 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Work Email</label>
            <input
              type="email"
              name="email"
              placeholder="sales@reliance.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-slate-700 text-sm"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all placeholder:text-slate-700 text-sm"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <span>Continue</span>
            )}
          </button>
        </form>

        {/* Debug Log (Visible only in dev/testing) */}
        {debug && (
          <div className="mt-4 p-2 bg-black/30 rounded-lg text-[8px] font-mono text-slate-600 text-center">
            Log: {debug}
          </div>
        )}

        <div className="mt-8 border-t border-slate-800 pt-6">
           <div className="grid grid-cols-2 gap-2 text-[9px]">
              <div className="p-2 bg-slate-950/50 rounded-lg border border-slate-800/50">
                 <p className="text-blue-400 font-bold mb-0.5">Admin</p>
                 <p className="text-slate-500 truncate">admin@reliance.com</p>
              </div>
              <div className="p-2 bg-slate-950/50 rounded-lg border border-slate-800/50">
                 <p className="text-purple-400 font-bold mb-0.5">Sales</p>
                 <p className="text-slate-500 truncate">sales@reliance.com</p>
              </div>
           </div>
           <p className="text-center text-slate-600 text-[8px] mt-3 uppercase tracking-tighter">Default Password: <span className="text-slate-400">password</span></p>
        </div>
      </div>
    </div>
  );
}
