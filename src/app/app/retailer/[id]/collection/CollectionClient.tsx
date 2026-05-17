'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CollectionClient({ retailerId }: { retailerId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState('');
  const [mode, setMode] = useState('Cash');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      alert('Payment collected successfully!');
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
        <span className="text-sm font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">Outstanding: ₹15,000</span>
      </div>

      <h1 className="text-2xl font-bold text-white">Collect Payment</h1>

      <form onSubmit={handleSubmit} className="space-y-6 flex-1">
        <div className="bg-slate-800 p-5 rounded-3xl border border-slate-700">
          <label className="text-sm font-medium text-slate-400 block mb-2">Amount Collected (₹)</label>
          <input
            type="number"
            required
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 text-white text-3xl font-bold focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-center"
          />
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-400 block">Payment Mode</label>
          <div className="grid grid-cols-3 gap-3">
            {['Cash', 'UPI', 'Cheque'].map(m => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`py-3 rounded-xl border font-semibold transition-all ${
                  mode === m 
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <button 
            type="submit"
            disabled={loading || !amount}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white font-bold py-4 px-4 rounded-xl transition-all flex items-center justify-center shadow-[0_4px_14px_0_rgba(16,185,129,0.39)]"
          >
            {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Confirm Payment'}
          </button>
        </div>
      </form>
    </div>
  );
}
