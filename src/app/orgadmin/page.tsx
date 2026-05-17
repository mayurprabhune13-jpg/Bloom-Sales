'use client';

export default function OrgAdminDashboard() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Organization Dashboard</h1>
        <p className="text-slate-400 mt-1">Reliance Retail — Overview of all operations</p>
      </header>

      {/* KPI Cards */}
      <section className="grid grid-cols-4 gap-6">
        {[
          { label: 'Active Salespeople', value: '24', accent: 'text-blue-400', bg: 'hover:border-blue-500/30' },
          { label: 'Active Retailers', value: '320', accent: 'text-emerald-400', bg: 'hover:border-emerald-500/30' },
          { label: 'Orders Today', value: '145', accent: 'text-purple-400', bg: 'hover:border-purple-500/30' },
          { label: 'Revenue (MTD)', value: '₹12.4L', accent: 'text-amber-400', bg: 'hover:border-amber-500/30' },
        ].map(kpi => (
          <div key={kpi.label} className={`bg-slate-900 border border-slate-800 p-6 rounded-2xl transition-all ${kpi.bg}`}>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-2">{kpi.label}</p>
            <h2 className={`text-3xl font-bold ${kpi.accent}`}>{kpi.value}</h2>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Orders */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-semibold text-white">Recent Orders</h3>
            <span className="text-xs text-slate-500">Last 24 hours</span>
          </div>
          <div className="divide-y divide-slate-800">
            {[
              { id: 'ORD-4521', store: 'Kirana King', agent: 'John Sales', value: '₹12,400', time: '2h ago' },
              { id: 'ORD-4520', store: 'Super Mart', agent: 'Amit Verma', value: '₹8,600', time: '3h ago' },
              { id: 'ORD-4519', store: 'Daily Needs', agent: 'Rahul Sharma', value: '₹5,200', time: '4h ago' },
              { id: 'ORD-4518', store: 'Fresh Bazar', agent: 'John Sales', value: '₹15,800', time: '5h ago' },
            ].map(order => (
              <div key={order.id} className="p-4 flex justify-between items-center hover:bg-slate-800/30 transition-colors">
                <div>
                  <p className="font-medium text-white text-sm">{order.store}</p>
                  <p className="text-[10px] text-slate-400">{order.id} • {order.agent}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-400 text-sm">{order.value}</p>
                  <p className="text-[10px] text-slate-500">{order.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Attendance Summary */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl">
          <div className="p-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-semibold text-white">Today&apos;s Attendance</h3>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">88% Present</span>
          </div>
          <div className="divide-y divide-slate-800">
            {[
              { name: 'John Sales', time: '09:02 AM', status: 'Present', photo: true },
              { name: 'Amit Verma', time: '09:15 AM', status: 'Present', photo: true },
              { name: 'Rahul Sharma', time: '09:45 AM', status: 'Late', photo: true },
              { name: 'Vikram Singh', time: '-', status: 'Absent', photo: false },
            ].map(att => (
              <div key={att.name} className="p-4 flex justify-between items-center hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${att.photo ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                    {att.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">{att.name}</p>
                    <p className="text-[10px] text-slate-400">{att.time}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded ${
                  att.status === 'Present' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  att.status === 'Late' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                  'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>{att.status}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Collection & Expense Summary */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-3">Collections Today</p>
          <h2 className="text-2xl font-bold text-emerald-400 mb-1">₹1.8L</h2>
          <p className="text-xs text-slate-500">Cash: ₹85k • UPI: ₹62k • Cheque: ₹33k</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-3">Pending Expenses</p>
          <h2 className="text-2xl font-bold text-amber-400 mb-1">₹24,500</h2>
          <p className="text-xs text-slate-500">12 claims awaiting approval</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-3">Store Visits</p>
          <h2 className="text-2xl font-bold text-purple-400 mb-1">67 / 120</h2>
          <p className="text-xs text-slate-500">56% completion rate today</p>
        </div>
      </div>
    </div>
  );
}
