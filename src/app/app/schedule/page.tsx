'use client';

import { useState } from 'react';
import Link from 'next/link';

const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const SCHEDULE: Record<string, { area: string; route: string; retailers: { name: string; category: string }[] }> = {
  Mon: {
    area: 'Andheri West',
    route: 'Route A',
    retailers: [
      { name: 'Kirana King', category: 'Grocery' },
      { name: 'Super Mart', category: 'Supermarket' },
      { name: 'Daily Needs', category: 'Grocery' },
      { name: 'Fresh Bazar', category: 'Grocery' },
      { name: 'City Store', category: 'Pharmacy' },
    ],
  },
  Tue: {
    area: 'Bandra East',
    route: 'Route B',
    retailers: [
      { name: 'Sharma General', category: 'Grocery' },
      { name: 'Om Traders', category: 'Wholesale' },
      { name: 'New Life Mart', category: 'Supermarket' },
    ],
  },
  Wed: {
    area: 'Juhu',
    route: 'Route C',
    retailers: [
      { name: 'Beach Side Store', category: 'Grocery' },
      { name: 'Juhu Mart', category: 'Supermarket' },
      { name: 'Seaside Kirana', category: 'Grocery' },
      { name: 'Vile Parle Traders', category: 'Wholesale' },
    ],
  },
  Thu: {
    area: 'Goregaon',
    route: 'Route D',
    retailers: [
      { name: 'Highway Mart', category: 'Supermarket' },
      { name: 'Goregaon General', category: 'Grocery' },
      { name: 'Link Rd Pharmacy', category: 'Pharmacy' },
      { name: 'SV Road Kirana', category: 'Grocery' },
      { name: 'Malad Traders', category: 'Wholesale' },
      { name: 'Film City Store', category: 'Grocery' },
    ],
  },
  Fri: {
    area: 'Powai',
    route: 'Route E',
    retailers: [
      { name: 'Lake View Mart', category: 'Supermarket' },
      { name: 'IIT Market Store', category: 'Grocery' },
      { name: 'Hiranandani Kirana', category: 'Grocery' },
    ],
  },
  Sat: {
    area: 'Andheri East',
    route: 'Route F',
    retailers: [
      { name: 'MIDC Traders', category: 'Wholesale' },
      { name: 'Sakinaka Mart', category: 'Grocery' },
      { name: 'Marol General', category: 'Grocery' },
      { name: 'Chakala Store', category: 'Grocery' },
    ],
  },
};

export default function SchedulePage() {
  const todayIndex = Math.min(new Date().getDay() - 1, 5); // Mon=0, cap at Sat
  const [selectedDay, setSelectedDay] = useState(DAYS_OF_WEEK[Math.max(todayIndex, 0)]);
  const dayData = SCHEDULE[selectedDay];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/app" className="inline-flex items-center text-sm text-slate-400 hover:text-white transition-colors">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Weekly Schedule</h1>
        <p className="text-sm text-slate-400 mt-1">Your beat calendar assigned by your manager</p>
      </div>

      {/* Day Picker */}
      <div className="flex space-x-2 overflow-x-auto pb-2 -mx-1 px-1">
        {DAYS_OF_WEEK.map((day, idx) => {
          const isToday = idx === Math.max(todayIndex, 0);
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`flex flex-col items-center py-3 px-4 rounded-2xl border transition-all shrink-0 min-w-[60px] ${
                isSelected
                  ? 'bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
              }`}
            >
              <span className="text-[10px] font-bold uppercase">{day}</span>
              <span className="text-lg font-bold mt-1">{16 + idx}</span>
              {isToday && <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1"></div>}
            </button>
          );
        })}
      </div>

      {/* Day Detail Card */}
      <section className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-bold text-white">{dayData.area}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{dayData.route} • {dayData.retailers.length} retailers to visit</p>
          </div>
          <span className="bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-lg text-xs font-bold">
            {selectedDay === DAYS_OF_WEEK[Math.max(todayIndex, 0)] ? 'TODAY' : selectedDay.toUpperCase()}
          </span>
        </div>

        {/* Retailer List for the Day */}
        <div className="space-y-2">
          {dayData.retailers.map((retailer, idx) => (
            <div key={idx} className="flex items-center space-x-3 bg-slate-800/70 backdrop-blur-sm p-3 rounded-xl border border-slate-700/50">
              <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold text-slate-300 shrink-0">
                {idx + 1}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{retailer.name}</p>
                <p className="text-[10px] text-slate-400">{retailer.category}</p>
              </div>
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
