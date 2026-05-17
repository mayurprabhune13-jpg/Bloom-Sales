'use client';

export default function SmartAlertsPage() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Smart Alerts & AI Insights</h1>
        <p className="text-slate-400 mt-1">Automated anomaly detection and performance alerts</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        
        {/* Fake GPS Alert */}
        <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-5 flex items-start space-x-4 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
          <div className="bg-red-500/10 text-red-500 p-3 rounded-xl shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-white">Fake GPS Detected</h3>
              <span className="text-xs text-slate-500">10 mins ago</span>
            </div>
            <p className="text-slate-400 text-sm mt-1">
              Salesperson <span className="text-white font-medium">Ravi Kumar</span> checked into "Super Mart" but the device GPS coordinates indicate they were 4.2km away. Mock location software detected.
            </p>
            <div className="mt-3 flex space-x-3">
              <button className="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">Flag Employee</button>
              <button className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg font-semibold transition-colors">Dismiss</button>
            </div>
          </div>
        </div>

        {/* Low Productivity */}
        <div className="bg-slate-900 border border-orange-500/30 rounded-2xl p-5 flex items-start space-x-4 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
          <div className="bg-orange-500/10 text-orange-500 p-3 rounded-xl shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-white">Low Conversion Rate Alert</h3>
              <span className="text-xs text-slate-500">1 hour ago</span>
            </div>
            <p className="text-slate-400 text-sm mt-1">
              Route B is showing a <span className="text-orange-400 font-bold">12%</span> order conversion rate today, significantly lower than the 45% historical average for this territory.
            </p>
            <div className="mt-3 flex space-x-3">
              <button className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg font-semibold transition-colors">Analyze Route</button>
            </div>
          </div>
        </div>

        {/* AI Sales Prediction */}
        <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-5 flex items-start space-x-4 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
          <div className="bg-blue-500/10 text-blue-400 p-3 rounded-xl shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-white">AI Suggestion: High Demand Expected</h3>
              <span className="text-xs text-slate-500">2 hours ago</span>
            </div>
            <p className="text-slate-400 text-sm mt-1">
              Predictive models indicate a spike in demand for "Premium Tea 500g" in the South Region due to upcoming local festivals. Recommend increasing stock push by 20%.
            </p>
            <div className="mt-3 flex space-x-3">
              <button className="text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors">Push to Field App</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
