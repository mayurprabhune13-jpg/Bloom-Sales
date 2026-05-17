'use client';

export default function RetailersPage() {
  const retailers = [
    { id: 'RET-001', name: 'Kirana King', owner: 'Ramesh Gupta', area: 'Andheri West', category: 'Grocery', outstanding: 15000, lastVisit: '2 days ago' },
    { id: 'RET-002', name: 'Super Mart', owner: 'Suresh Kumar', area: 'Bandra East', category: 'Supermarket', outstanding: 8500, lastVisit: '1 day ago' },
    { id: 'RET-003', name: 'Daily Needs', owner: 'Prakash Jain', area: 'Juhu', category: 'Grocery', outstanding: 22000, lastVisit: '3 days ago' },
    { id: 'RET-004', name: 'Fresh Bazar', owner: 'Ankit Shah', area: 'Goregaon', category: 'Grocery', outstanding: 0, lastVisit: 'Today' },
    { id: 'RET-005', name: 'City Store', owner: 'Dr. Mehta', area: 'Powai', category: 'Pharmacy', outstanding: 5200, lastVisit: '5 days ago' },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Retailer Master</h1>
          <p className="text-slate-400 mt-1">All retail stores assigned to your organization</p>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-5 rounded-xl transition-all flex items-center space-x-2 shadow-[0_4px_14px_0_rgba(59,130,246,0.39)]">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          <span>Add Retailer</span>
        </button>
      </header>

      <section className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 text-xs text-slate-500 uppercase tracking-wider">
            <tr>
              <th className="p-4 font-semibold">Store</th>
              <th className="p-4 font-semibold">Owner</th>
              <th className="p-4 font-semibold">Area</th>
              <th className="p-4 font-semibold">Category</th>
              <th className="p-4 font-semibold text-right">Outstanding</th>
              <th className="p-4 font-semibold text-right">Last Visit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {retailers.map(r => (
              <tr key={r.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="p-4"><p className="font-semibold text-white">{r.name}</p><p className="text-[10px] text-slate-500">{r.id}</p></td>
                <td className="p-4 text-slate-300 text-sm">{r.owner}</td>
                <td className="p-4 text-slate-400 text-sm">{r.area}</td>
                <td className="p-4"><span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">{r.category}</span></td>
                <td className="p-4 text-right font-bold"><span className={r.outstanding > 0 ? 'text-red-400' : 'text-emerald-400'}>₹{r.outstanding.toLocaleString()}</span></td>
                <td className="p-4 text-right text-sm text-slate-400">{r.lastVisit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
