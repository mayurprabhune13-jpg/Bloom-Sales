'use client';

export default function GamificationPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-white tracking-tight">Leaderboard & Rewards</h1>
        <p className="text-sm text-slate-400 mt-1">Crush your targets and earn badges</p>
      </header>

      {/* Current Points / Status */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-semibold opacity-90 uppercase tracking-widest">Your Score</p>
            <h2 className="text-4xl font-bold mt-1">2,450 <span className="text-lg opacity-80">pts</span></h2>
          </div>
          <div className="bg-yellow-400/20 text-yellow-300 px-3 py-1.5 rounded-xl border border-yellow-400/30 flex items-center space-x-1 backdrop-blur-sm">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            <span className="font-bold text-sm">Rank #3</span>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex justify-between text-xs mb-2">
            <span className="font-medium opacity-80">Next Rank: Silver</span>
            <span className="font-bold">550 pts needed</span>
          </div>
          <div className="h-2 bg-black/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full w-[80%]"></div>
          </div>
        </div>
      </section>

      {/* Badges Earned */}
      <section>
        <h3 className="font-bold text-white text-lg mb-3">Badges Earned</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center text-center justify-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <p className="text-[10px] font-bold text-slate-300">Fast Starter</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center text-center justify-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
            </div>
            <p className="text-[10px] font-bold text-slate-300">100% Target</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl flex flex-col items-center text-center justify-center space-y-2 opacity-50 grayscale">
            <div className="w-12 h-12 rounded-full bg-slate-700 text-slate-500 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <p className="text-[10px] font-bold text-slate-400">Top Earner</p>
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-white text-lg">Region Leaderboard</h3>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden divide-y divide-slate-700/50">
          {[
            { rank: 1, name: 'Amit Verma', points: 3100, isMe: false },
            { rank: 2, name: 'Sanjay Dutt', points: 2800, isMe: false },
            { rank: 3, name: 'You (John Sales)', points: 2450, isMe: true },
            { rank: 4, name: 'Rahul Sharma', points: 2100, isMe: false },
            { rank: 5, name: 'Vikram Singh', points: 1950, isMe: false },
          ].map(user => (
            <div key={user.rank} className={`flex items-center justify-between p-4 ${user.isMe ? 'bg-purple-500/10' : ''}`}>
              <div className="flex items-center space-x-4">
                <span className={`font-bold w-6 text-center ${user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-slate-300' : user.rank === 3 ? 'text-amber-600' : 'text-slate-500'}`}>
                  #{user.rank}
                </span>
                <span className={`font-medium ${user.isMe ? 'text-purple-400 font-bold' : 'text-white'}`}>{user.name}</span>
              </div>
              <span className="font-bold text-slate-300">{user.points} <span className="text-[10px] text-slate-500 font-normal">pts</span></span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
