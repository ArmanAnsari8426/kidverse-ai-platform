import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { Award, BookOpen, Edit3, Check } from 'lucide-react';

export const UserDashboard: React.FC<{ setCurrentPage: (p: string) => void }> = ({ setCurrentPage }) => {
  const { childName, setChildName, avatar, setAvatar, xp, stars, streak, savedStories, badges, addXP, triggerNotification, dashboardMetrics, activityEvents } = useKidVerse();
  
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(childName);

  const avatarsList = ['🦁', '🦄', '🚀', '🤖', '👑', '🦖', '🦊', '🐱', '⭐', '🎈'];

  const saveCustomName = () => {
    if (tempName.trim()) {
      setChildName(tempName);
      setIsEditingName(false);
      addXP(10, 'Personalized Display Nickname!');
      triggerNotification('Awesome name updated!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div className="absolute left-0 bottom-0 text-9xl opacity-10 pointer-events-none select-none">👑</div>
        <div className="absolute right-10 top-0 text-9xl opacity-10 pointer-events-none select-none">🚀</div>

        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left relative z-10">
          
          <div className="relative group">
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white text-slate-800 rounded-3xl flex items-center justify-center text-5xl shadow-2xl border-4 border-white transform group-hover:rotate-6 transition-transform">
              {avatar}
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest whitespace-nowrap">
              Click Below
            </span>
          </div>

          <div className="space-y-2">
            <span className="bg-black/20 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
              ✨ SUPER LEARNER PROFILE
            </span>

            <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
              {isEditingName ? (
                <div className="flex items-center gap-1 bg-white/20 p-1 rounded-xl">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="bg-white text-slate-900 rounded-lg px-2 py-1 text-xs font-bold w-32 focus:outline-hidden"
                    autoFocus
                  />
                  <button 
                    onClick={saveCustomName}
                    className="p-1 bg-emerald-400 text-slate-950 rounded-md hover:bg-emerald-300 transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-4xl font-black font-['Fredoka']">{childName}</h1>
                  <button
                    onClick={() => setIsEditingName(true)}
                    className="p-1 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-white"
                    title="Edit Name"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <p className="text-xs text-blue-100 font-medium">
              Global Rank status: <strong className="text-amber-300">Top 5% Student League</strong> 🏆
            </p>
          </div>

        </div>

        <div className="grid grid-cols-3 gap-3 bg-slate-900/40 p-3 rounded-2xl border border-white/10 shrink-0 w-full md:w-auto relative z-10">
          <div className="text-center p-3 bg-white/10 rounded-xl">
            <span className="text-xs text-blue-200 block font-bold">Total XP</span>
            <span className="text-xl sm:text-2xl font-black font-['Fredoka']">{xp}</span>
          </div>
          <div className="text-center p-3 bg-white/10 rounded-xl">
            <span className="text-xs text-amber-200 block font-bold">Stars</span>
            <span className="text-xl sm:text-2xl font-black font-['Fredoka']">⭐ {stars}</span>
          </div>
          <div className="text-center p-3 bg-white/10 rounded-xl">
            <span className="text-xs text-rose-200 block font-bold">Streak</span>
            <span className="text-xl sm:text-2xl font-black font-['Fredoka']">🔥 {streak}d</span>
          </div>
        </div>

      </div>

      <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-3">
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest block">
          Customize Your Magic Mascot Avatar
        </span>
        <div className="flex flex-wrap items-center gap-2.5">
          {avatarsList.map((avItem, idx) => (
            <button
              key={idx}
              onClick={() => setAvatar(avItem)}
              className={`w-12 h-12 rounded-2xl text-2xl flex items-center justify-center transition-all ${
                avatar === avItem 
                  ? 'bg-amber-400 scale-110 border-2 border-slate-900 shadow-sm' 
                  : 'bg-slate-50 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {avItem}
            </button>
          ))}
          <span className="text-[11px] text-slate-400 ml-2 font-bold hidden sm:inline">
            Click emoji to switch profile face!
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Stories Live', value: dashboardMetrics.storiesCreated, icon: '📚', color: 'text-blue-600' },
          { label: 'Games Played', value: dashboardMetrics.gamesPlayed, icon: '🎮', color: 'text-purple-600' },
          { label: 'Code Runs', value: dashboardMetrics.codingRuns, icon: '💻', color: 'text-emerald-600' },
          { label: 'Art Saves', value: dashboardMetrics.artworksSaved, icon: '🎨', color: 'text-pink-600' },
          { label: 'Screen Time', value: `${dashboardMetrics.screenTimeMinutes}m`, icon: '⏱️', color: 'text-orange-600' },
        ].map((metric) => (
          <div key={metric.label} className="bg-white rounded-3xl p-4 border-2 border-slate-100 shadow-xs text-center">
            <span className="text-3xl block mb-1">{metric.icon}</span>
            <span className={`text-xl font-black font-['Fredoka'] ${metric.color}`}>{metric.value}</span>
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">{metric.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-rose-600 font-bold text-xs">
              <BookOpen className="w-4 h-4" />
              <h3 className="text-base font-black text-slate-800 font-['Fredoka']">Saved Nighttime Stories</h3>
            </div>
            <span className="text-xs font-bold text-slate-400">
              {savedStories.length} Bookmarks
            </span>
          </div>

          {savedStories.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium">
              <p>No custom AI stories bookmarked yet.</p>
              <button
                onClick={() => setCurrentPage('stories')}
                className="text-blue-600 font-bold underline mt-1 block"
              >
                Go make a custom story &rarr;
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {savedStories.map((st) => (
                <div key={st.id} className="p-3 bg-slate-50 rounded-xl flex items-center justify-between gap-2 border border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">📖</span>
                    <div>
                      <h4 className="font-black text-xs text-slate-800 leading-tight">{st.title}</h4>
                      <p className="text-[10px] text-slate-500 font-medium mt-0.5">Theme: {st.theme}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentPage('stories')}
                    className="text-[10px] font-black bg-white text-blue-600 border border-slate-200 px-2.5 py-1 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    Open Shelf
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 text-orange-600 font-bold text-xs">
              <Award className="w-4 h-4" />
              <h3 className="text-base font-black text-slate-800 font-['Fredoka']">Recent Unlocked Medals</h3>
            </div>
            <button
              onClick={() => setCurrentPage('rewards')}
              className="text-xs font-bold text-orange-600 hover:underline"
            >
              View all {badges.length} &rarr;
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {badges.filter(b => b.earned).slice(0, 3).map((b) => (
              <div key={b.id} className="p-3 bg-amber-50/50 rounded-2xl border border-amber-200 text-center">
                <span className="text-2xl block">{b.icon}</span>
                <span className="text-xs font-black text-slate-800 block mt-1 leading-tight">{b.title}</span>
              </div>
            ))}
            {badges.filter(b => b.earned).length === 0 && (
              <div className="col-span-3 text-center py-6 text-slate-400 text-xs font-medium">
                No badges unsealed yet. Play more blocks!
              </div>
            )}
          </div>

          <div className="pt-2 text-center">
            <button
              onClick={() => {
                addXP(50, 'Claimed Student Daily Log-in Multiplier!');
                triggerNotification('🎁 Daily Student check-in bonus claimed!');
              }}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl transition-colors shadow-xs"
            >
              Claim Daily Profile Streak XP Boost 🔥
            </button>
          </div>
        </div>

      </div>

      <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-black text-slate-800 font-['Fredoka']">Real-Time Student Activity Feed</h3>
          <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            Last update: {dashboardMetrics.lastUpdated}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activityEvents.slice(0, 6).map((event) => (
            <div key={event.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-start justify-between gap-3">
              <div>
                <span className="text-[9px] font-black text-slate-400 uppercase">{event.area} • {event.timeLabel}</span>
                <h4 className="text-xs font-black text-slate-800 leading-tight mt-0.5">{event.title}</h4>
                <p className="text-[10px] text-slate-500 font-medium mt-1 leading-relaxed">{event.description}</p>
              </div>
              <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-1 rounded-lg shrink-0">
                +{event.xp} XP
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
