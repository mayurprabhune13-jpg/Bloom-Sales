'use client';

import { useState } from 'react';

const DAYS = ['Mon 16', 'Tue 17', 'Wed 18', 'Thu 19', 'Fri 20', 'Sat 21'];

const SALESPEOPLE = [
  { id: 1, name: 'John Sales', region: 'North' },
  { id: 2, name: 'Amit Verma', region: 'South' },
  { id: 3, name: 'Rahul Sharma', region: 'East' },
];

const AREAS = ['Andheri West', 'Bandra East', 'Juhu', 'Goregaon', 'Powai', 'Andheri East', 'Malad', 'Borivali'];

const RETAILERS_PER_AREA: Record<string, string[]> = {
  'Andheri West': ['Kirana King', 'Super Mart', 'Daily Needs', 'Fresh Bazar', 'City Store'],
  'Bandra East': ['Sharma General', 'Om Traders', 'New Life Mart'],
  'Juhu': ['Beach Side Store', 'Juhu Mart', 'Seaside Kirana', 'Vile Parle Traders'],
  'Goregaon': ['Highway Mart', 'Goregaon General', 'Link Rd Pharmacy', 'SV Road Kirana', 'Malad Traders', 'Film City Store'],
  'Powai': ['Lake View Mart', 'IIT Market Store', 'Hiranandani Kirana'],
  'Andheri East': ['MIDC Traders', 'Sakinaka Mart', 'Marol General', 'Chakala Store'],
  'Malad': ['Malad Station Store', 'Evershine Mart', 'Orlem Kirana'],
  'Borivali': ['IC Colony Store', 'Borivali Mart', 'Mandpeshwar Traders', 'Sanjay Gandhi Nagar'],
};

type ScheduleEntry = { area: string; retailers: string[] };
type WeeklySchedule = Record<string, Record<string, ScheduleEntry>>;

export default function BeatPlanningPage() {
  const [selectedPerson, setSelectedPerson] = useState(1);
  const [selectedDay, setSelectedDay] = useState('Mon 16');
  const [selectedArea, setSelectedArea] = useState('');
  const [saving, setSaving] = useState(false);

  // Mock existing schedule
  const [schedule, setSchedule] = useState<WeeklySchedule>({
    '1': {
      'Mon 16': { area: 'Andheri West', retailers: ['Kirana King', 'Super Mart', 'Daily Needs', 'Fresh Bazar', 'City Store'] },
      'Wed 18': { area: 'Juhu', retailers: ['Beach Side Store', 'Juhu Mart', 'Seaside Kirana', 'Vile Parle Traders'] },
    },
    '2': {
      'Tue 17': { area: 'Bandra East', retailers: ['Sharma General', 'Om Traders', 'New Life Mart'] },
    },
    '3': {},
  });

  const currentEntry = schedule[selectedPerson]?.[selectedDay];
  const person = SALESPEOPLE.find(s => s.id === selectedPerson);

  const handleAssignArea = () => {
    if (!selectedArea) return;
    const retailers = RETAILERS_PER_AREA[selectedArea] || [];
    setSchedule(prev => ({
      ...prev,
      [selectedPerson]: {
        ...(prev[selectedPerson] || {}),
        [selectedDay]: { area: selectedArea, retailers },
      },
    }));
    setSelectedArea('');
  };

  const handleClearDay = () => {
    setSchedule(prev => {
      const personSchedule = { ...(prev[selectedPerson] || {}) };
      delete personSchedule[selectedDay];
      return { ...prev, [selectedPerson]: personSchedule };
    });
  };

  const handleSaveAll = () => {
    setSaving(true);
    setTimeout(() => {
      alert('Weekly Beat Plan published to all salespersons!');
      setSaving(false);
    }, 1500);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Beat Calendar</h1>
          <p className="text-slate-400 mt-1">Assign daily areas and retailers to each salesperson</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => alert('AI Engine optimizing routes based on traffic, retailer priority, and pending collections...')}
            className="bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 font-bold py-2 px-4 rounded-xl transition-all flex items-center shadow-[0_0_15px_rgba(168,85,247,0.15)]"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Auto-Optimize (AI)
          </button>
          <button
            onClick={handleSaveAll}
            disabled={saving}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/50 text-white font-bold py-2 px-6 rounded-xl transition-all shadow-[0_4px_14px_0_rgba(59,130,246,0.39)] flex items-center"
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
            ) : (
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            )}
            Publish Plan
          </button>
        </div>
      </header>

      {/* Salesperson Selector */}
      <div className="flex space-x-3">
        {SALESPEOPLE.map(sp => (
          <button
            key={sp.id}
            onClick={() => setSelectedPerson(sp.id)}
            className={`px-4 py-2 rounded-xl font-medium text-sm transition-all border ${
              selectedPerson === sp.id
                ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
            }`}
          >
            {sp.name} ({sp.region})
          </button>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        {/* Day Header Row */}
        <div className="grid grid-cols-6 border-b border-slate-800">
          {DAYS.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`p-4 text-center font-semibold text-sm transition-colors border-r border-slate-800 last:border-r-0 ${
                selectedDay === day
                  ? 'bg-blue-500/10 text-blue-400'
                  : 'text-slate-400 hover:bg-slate-800/50'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Calendar Cells - show area assigned per day */}
        <div className="grid grid-cols-6">
          {DAYS.map(day => {
            const entry = schedule[selectedPerson]?.[day];
            return (
              <div
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`p-3 min-h-[100px] border-r border-slate-800 last:border-r-0 cursor-pointer transition-colors ${
                  selectedDay === day ? 'bg-blue-500/5' : 'hover:bg-slate-800/30'
                }`}
              >
                {entry ? (
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-white truncate">{entry.area}</p>
                    <p className="text-[10px] text-slate-400">{entry.retailers.length} retailers</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {entry.retailers.slice(0, 2).map((r, i) => (
                        <span key={i} className="text-[9px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">{r}</span>
                      ))}
                      {entry.retailers.length > 2 && (
                        <span className="text-[9px] text-slate-500">+{entry.retailers.length - 2} more</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-600 italic">No assignment</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Day Detail / Assignment Panel */}
      <div className="grid grid-cols-2 gap-6">
        {/* Assignment Form */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-1">Assign Area for {selectedDay}</h3>
          <p className="text-xs text-slate-400 mb-4">Salesperson: <span className="text-blue-400 font-medium">{person?.name}</span></p>

          {currentEntry ? (
            <div className="space-y-4">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                <p className="text-sm font-bold text-white">{currentEntry.area}</p>
                <p className="text-xs text-slate-400 mt-1">{currentEntry.retailers.length} retailers assigned</p>
              </div>
              <button
                onClick={handleClearDay}
                className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 font-semibold py-2 px-4 rounded-xl transition-colors text-sm"
              >
                Remove Assignment
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <select
                value={selectedArea}
                onChange={e => setSelectedArea(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                <option value="">Select Area...</option>
                {AREAS.map(area => (
                  <option key={area} value={area}>{area} ({(RETAILERS_PER_AREA[area] || []).length} retailers)</option>
                ))}
              </select>

              {selectedArea && (
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 space-y-1 max-h-40 overflow-y-auto">
                  <p className="text-[10px] text-slate-400 uppercase font-bold mb-2">Retailers in {selectedArea}</p>
                  {(RETAILERS_PER_AREA[selectedArea] || []).map((r, i) => (
                    <div key={i} className="flex items-center space-x-2 text-xs text-slate-300">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={handleAssignArea}
                disabled={!selectedArea}
                className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold py-2.5 px-4 rounded-xl transition-all text-sm"
              >
                Assign to {selectedDay}
              </button>
            </div>
          )}
        </section>

        {/* Week Overview for Selected Person */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-4">Week Overview — {person?.name}</h3>
          <div className="space-y-2">
            {DAYS.map(day => {
              const entry = schedule[selectedPerson]?.[day];
              return (
                <div key={day} className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                  entry ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-800/20 border-slate-800'
                }`}>
                  <div className="flex items-center space-x-3">
                    <span className={`text-sm font-bold w-12 ${selectedDay === day ? 'text-blue-400' : 'text-slate-400'}`}>{day.split(' ')[0]}</span>
                    {entry ? (
                      <div>
                        <p className="text-sm font-medium text-white">{entry.area}</p>
                        <p className="text-[10px] text-slate-400">{entry.retailers.length} retailers</p>
                      </div>
                    ) : (
                      <p className="text-sm text-slate-500 italic">Unassigned</p>
                    )}
                  </div>
                  {entry && (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Planned</span>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
