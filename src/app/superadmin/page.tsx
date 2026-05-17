'use client';

import { useState } from 'react';

const INITIAL_ORGS = [
  { id: 1, name: 'Reliance Retail', slug: 'reliance', color: '#0066ff', users: 48, retailers: 320, ordersToday: 145, revenue: '₹12.4L', active: true },
  { id: 2, name: 'ITC Limited', slug: 'itc', color: '#d4a843', users: 32, retailers: 210, ordersToday: 89, revenue: '₹8.7L', active: true },
  { id: 3, name: 'Hindustan Unilever', slug: 'hindustan', color: '#1e3a8a', users: 65, retailers: 480, ordersToday: 234, revenue: '₹22.1L', active: true },
  { id: 4, name: 'Dabur India', slug: 'dabur', color: '#16a34a', users: 18, retailers: 95, ordersToday: 42, revenue: '₹3.2L', active: false },
];

export default function SuperAdminDashboard() {
  const [orgs, setOrgs] = useState(INITIAL_ORGS);
  const [showCreate, setShowCreate] = useState(false);
  const [newOrg, setNewOrg] = useState({ name: '', slug: '', color: '#3b82f6' });

  const handleCreateOrg = () => {
    if (!newOrg.name || !newOrg.slug) return;
    setOrgs(prev => [...prev, {
      id: prev.length + 1,
      ...newOrg,
      users: 0, retailers: 0, ordersToday: 0, revenue: '₹0', active: true,
    }]);
    setNewOrg({ name: '', slug: '', color: '#3b82f6' });
    setShowCreate(false);
  };

  const toggleOrgStatus = (id: number) => {
    setOrgs(prev => prev.map(o => o.id === id ? { ...o, active: !o.active } : o));
  };

  const totalUsers = orgs.reduce((s, o) => s + o.users, 0);
  const totalRetailers = orgs.reduce((s, o) => s + o.retailers, 0);
  const totalOrders = orgs.reduce((s, o) => s + o.ordersToday, 0);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Organizations</h1>
          <p className="text-zinc-400 mt-1">Manage all client organizations on the Bloom Sales platform</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-5 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          <span>New Organization</span>
        </button>
      </header>

      {/* Platform KPIs */}
      <section className="grid grid-cols-4 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-bold mb-2">Total Orgs</p>
          <h2 className="text-3xl font-bold text-white">{orgs.length}</h2>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-bold mb-2">Total Users</p>
          <h2 className="text-3xl font-bold text-white">{totalUsers}</h2>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-bold mb-2">Total Retailers</p>
          <h2 className="text-3xl font-bold text-white">{totalRetailers}</h2>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl">
          <p className="text-xs text-zinc-400 uppercase tracking-widest font-bold mb-2">Orders Today</p>
          <h2 className="text-3xl font-bold text-emerald-400">{totalOrders}</h2>
        </div>
      </section>

      {/* Organizations Table */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-zinc-800/50 text-xs text-zinc-500 uppercase tracking-wider">
            <tr>
              <th className="p-4 font-semibold">Organization</th>
              <th className="p-4 font-semibold">Brand Color</th>
              <th className="p-4 font-semibold text-center">Users</th>
              <th className="p-4 font-semibold text-center">Retailers</th>
              <th className="p-4 font-semibold text-center">Orders Today</th>
              <th className="p-4 font-semibold text-right">Revenue</th>
              <th className="p-4 font-semibold text-center">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {orgs.map(org => (
              <tr key={org.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: org.color }}>
                      {org.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{org.name}</p>
                      <p className="text-[10px] text-zinc-500">/{org.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 rounded-full border-2 border-zinc-700" style={{ backgroundColor: org.color }}></div>
                    <span className="text-xs text-zinc-400 font-mono">{org.color}</span>
                  </div>
                </td>
                <td className="p-4 text-center font-medium text-white">{org.users}</td>
                <td className="p-4 text-center font-medium text-white">{org.retailers}</td>
                <td className="p-4 text-center font-bold text-blue-400">{org.ordersToday}</td>
                <td className="p-4 text-right font-bold text-emerald-400">{org.revenue}</td>
                <td className="p-4 text-center">
                  <button onClick={() => toggleOrgStatus(org.id)} className={`text-[10px] font-bold px-3 py-1 rounded-full border ${org.active ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'}`}>
                    {org.active ? 'Active' : 'Suspended'}
                  </button>
                </td>
                <td className="p-4 text-right">
                  <button className="text-xs bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-1.5 rounded-lg font-medium transition-colors border border-zinc-700">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Create Organization Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-zinc-900 w-full max-w-lg rounded-3xl border border-zinc-700 shadow-2xl">
            <div className="p-6 border-b border-zinc-800">
              <h2 className="text-xl font-bold text-white">Create New Organization</h2>
              <p className="text-sm text-zinc-400 mt-1">Set up a new client on the Bloom Sales platform</p>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="text-sm font-semibold text-zinc-300 mb-1.5 block">Organization Name</label>
                <input
                  value={newOrg.name}
                  onChange={e => setNewOrg(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Parle Products"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-zinc-300 mb-1.5 block">URL Slug</label>
                <div className="flex items-center bg-zinc-800 border border-zinc-700 rounded-xl overflow-hidden">
                  <span className="px-3 text-sm text-zinc-500 border-r border-zinc-700 bg-zinc-800/50">bloomsales.app/</span>
                  <input
                    value={newOrg.slug}
                    onChange={e => setNewOrg(p => ({ ...p, slug: e.target.value.toLowerCase().replace(/\s/g, '-') }))}
                    placeholder="parle-products"
                    className="flex-1 bg-transparent px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-zinc-300 mb-1.5 block">Brand Color</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={newOrg.color}
                    onChange={e => setNewOrg(p => ({ ...p, color: e.target.value }))}
                    className="w-12 h-12 rounded-xl border border-zinc-700 cursor-pointer bg-transparent"
                  />
                  <span className="text-sm text-zinc-400 font-mono">{newOrg.color}</span>
                  <div className="flex-1 h-8 rounded-lg" style={{ backgroundColor: newOrg.color, opacity: 0.3 }}></div>
                </div>
              </div>
              <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-4">
                <p className="text-xs text-zinc-400">Preview: The app header will show</p>
                <div className="mt-2 bg-zinc-900 rounded-lg p-3 flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-md" style={{ backgroundColor: newOrg.color || '#3b82f6' }}></div>
                  <span className="font-bold text-white text-sm">{newOrg.name || 'Organization Name'}</span>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-zinc-800 flex justify-end space-x-3">
              <button onClick={() => setShowCreate(false)} className="px-5 py-2 text-zinc-400 hover:text-white font-medium transition-colors">Cancel</button>
              <button onClick={handleCreateOrg} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(59,130,246,0.39)]">
                Create Organization
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
