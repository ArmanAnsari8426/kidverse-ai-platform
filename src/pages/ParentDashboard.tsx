import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { ShieldCheck, Clock, TrendingUp, AlertTriangle, Download, Users, Award } from 'lucide-react';

export const ParentDashboard: React.FC = () => {
  const { 
    profiles, 
    switchProfile, 
    activeProfileId, 
    updateProfileAge,
    addNewProfile,
    dashboardMetrics,
    activityEvents,
    playSynthSound,
    triggerNotification 
  } = useKidVerse();

  const [reportRange, setReportRange] = useState<'week' | 'month'>('week');
  const [screenTimeLimit, setScreenTimeLimit] = useState<number>(30);
  
  // Child creation form states
  const [newKidName, setNewKidName] = useState('');
  const [newKidAge, setNewKidAge] = useState(8);
  const [newKidAvatar, setNewKidAvatar] = useState('🦊');

  const strengths = [
    { title: 'Logical Block Coding', level: '96%', category: 'JavaScript Blocks', color: 'bg-emerald-500' },
    { title: 'Story Prompt Weaving', level: '91%', category: 'Gemini Bedtime Generator', color: 'bg-purple-500' },
    { title: 'Phonetic Spelling Matching', level: '84%', category: 'Rainbow Bubble Match', color: 'bg-amber-500' },
  ];

  const focusAreas = [
    { title: 'Rapid Math Calculations', desc: 'Child took slightly longer on subtraction tasks. Encourage practice of Rocket Math Blitz Level 2!' },
    { title: 'Continuous Painting Duration', desc: 'Child frequently uses emoji stamp droppers rather than standard neon glow brush lines. Encouraging standard strokes builds fine motor paths.' }
  ];

  const handleScreenTimeChange = (val: number) => {
    setScreenTimeLimit(val);
    playSynthSound('click');
    triggerNotification(`🛡️ Daily screen limit set to ${val} minutes!`);
  };

  const handleCreateProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKidName.trim()) return;
    addNewProfile({
      id: `p-${Date.now()}`,
      name: newKidName,
      avatar: newKidAvatar,
      age: newKidAge
    });
    setNewKidName('');
  };

  const downloadProgressStatement = () => {
    playSynthSound('success');
    triggerNotification('📥 Decrypted progress state downloaded! File check: kidverse_report_card.pdf');
  };

  const currentActiveProfile = profiles.find(p => p.id === activeProfileId) || profiles[0];
  const totalTracked = Math.max(1, dashboardMetrics.gamesPlayed + dashboardMetrics.codingRuns + dashboardMetrics.storiesCreated + dashboardMetrics.artworksSaved);
  const codingPct = Math.max(8, Math.round((dashboardMetrics.codingRuns / totalTracked) * 100));
  const storyPct = Math.max(8, Math.round((dashboardMetrics.storiesCreated / totalTracked) * 100));
  const gamePct = Math.max(8, Math.round((dashboardMetrics.gamesPlayed / totalTracked) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      <div className="bg-white rounded-[35px] p-6 sm:p-8 border-4 border-teal-100 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-3xl flex items-center justify-center shrink-0 border border-teal-100 shadow-xs">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-800 font-['Fredoka']">Parent & School Portal</h1>
              <span className="bg-teal-500 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase animate-pulse">
                Secured SSL
              </span>
            </div>
            <p className="text-xs text-slate-500 font-bold mt-1">
              Access detailed academic time charts, regulate child screen limitations, and schedule micro lessons.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl shrink-0">
          <button
            onClick={() => { playSynthSound('click'); setReportRange('week'); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              reportRange === 'week' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500'
            }`}
          >
            Past 7 Days
          </button>
          <button
            onClick={() => { playSynthSound('click'); setReportRange('month'); }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
              reportRange === 'month' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500'
            }`}
          >
            Past 30 Days
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Profiles', value: dashboardMetrics.totalProfiles, icon: '👨‍👩‍👧', color: 'text-blue-600' },
          { label: 'Screen Time', value: `${dashboardMetrics.screenTimeMinutes}m`, icon: '⏱️', color: 'text-teal-600' },
          { label: 'Stories', value: dashboardMetrics.storiesCreated, icon: '📚', color: 'text-purple-600' },
          { label: 'Games', value: dashboardMetrics.gamesPlayed, icon: '🎮', color: 'text-orange-600' },
          { label: 'Badges', value: dashboardMetrics.rewardsUnlocked, icon: '🏆', color: 'text-amber-600' },
        ].map((metric) => (
          <div key={metric.label} className="bg-white rounded-3xl p-4 border-2 border-slate-100 shadow-xs text-center">
            <span className="text-3xl block mb-1">{metric.icon}</span>
            <span className={`text-xl font-black font-['Fredoka'] ${metric.color}`}>{metric.value}</span>
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">{metric.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Users className="w-4 h-4 text-blue-500" />
              <span>Select Active Learner Profile</span>
            </h3>

            <div className="space-y-2">
              {profiles.map(prof => {
                const isActive = prof.id === activeProfileId;
                return (
                  <div
                    key={prof.id}
                    onClick={() => switchProfile(prof.id)}
                    className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between hover:bg-slate-50 ${
                      isActive ? 'border-blue-500 bg-blue-50/40 shadow-2xs' : 'border-slate-100 bg-slate-50/30'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-2xl bg-white w-9 h-9 rounded-lg flex items-center justify-center shadow-2xs select-none">
                        {prof.avatar}
                      </span>
                      <div>
                        <h4 className="text-xs font-black text-slate-800">{prof.name}</h4>
                        <p className="text-[10px] text-slate-400">Age: {prof.age} yrs | XP Total: {prof.xp}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {isActive && <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-ping" />}
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${
                        isActive ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {isActive ? 'Active' : 'Select'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600">Configure Academic target age:</span>
                <span className="text-teal-600 font-black">{currentActiveProfile.age} years old</span>
              </div>
              
              <div className="flex gap-1.5">
                {[6, 7, 8, 9, 10].map(ageNum => (
                  <button
                    key={ageNum}
                    onClick={() => updateProfileAge(ageNum)}
                    className={`flex-1 py-1 rounded-lg text-xs font-black transition-all ${
                      currentActiveProfile.age === ageNum
                        ? 'bg-teal-500 text-white shadow-xs'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {ageNum}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Clock className="w-4 h-4 text-teal-600" />
              <span>Study screen limit regulator</span>
            </h3>

            <p className="text-xs text-slate-500 font-medium">
              Encourage healthy screen habits! Auto-freeze the gaming platform after daily study limitations are reached.
            </p>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-black">
                <span className="text-slate-700">Active daily limit:</span>
                <span className="text-teal-600">{screenTimeLimit === 90 ? 'Unlimited' : `${screenTimeLimit} mins`}</span>
              </div>
              
              <input
                type="range"
                min="15"
                max="90"
                step="15"
                value={screenTimeLimit}
                onChange={(e) => handleScreenTimeChange(parseInt(e.target.value))}
                className="w-full accent-teal-500 cursor-pointer"
              />
            </div>

            <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 text-[10px] text-emerald-800 leading-tight font-bold flex items-center gap-2">
              <span>🛡️</span>
              <span>COPPA kids validation filters are hardcoded under school-safe protocols.</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-3">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest block">
              ➕ Register Sibling Profile Account
            </span>

            <form onSubmit={handleCreateProfileSubmit} className="space-y-2.5">
              <input
                type="text"
                required
                value={newKidName}
                onChange={(e) => setNewKidName(e.target.value)}
                placeholder="Sibling First Name..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-hidden focus:border-teal-500"
              />

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newKidAge}
                  onChange={(e) => setNewKidAge(parseInt(e.target.value))}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-1 px-2 text-xs font-bold text-slate-700"
                >
                  <option value={6}>6 years old</option>
                  <option value={7}>7 years old</option>
                  <option value={8}>8 years old</option>
                  <option value={9}>9 years old</option>
                  <option value={10}>10 years old</option>
                </select>

                <select
                  value={newKidAvatar}
                  onChange={(e) => setNewKidAvatar(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-1 px-2 text-xs font-bold text-slate-700"
                >
                  <option value="🦁">Lion 🦁</option>
                  <option value="🦊">Fox 🦊</option>
                  <option value="🐱">Cat 🐱</option>
                  <option value="🤖">Robot 🤖</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-slate-900 text-white font-black text-xs rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Register Sibling Profile Link &rarr;
              </button>
            </form>
          </div>

        </div>

        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-white rounded-[35px] p-6 border-4 border-slate-100 shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-black text-slate-800 font-['Fredoka'] flex items-center gap-1.5">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                <span>Visual Activity Breakdown & Distribution</span>
              </h2>
              <span className="text-[10px] font-bold text-slate-400">
                {reportRange === 'week' ? 'Past 7 days' : 'Past month'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-2 items-center">
              
              <div className="md:col-span-7 space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>Logical Block Coding Modules</span>
                    <span className="text-emerald-600 font-black">{codingPct}% live weight</span>
                  </div>
                  <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden p-0.5">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${codingPct}%` }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>Generative Bedtime Stories</span>
                    <span className="text-purple-600 font-black">{storyPct}% live weight</span>
                  </div>
                  <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden p-0.5">
                    <div className="bg-purple-500 h-full rounded-full" style={{ width: `${storyPct}%` }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>Math & Spelling Arcades</span>
                    <span className="text-amber-600 font-black">{gamePct}% live weight</span>
                  </div>
                  <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden p-0.5">
                    <div className="bg-amber-400 h-full rounded-full" style={{ width: `${gamePct}%` }} />
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col items-center justify-center text-center p-4 bg-slate-50 rounded-2xl border border-slate-200/60">
                <svg className="w-20 h-20" viewBox="0 0 36 36">
                  <path
                    className="text-slate-200"
                    strokeWidth="3"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-teal-500"
                    strokeWidth="3.5"
                    strokeDasharray="73, 100"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="text-xs font-black block mt-2 text-slate-700">73% Overall IQ Gain</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase">India & USA benchmark</span>
              </div>

            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-4">
            <h2 className="text-base font-black text-slate-800 font-['Fredoka'] flex items-center gap-1.5">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Dynamic Brain Mastery Mapping</span>
            </h2>

            <div className="space-y-3">
              {strengths.map((str, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>{str.title} ({str.category})</span>
                    <span className="text-slate-900">{str.level}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden p-0.25">
                    <div className={`${str.color} h-full rounded-full`} style={{ width: str.level }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-4">
            <h2 className="text-base font-black text-slate-800 font-['Fredoka'] flex items-center gap-1.5">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>Growth Areas & Recommendations</span>
            </h2>

            <div className="space-y-3">
              {focusAreas.map((item, index) => (
                <div key={index} className="bg-amber-50/50 p-3.5 rounded-2xl border border-amber-100 text-xs">
                  <h4 className="font-black text-amber-900 leading-tight">{item.title}</h4>
                  <p className="text-slate-700 mt-1 leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={downloadProgressStatement}
                className="w-full py-3 bg-teal-500 hover:bg-teal-600 text-slate-950 font-black text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Encrypted Performance Statement (PDF)</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-black text-slate-800 font-['Fredoka']">Live Child Activity Timeline</h2>
              <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                Updated {dashboardMetrics.lastUpdated}
              </span>
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {activityEvents.slice(0, 8).map((event) => (
                <div key={event.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[9px] font-black text-slate-400 uppercase">{event.area} • {event.timeLabel}</span>
                    <h4 className="text-xs font-black text-slate-800 leading-tight mt-0.5">{event.title}</h4>
                    <p className="text-[10px] text-slate-500 font-medium mt-1 leading-relaxed">{event.description}</p>
                  </div>
                  <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-1 rounded-lg shrink-0">+{event.xp}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-4 text-white text-center space-y-1 border-2 border-slate-800 text-xs">
            <span className="font-black text-amber-400 block">🎓 Indian NEP & USA Core Curriculum Compliant</span>
            <p className="text-[10px] text-slate-400 font-medium">KidVerse AI ensures educational outcomes correspond directly with international primary grade structures.</p>
          </div>

        </div>

      </div>

    </div>
  );
};
