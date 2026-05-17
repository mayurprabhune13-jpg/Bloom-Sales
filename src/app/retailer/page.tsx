'use client';

import { useState } from 'react';

const SCHEMES = [
  { id: 1, title: 'Summer Bonanza', desc: 'Buy 10 Premium Tea, Get 2 Free', validity: '2 days left' },
  { id: 2, title: 'Bulk Discount', desc: 'Flat 15% off on orders above ₹10k', validity: 'Ends today' }
];

export default function RetailerDashboard() {
  const [loading, setLoading] = useState(false);

  const placeDirectOrder = () => {
    setLoading(true);
    setTimeout(() => {
      alert('Order Placed Successfully! Your distributor will be notified.');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      
      {/* Banner / Current Status */}
      <section className="bg-gradient-to-br from-orange-500 to-rose-500 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
        <h2 className="text-sm font-medium opacity-90">Outstanding Balance</h2>
        <p className="text-3xl font-bold mt-1">₹15,000</p>
        <div className="mt-4 pt-4 border-t border-white/20 flex justify-between items-center">
          <span className="text-xs font-medium opacity-90">Last payment: ₹5k on 10 May</span>
          <button className="text-xs bg-white text-orange-600 px-3 py-1.5 rounded-lg font-bold shadow-sm hover:bg-orange-50 transition-colors">Pay Now</button>
        </div>
      </section>

      {/* Loyalty / Rewards */}
      <section className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
        <div className="flex items-center space-x-4 relative z-10">
          <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-500 font-bold">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Loyalty Points</p>
            <p className="text-xl font-bold text-white">2,450 <span className="text-[10px] text-amber-400">Pts</span></p>
          </div>
        </div>
        <button className="bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold px-3 py-2 rounded-lg transition-colors shadow-lg">Redeem</button>
      </section>


      {/* Active Schemes */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-slate-800 text-lg">Active Schemes</h3>
          <span className="text-xs text-orange-500 font-semibold cursor-pointer">View All</span>
        </div>
        <div className="flex overflow-x-auto space-x-4 pb-2 snap-x">
          {SCHEMES.map(scheme => (
            <div key={scheme.id} className="min-w-[240px] snap-center bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
              <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">{scheme.validity}</span>
              <h4 className="font-bold text-slate-800 mt-2">{scheme.title}</h4>
              <p className="text-xs text-slate-500 mt-1">{scheme.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Order Quick Action */}
      <section>
        <h3 className="font-bold text-slate-800 text-lg mb-3">Quick Actions</h3>
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Place Direct Order</h4>
              <p className="text-xs text-slate-500 mt-0.5">Skip the wait, order directly from distributor.</p>
            </div>
          </div>
          <button 
            onClick={placeDirectOrder}
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-700 text-white font-semibold py-3 rounded-xl transition-all shadow-md flex items-center justify-center"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Start Order'
            )}
          </button>
        </div>
      </section>

      {/* Recent Deliveries */}
      <section>
        <h3 className="font-bold text-slate-800 text-lg mb-3">Recent Deliveries</h3>
        <div className="space-y-3">
          <div className="bg-white border border-slate-200 p-4 rounded-2xl flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">Order #ORD-9981</p>
                <p className="text-xs text-slate-500">Delivered Yesterday</p>
              </div>
            </div>
            <span className="font-bold text-emerald-500 text-sm">₹8,400</span>
          </div>
        </div>
      </section>

    </div>
  );
}
