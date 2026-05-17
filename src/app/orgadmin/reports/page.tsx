'use client';

import { useState } from 'react';

const REPORT_TYPES = [
  { id: 'orders', label: 'Order Report', icon: '📦', desc: 'All orders by date, agent, retailer' },
  { id: 'attendance', label: 'Attendance Report', icon: '📸', desc: 'Check-in times, selfie logs, GPS' },
  { id: 'collections', label: 'Collection Report', icon: '💰', desc: 'Payment collections by mode' },
  { id: 'visits', label: 'Visit Report', icon: '📍', desc: 'Store visits, duration, photos' },
  { id: 'expenses', label: 'Expense Report', icon: '🧾', desc: 'Filed expenses and approval status' },
  { id: 'performance', label: 'Performance Report', icon: '📊', desc: 'Agent-wise KPIs and rankings' },
];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState('orders');
  const [dateRange, setDateRange] = useState('today');

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Reports Center</h1>
        <p className="text-slate-400 mt-1">Generate and download comprehensive reports</p>
      </header>

      {/* Report Type Selector */}
      <div className="grid grid-cols-3 gap-4">
        {REPORT_TYPES.map(r => (
          <button
            key={r.id}
            onClick={() => setSelectedReport(r.id)}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedReport === r.id
                ? 'bg-blue-500/10 border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                : 'bg-slate-900 border-slate-800 hover:bg-slate-800/50'
            }`}
          >
            <span className="text-2xl">{r.icon}</span>
            <p className="font-semibold text-white mt-2">{r.label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{r.desc}</p>
          </button>
        ))}
      </div>

      {/* Filters & Generate */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-end justify-between">
          <div className="space-y-4 flex-1 mr-6">
            <div>
              <label className="text-sm font-semibold text-slate-300 mb-1.5 block">Date Range</label>
              <div className="flex space-x-2">
                {['today', 'week', 'month', 'custom'].map(d => (
                  <button
                    key={d}
                    onClick={() => setDateRange(d)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${
                      dateRange === d
                        ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {d.charAt(0).toUpperCase() + d.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => alert(`Generating ${selectedReport} report for ${dateRange}...`)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-6 rounded-xl transition-all flex items-center space-x-2 shadow-[0_4px_14px_0_rgba(59,130,246,0.39)]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              <span>Generate</span>
            </button>
            <button className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold py-2.5 px-6 rounded-xl transition-all flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </section>

      {/* Preview Table */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <h3 className="font-semibold text-white">Report Preview — {REPORT_TYPES.find(r => r.id === selectedReport)?.label}</h3>
          <span className="text-xs text-slate-500">Showing 5 of 145 records</span>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800/50 text-xs text-slate-500 uppercase">
            <tr>
              <th className="p-3 font-semibold">Date</th>
              <th className="p-3 font-semibold">Agent</th>
              <th className="p-3 font-semibold">Store</th>
              <th className="p-3 font-semibold text-right">Value</th>
              <th className="p-3 font-semibold text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {[
              { date: '16 May 2026', agent: 'John Sales', store: 'Kirana King', value: '₹12,400', status: 'Delivered' },
              { date: '16 May 2026', agent: 'Amit Verma', store: 'Super Mart', value: '₹8,600', status: 'Pending' },
              { date: '15 May 2026', agent: 'Rahul Sharma', store: 'Daily Needs', value: '₹5,200', status: 'Delivered' },
              { date: '15 May 2026', agent: 'John Sales', store: 'Fresh Bazar', value: '₹15,800', status: 'Approved' },
              { date: '14 May 2026', agent: 'Sanjay Dutt', store: 'City Store', value: '₹3,100', status: 'Delivered' },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-slate-800/30"><td className="p-3 text-slate-400">{row.date}</td><td className="p-3 text-white font-medium">{row.agent}</td><td className="p-3 text-slate-300">{row.store}</td><td className="p-3 text-right font-bold text-emerald-400">{row.value}</td><td className="p-3 text-center"><span className={`text-[10px] font-bold px-2 py-1 rounded ${row.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-400' : row.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' : 'bg-blue-500/10 text-blue-400'}`}>{row.status}</span></td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
