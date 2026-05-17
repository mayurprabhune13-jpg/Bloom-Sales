'use client';

import { useState } from 'react';

export default function IntegrationsPage() {
  const [syncing, setSyncing] = useState<string | null>(null);

  const handleSync = (name: string) => {
    setSyncing(name);
    setTimeout(() => {
      alert(`${name} synchronization successful!`);
      setSyncing(null);
    }, 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">CRM & ERP Integrations</h1>
        <p className="text-slate-400 mt-1">Connect your existing enterprise ecosystem with Bloom Sales</p>
      </header>

      <div className="grid grid-cols-2 gap-6">
        {/* Salesforce */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-start space-x-6 relative overflow-hidden group hover:border-blue-500/50 transition-all">
          <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shrink-0">
            <svg className="w-10 h-10 text-blue-500" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c-1.2 0-2.3.5-3.1 1.4-.4-.3-.9-.4-1.4-.4-1.6 0-3 1.3-3 3 0 .2 0 .4.1.6C7.9 16.3 7 17.5 7 19c0 1.7 1.3 3 3 3h7c2.2 0 4-1.8 4-4s-1.8-4-4-4c-.2 0-.3 0-.5.1-.2-1.2-1.3-2.1-2.5-2.1zM6 14.5c0-.8.7-1.5 1.5-1.5.3 0 .6.1.8.3.4-.6 1.1-1 1.9-1.2C9.5 10.9 8.2 10 6.5 10 4 10 2 12 2 14.5 2 16.7 3.5 18.6 5.5 19v-1.6C4.4 17 3.5 15.9 3.5 14.5c0-1.7 1.3-3 3-3V14.5z"/></svg>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Salesforce CRM</h3>
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded font-semibold border border-green-500/30">Connected</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 mt-2">Sync accounts, contacts, and opportunities dynamically.</p>
            <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
              <span className="text-xs text-slate-500">Last sync: 2 hours ago</span>
              <button 
                onClick={() => handleSync('Salesforce')}
                className="text-sm font-semibold text-blue-400 hover:text-blue-300 flex items-center"
              >
                {syncing === 'Salesforce' ? 'Syncing...' : 'Force Sync'}
              </button>
            </div>
          </div>
        </div>

        {/* SAP ERP */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-start space-x-6 relative overflow-hidden group hover:border-blue-500/50 transition-all">
          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shrink-0">
            <span className="font-bold text-blue-600 text-xl">SAP</span>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">SAP ERP</h3>
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded font-semibold border border-green-500/30">Connected</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 mt-2">Push confirmed orders directly to SAP for invoicing.</p>
            <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
              <span className="text-xs text-slate-500">Last sync: 5 mins ago</span>
              <button 
                onClick={() => handleSync('SAP')}
                className="text-sm font-semibold text-blue-400 hover:text-blue-300 flex items-center"
              >
                {syncing === 'SAP' ? 'Syncing...' : 'Force Sync'}
              </button>
            </div>
          </div>
        </div>

        {/* Zoho */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-start space-x-6 relative overflow-hidden group opacity-60 hover:opacity-100 transition-all">
          <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center shrink-0">
            <span className="font-bold text-white">ZOHO</span>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-white">Zoho CRM</h3>
                <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded font-semibold">Disconnected</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 mt-2">Alternative CRM connector for mid-market clients.</p>
            <div className="mt-4 pt-4 border-t border-slate-800">
              <button className="text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-colors">
                Connect Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
