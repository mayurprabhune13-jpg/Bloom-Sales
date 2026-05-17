'use client';

import { useState } from 'react';

export default function TeamPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const team = [
    { id: 1, name: 'John Sales', role: 'Manager', region: 'North Zone', email: 'manager@reliance.com', status: 'Active', visits: 12 },
    { id: 2, name: 'Amit Verma', role: 'Salesperson', region: 'South Zone', email: 'sales@reliance.com', status: 'Active', visits: 8 },
    { id: 3, name: 'Rahul Sharma', role: 'Salesperson', region: 'East Zone', email: 'rahul@reliance.com', status: 'Active', visits: 15 },
    { id: 4, name: 'Sanjay Dutt', role: 'Salesperson', region: 'West Zone', email: 'sanjay@reliance.com', status: 'Active', visits: 10 },
    { id: 5, name: 'Vikram Singh', role: 'Salesperson', region: 'North Zone', email: 'vikram@reliance.com', status: 'Inactive', visits: 0 },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Team & Credentials</h1>
          <p className="text-slate-400 mt-1">Manage logins and field permissions for your organization</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl transition-all flex items-center space-x-2 shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
          <span>Create New Account</span>
        </button>
      </header>

      {/* Team Table */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 text-xs text-slate-500 uppercase tracking-widest">
            <tr>
              <th className="p-5 font-semibold">User</th>
              <th className="p-5 font-semibold">Credentials</th>
              <th className="p-5 font-semibold">Role / Region</th>
              <th className="p-5 font-semibold text-center">Security</th>
              <th className="p-5 font-semibold text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {team.map(m => (
              <tr key={m.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="p-5">
                   <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center font-bold text-slate-400 border border-slate-700">{m.name.charAt(0)}</div>
                      <span className="font-bold text-white">{m.name}</span>
                   </div>
                </td>
                <td className="p-5">
                   <p className="text-sm text-slate-300 font-medium">{m.email}</p>
                   <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase tracking-tighter">Pass: ••••••••</p>
                </td>
                <td className="p-5">
                   <div className="flex flex-col">
                      <span className={`text-[10px] w-fit font-bold px-2 py-0.5 rounded mb-1 ${m.role === 'Manager' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'}`}>{m.role}</span>
                      <span className="text-xs text-slate-400">{m.region}</span>
                   </div>
                </td>
                <td className="p-5 text-center">
                   <button className="text-[10px] font-bold text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-wider">Reset Password</button>
                </td>
                <td className="p-5 text-center">
                   <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${m.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'}`}>{m.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Add Modal Mockup */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl relative">
              <button onClick={() => setShowAddModal(false)} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <h2 className="text-2xl font-bold text-white mb-6">Add Team Member</h2>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }}>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                    <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="Amit Kumar" required />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email (Login)</label>
                    <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="amit@reliance.com" required />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Temporary Password</label>
                    <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500" placeholder="Enter password" required />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Role</label>
                       <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none">
                          <option>Salesperson</option>
                          <option>Manager</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Region</label>
                       <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none">
                          <option>North</option>
                          <option>South</option>
                          <option>East</option>
                          <option>West</option>
                       </select>
                    </div>
                 </div>
                 <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg mt-4">
                    Create User & Email Credentials
                 </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}
