'use client';

export default function DistributorDashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">ERP Dashboard</h1>
          <p className="text-zinc-400 mt-1">Manage orders, inventory, and logistics</p>
        </div>
      </header>

      {/* KPI Cards */}
      <section className="grid grid-cols-4 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-teal-500/30 transition-all">
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-semibold mb-2">Pending Invoices</p>
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-white">18</h2>
            <span className="text-sm font-semibold text-teal-400">Needs Action</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-cyan-500/30 transition-all">
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-semibold mb-2">Stock Value</p>
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-white">₹8.5L</h2>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-500/30 transition-all">
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-semibold mb-2">Vehicles En Route</p>
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-white">4</h2>
            <span className="text-sm font-semibold text-purple-400">Track Live</span>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/30 transition-all">
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-semibold mb-2">Received Cash</p>
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-bold text-white">₹42k</h2>
            <span className="text-sm font-semibold text-emerald-400">Today</span>
          </div>
        </div>
      </section>

      {/* Main Grid: Orders & Dispatch */}
      <div className="grid grid-cols-2 gap-6">
        
        {/* Pending Orders */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col">
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
            <h3 className="font-semibold text-white">Sales Orders to Fulfill</h3>
            <span className="text-xs bg-teal-500/20 text-teal-400 px-2 py-1 rounded font-bold border border-teal-500/30">Auto-sync ON</span>
          </div>
          <div className="p-0">
            <table className="w-full text-left border-collapse">
              <thead className="bg-zinc-800/30 text-xs text-zinc-500">
                <tr>
                  <th className="p-3 font-semibold">Order ID</th>
                  <th className="p-3 font-semibold">Retailer</th>
                  <th className="p-3 font-semibold">Value</th>
                  <th className="p-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {[
                  { id: 'ORD-9982', ret: 'Kirana King', val: '₹12,400' },
                  { id: 'ORD-9983', ret: 'Daily Needs', val: '₹5,600' },
                  { id: 'ORD-9984', ret: 'Super Mart', val: '₹18,200' },
                ].map(o => (
                  <tr key={o.id} className="hover:bg-zinc-800/20">
                    <td className="p-3 font-medium text-white">{o.id}</td>
                    <td className="p-3 text-zinc-400">{o.ret}</td>
                    <td className="p-3 font-bold text-emerald-400">{o.val}</td>
                    <td className="p-3 text-right">
                      <button className="text-xs bg-teal-500 hover:bg-teal-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">Generate Invoice</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Dispatch */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col">
          <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
            <h3 className="font-semibold text-white">Logistics & Dispatch</h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-500/20 text-purple-400 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
                </div>
                <div>
                  <p className="font-semibold text-white">Vehicle MH01-1234</p>
                  <p className="text-xs text-zinc-400">Route A - Delivery in progress</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-400">On Track</span>
            </div>
            
            <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-slate-500/20 text-slate-400 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
                </div>
                <div>
                  <p className="font-semibold text-white">Vehicle MH01-5678</p>
                  <p className="text-xs text-zinc-400">Route B - Waiting at Warehouse</p>
                </div>
              </div>
              <button className="text-xs bg-zinc-700 hover:bg-zinc-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">Dispatch</button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
