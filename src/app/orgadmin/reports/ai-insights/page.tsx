'use client';

import { useState } from 'react';
import Link from 'next/link';

const INSIGHTS = [
  {
    type: 'Success',
    title: 'High Performance Alert',
    desc: 'Salesperson "Amit Kumar" has achieved 115% of his weekly target 2 days early. Consider rewarding with "Fast Mover" badge.',
    impact: '+₹45,200',
    color: 'emerald'
  },
  {
    type: 'Warning',
    title: 'Retailer Churn Risk',
    desc: '4 Retailers in "South Zone" have not placed an order in 10 days. Usual cycle is 6 days. Automated reminder sent.',
    impact: '-₹18,500',
    color: 'amber'
  },
  {
    type: 'Prediction',
    title: 'Demand Spike Forecast',
    desc: 'AI predicts a 25% surge in "Premium Tea 500g" next week based on local festive trends and past 3 years data.',
    impact: '₹1.2L potential',
    color: 'purple'
  }
];

export default function AIReportsPage() {
  const [analyzing, setAnalyzing] = useState(false);

  const runAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Insights & Forecasting</h1>
          <p className="text-slate-400 mt-1">Predictive analytics and smart workforce recommendations</p>
        </div>
        <button 
          onClick={runAnalysis}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-lg flex items-center space-x-2"
        >
          {analyzing ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          )}
          <span>{analyzing ? 'Analyzing Data...' : 'Run New Analysis'}</span>
        </button>
      </header>

      {/* Hero Prediction Section */}
      <section className="bg-slate-900 border border-blue-500/20 rounded-3xl p-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -mr-20 -mt-20 group-hover:bg-blue-500/20 transition-all duration-700"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-md">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-400/10 px-3 py-1 rounded-full">Next Month Forecast</span>
            <h2 className="text-4xl font-bold text-white">₹12.5L <span className="text-lg text-emerald-400 font-medium">↑ 18.2%</span></h2>
            <p className="text-slate-400">Our AI model predicts a strong month ahead driven by "Beverage" category expansion in suburban zones.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 text-center">
              <p className="text-slate-500 text-xs font-bold uppercase mb-1">Confidence</p>
              <p className="text-2xl font-bold text-white">92%</p>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 text-center">
              <p className="text-slate-500 text-xs font-bold uppercase mb-1">Data Points</p>
              <p className="text-2xl font-bold text-white">45k+</p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {INSIGHTS.map((insight, i) => (
          <div key={i} className={`bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-${insight.color}-500/30 transition-all cursor-default`}>
             <div className="flex justify-between items-start mb-4">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-${insight.color}-500/10 text-${insight.color}-400 border border-${insight.color}-500/20`}>
                  {insight.type}
                </span>
                <span className="text-white font-bold">{insight.impact}</span>
             </div>
             <h3 className="font-bold text-white mb-2">{insight.title}</h3>
             <p className="text-xs text-slate-400 leading-relaxed mb-4">{insight.desc}</p>
             <button className={`text-xs font-bold text-${insight.color}-400 hover:underline flex items-center`}>
                Take Recommended Action
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
             </button>
          </div>
        ))}
      </div>

      {/* Heatmap Placeholder */}
      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <h3 className="font-bold text-white mb-6 flex items-center">
          <svg className="w-5 h-5 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          Geo-Spatial Sales Heatmap (AI Derived)
        </h3>
        <div className="aspect-video bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center relative group overflow-hidden">
           <div className="absolute inset-0 bg-blue-500/5 opacity-50 group-hover:opacity-100 transition-opacity"></div>
           <div className="text-center relative z-10">
              <p className="text-slate-500 font-medium mb-2 italic">Map visualization will load here in production...</p>
              <div className="flex justify-center space-x-2">
                 <div className="w-3 h-3 bg-red-500/50 rounded-full animate-ping"></div>
                 <div className="w-3 h-3 bg-emerald-500/50 rounded-full animate-ping delay-75"></div>
                 <div className="w-3 h-3 bg-blue-500/50 rounded-full animate-ping delay-150"></div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
