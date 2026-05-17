'use client';

export default function InsightsPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">AI Insights & Forecasting</h1>
        <p className="text-slate-400 mt-1">Market intelligence and predictive sales analytics</p>
      </header>

      {/* Predictive Sales Engine */}
      <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <h2 className="text-xl font-bold text-white mb-6 flex items-center">
          <svg className="w-6 h-6 mr-2 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>
          Predictive Sales Forecast
        </h2>
        
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 bg-slate-800/50 rounded-xl p-6 border border-slate-700 flex flex-col justify-center items-center h-48">
            <span className="text-slate-400 font-medium">[ AI Demand Curve Chart Placeholder ]</span>
            <p className="text-xs text-slate-500 mt-2">Predicted +15% MoM growth based on historical trends</p>
          </div>
          <div className="space-y-4">
            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <p className="text-xs text-slate-400 font-semibold mb-1 uppercase tracking-widest">Expected Revenue (Next 30 Days)</p>
              <p className="text-2xl font-bold text-emerald-400">₹45.2L</p>
            </div>
            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
              <p className="text-xs text-slate-400 font-semibold mb-1 uppercase tracking-widest">Highest Growth Category</p>
              <p className="text-xl font-bold text-purple-400">Beverages (+22%)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Market Intelligence */}
      <section className="grid grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
            Competitor Intelligence
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
              <p className="text-sm font-semibold text-white">Competitor Brand X Stocking</p>
              <p className="text-xs text-slate-400 mt-1">Image Intelligence detected a <span className="text-red-400 font-bold">14% increase</span> in Brand X visibility on shelves in the North Region.</p>
              <button className="mt-3 text-xs bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded transition-colors">Launch Counter-Scheme</button>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
              <p className="text-sm font-semibold text-white">Pricing Anomaly</p>
              <p className="text-xs text-slate-400 mt-1">Distributor reporting competitor price drop of 5% in 'Snacks' category.</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Geographic Heatmap
          </h2>
          <div className="w-full h-48 bg-slate-800 rounded-xl border border-slate-700 flex flex-col items-center justify-center relative overflow-hidden">
             {/* Fake map dots */}
             <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-emerald-500/50 rounded-full blur-md"></div>
             <div className="absolute top-1/2 left-2/3 w-12 h-12 bg-red-500/50 rounded-full blur-md"></div>
             <div className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-emerald-500/50 rounded-full blur-md"></div>
             <span className="text-slate-500 font-medium relative z-10">[ Demand Heatmap Placeholder ]</span>
          </div>
          <div className="flex justify-between items-center mt-4">
            <span className="text-xs text-slate-400"><span className="inline-block w-2 h-2 bg-emerald-500 rounded-full mr-1"></span>High Demand</span>
            <span className="text-xs text-slate-400"><span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-1"></span>Low Stock Risk</span>
          </div>
        </div>
      </section>

    </div>
  );
}
