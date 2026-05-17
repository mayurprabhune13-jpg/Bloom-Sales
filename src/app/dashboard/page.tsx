'use client';

export default function ManagerDashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Live Operations</h1>
          <p className="text-slate-400 mt-1">Real-time tracking of your field team</p>
        </div>
        <div className="flex space-x-3">
          <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm font-medium text-slate-300">
            Today: 16 May 2026
          </div>
          <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-bold transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            Export Report
          </button>
        </div>
      </header>

      {/* KPI Cards */}
      <section className="grid grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl -mr-4 -mt-4 group-hover:bg-blue-500/10 transition-colors"></div>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">Total Sales Today</p>
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-white">₹1.2L</h2>
            <span className="text-sm font-semibold text-green-400 bg-green-500/10 px-2 py-1 rounded">↑ 14%</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-indigo-500/30 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl -mr-4 -mt-4 group-hover:bg-indigo-500/10 transition-colors"></div>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">Active Field Team</p>
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-white">42<span className="text-lg text-slate-500">/45</span></h2>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/30 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl -mr-4 -mt-4 group-hover:bg-emerald-500/10 transition-colors"></div>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">Retailer Coverage</p>
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-white">214</h2>
            <span className="text-sm font-semibold text-emerald-400">Stores Visited</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-orange-500/30 transition-all">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl -mr-4 -mt-4 group-hover:bg-orange-500/10 transition-colors"></div>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">Productivity</p>
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-white">84%</h2>
            <span className="text-sm font-semibold text-orange-400">Avg Conv. Rate</span>
          </div>
        </div>
      </section>

      {/* Main Grid: Map and Team Status */}
      <div className="grid grid-cols-3 gap-6">
        
        {/* Map Placeholder */}
        <section className="col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
            <h3 className="font-semibold text-white">Live Retailer Coverage Map</h3>
            <div className="flex space-x-2">
              <span className="flex items-center text-xs text-slate-400"><div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div> Active Employee</span>
              <span className="flex items-center text-xs text-slate-400"><div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div> Visited Store</span>
            </div>
          </div>
          <div className="flex-1 bg-slate-800/30 relative flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            {/* Mock Map UI Elements */}
            <div className="relative w-full h-full border border-slate-700/50 rounded-xl bg-slate-900 overflow-hidden flex items-center justify-center">
              <p className="text-slate-500">Interactive Map Visualization (Google Maps / Mapbox)</p>
              
              {/* Mock markers */}
              <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-pulse"></div>
              <div className="absolute top-1/2 left-1/3 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></div>
              <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Live Employee Feed */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col">
          <div className="p-4 border-b border-slate-800 bg-slate-900/50">
            <h3 className="font-semibold text-white">Live Field Activity</h3>
          </div>
          <div className="p-4 space-y-4 overflow-y-auto max-h-[500px]">
            {[
              { name: 'John Sales', action: 'Order Collected', target: 'Kirana King', value: '₹12,400', time: '2 mins ago', type: 'order' },
              { name: 'Amit Verma', action: 'Checked In', target: 'Super Mart', time: '14 mins ago', type: 'checkin' },
              { name: 'Rahul Sharma', action: 'Payment Collected', target: 'Daily Needs', value: '₹5,000', time: '22 mins ago', type: 'payment' },
              { name: 'John Sales', action: 'Started Route', target: 'Route A', time: '1 hr ago', type: 'system' },
            ].map((log, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-3 bg-slate-800/50 rounded-xl border border-slate-700/30">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  log.type === 'order' ? 'bg-blue-500/20 text-blue-400' :
                  log.type === 'checkin' ? 'bg-emerald-500/20 text-emerald-400' :
                  log.type === 'payment' ? 'bg-purple-500/20 text-purple-400' :
                  'bg-slate-500/20 text-slate-400'
                }`}>
                  {log.type === 'order' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>}
                  {log.type === 'checkin' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>}
                  {log.type === 'payment' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                  {log.type === 'system' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{log.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{log.action} <span className="font-medium text-slate-300">{log.target}</span></p>
                  {log.value && <p className="text-xs font-bold text-emerald-400 mt-1">{log.value}</p>}
                </div>
                <span className="text-[10px] text-slate-500 font-medium whitespace-nowrap">{log.time}</span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
