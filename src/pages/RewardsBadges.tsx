import React from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { Award, Trophy, CheckCircle2, Sparkles, Printer } from 'lucide-react';

export const RewardsBadges: React.FC<{ setCurrentPage: (p: string) => void }> = ({ setCurrentPage }) => {
  const { xp, stars, streak, level, xpNextLevel, badges, unlockBadge, childName, addXP, playSynthSound, triggerNotification } = useKidVerse();

  const dailyQuests = [
    { id: 'q1', title: 'Story Creator 📖', desc: 'Generate 1 unique personalized AI storybook', reward: 35, done: true, route: 'stories' },
    { id: 'q2', title: 'Math Genius 🚀', desc: 'Fuel your spaceships with speedy arithmetic', reward: 30, done: false, route: 'games' },
    { id: 'q3', title: 'Logic Code 💻', desc: 'Build an HTML component layout', reward: 50, done: true, route: 'coding' },
    { id: 'q4', title: 'Creative Painter 🎨', desc: 'Save customized stickers onto drawing pad', reward: 25, done: false, route: 'creative' },
  ];

  const getLevelName = (lvl: number) => {
    if (lvl <= 1) return '🐣 Coder Sprout';
    if (lvl === 2) return '🤖 Robo-Explorer';
    if (lvl === 3) return '🌌 Galactic Wizard';
    return '👑 Infinite Genius';
  };

  const prevLevelXP = (level - 1) * 200;
  const nextLevelXPNeeded = level * 200;
  const xpInCurrentLevel = xp - prevLevelXP;
  const totalXPNeededForThisLevel = nextLevelXPNeeded - prevLevelXP;
  const levelProgressPercent = Math.min(100, Math.max(0, Math.floor((xpInCurrentLevel / totalXPNeededForThisLevel) * 100)));

  const handlePrintCertificate = () => {
    playSynthSound('success');
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="bg-amber-100 text-amber-800 text-xs font-black px-4 py-1.5 rounded-full inline-flex items-center gap-1 uppercase tracking-widest border border-amber-200">
          <Trophy className="w-4 h-4 text-amber-500 animate-bounce" />
          <span>DUOLINGO ADDICTIVE LEVEL PLATFORM</span>
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-slate-800 font-['Fredoka'] leading-none">
          Rewards & Level Center
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 font-bold max-w-xl mx-auto">
          Earn glowing experience tokens to power up your student level tier! Complete daily micro missions and unlock printable high-fidelity keepsake certifications.
        </p>
      </div>

      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-[40px] p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        
        <div className="absolute right-[-20px] bottom-[-20px] text-[150px] opacity-10 pointer-events-none select-none">⭐</div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="flex flex-col items-center justify-center text-center space-y-2">
            <div className="w-32 h-32 bg-white text-slate-950 rounded-[35px] flex flex-col items-center justify-center border-4 border-amber-400 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300 relative">
              <span className="text-xs font-black text-slate-400 block uppercase tracking-widest leading-none">LEVEL</span>
              <span className="text-5xl font-black font-['Fredoka'] text-purple-600">{level}</span>
              <span className="absolute -bottom-2 bg-amber-400 text-slate-950 text-[9px] font-black px-3 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                {getLevelName(level).split(' ')[1]}
              </span>
            </div>

            <div className="pt-2">
              <h3 className="font-black text-lg">{getLevelName(level)}</h3>
              <p className="text-[11px] text-purple-200">Level category target status active</p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            
            <div className="space-y-2">
              <div className="flex justify-between items-baseline text-xs font-black">
                <span className="text-purple-200">Level progress tracker</span>
                <span className="text-amber-300">{xp} / {xpNextLevel} XP ({levelProgressPercent}% filled)</span>
              </div>

              <div className="w-full bg-slate-950/60 h-5 rounded-full overflow-hidden border-2 border-indigo-500 p-0.5">
                <div 
                  className="bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 h-full rounded-full transition-all duration-700 shadow-sm"
                  style={{ width: `${levelProgressPercent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              
              <div className="bg-white/10 p-3 rounded-2xl text-center border border-white/10">
                <span className="text-[10px] font-bold text-purple-200 block uppercase leading-none">Star Bank</span>
                <span className="text-lg font-black text-amber-300">🌟 {stars}</span>
              </div>

              <div className="bg-white/10 p-3 rounded-2xl text-center border border-white/10">
                <span className="text-[10px] font-bold text-purple-200 block uppercase leading-none">Continuous Streak</span>
                <span className="text-lg font-black text-orange-300">🔥 {streak} Days</span>
              </div>

              <div className="bg-white/10 p-3 rounded-2xl text-center border border-white/10">
                <span className="text-[10px] font-bold text-purple-200 block uppercase leading-none">Diagnostic IQ</span>
                <span className="text-lg font-black text-emerald-300">145 Points</span>
              </div>

            </div>

            <div className="bg-slate-950/40 p-3.5 rounded-2xl flex flex-col sm:flex-row justify-between items-center text-xs gap-2">
              <span className="text-purple-200 font-medium">Want a quick booster sequence reward?</span>
              <button
                onClick={() => {
                  addXP(40, 'Daily level multiplier checks');
                  triggerNotification('Claimed level check multiplier!');
                }}
                className="px-4 py-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-xl font-black uppercase tracking-wider text-[10px] transition-transform active:scale-95 cursor-pointer shadow-sm"
              >
                Claim +40 XP ⚡
              </button>
            </div>

          </div>

        </div>

      </div>

      <div className="bg-white rounded-[35px] p-6 sm:p-8 border-4 border-slate-100 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-slate-100 pb-4 gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 font-['Fredoka'] flex items-center gap-2">
              <span>🎯 Daily Bonus Micro Missions</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">Auto Resets every 24h</span>
            </h2>
            <p className="text-xs text-slate-500 font-bold mt-0.5">Finish targeted modules to claim secondary experience triggers</p>
          </div>
          
          <span className="text-xs font-black text-slate-400">
            2 / 4 Missions Claimed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dailyQuests.map((quest) => (
            <div
              key={quest.id}
              className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 ${
                quest.done 
                  ? 'bg-emerald-50/60 border-emerald-200 text-slate-700' 
                  : 'bg-slate-50 border-slate-100 hover:border-slate-200'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                {quest.done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5 fill-emerald-100" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-300 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <h3 className={`font-black text-xs sm:text-sm leading-tight truncate ${quest.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                    {quest.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-tight truncate">{quest.desc}</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                {quest.done ? (
                  <span className="text-[9px] font-black text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-md block uppercase">
                    Claimed 🎉
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      playSynthSound('click');
                      addXP(quest.reward, `Completed Daily Mission: ${quest.title}`);
                      setCurrentPage(quest.route);
                    }}
                    className="text-[10px] font-black bg-white text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-xl border border-slate-200 transition-colors shadow-xs cursor-pointer"
                  >
                    Go &rarr; (+{quest.reward} XP)
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-orange-600" />
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 font-['Fredoka']">Achievement Badges Vault</h2>
          </div>
          <span className="text-xs font-black text-slate-400">
            {badges.filter(b => b.earned).length} of {badges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((bItem) => (
            <div
              key={bItem.id}
              onClick={() => {
                if (!bItem.earned) {
                  playSynthSound('click');
                  unlockBadge(bItem.id);
                  addXP(20, 'Checked locked achievement clue!');
                }
              }}
              className={`rounded-3xl p-4 text-center border-2 transition-all relative cursor-pointer select-none flex flex-col justify-between ${
                bItem.earned
                  ? 'bg-white border-amber-300 shadow-sm hover:scale-105'
                  : 'bg-slate-100/60 border-dashed border-slate-200 opacity-60 hover:opacity-100 grayscale hover:grayscale-0'
              }`}
            >
              {bItem.earned && (
                <span className="absolute top-2 right-2 text-xs animate-pulse">✨</span>
              )}

              <div>
                <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center text-3xl mb-2 shadow-xs ${
                  bItem.earned ? 'bg-gradient-to-br from-amber-100 to-amber-200 text-amber-800' : 'bg-slate-200 text-slate-400'
                }`}>
                  {bItem.icon}
                </div>

                <h3 className="font-black text-xs text-slate-800 leading-tight mb-1">{bItem.title}</h3>
                <p className="text-[9px] text-slate-500 leading-tight font-bold line-clamp-2">{bItem.description}</p>
              </div>

              <div className="pt-2 mt-2 border-t border-slate-100">
                <span className={`text-[8px] font-black block ${bItem.earned ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {bItem.earned ? `Unlocked ${bItem.date}` : '🔒 Click to unlock'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-[40px] p-6 sm:p-10 border-4 border-amber-200 shadow-xs relative overflow-hidden">
        
        <div className="border-4 border-double border-amber-400/60 rounded-3xl p-6 sm:p-8 bg-white/95 text-center relative z-10 space-y-4">
          
          <div className="inline-flex items-center gap-1.5 text-amber-600 text-xs font-black uppercase tracking-widest">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>OFFICIAL DIPLOMA OF EXCELLENCE</span>
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>

          <h3 className="text-3xl sm:text-5xl font-black text-slate-800 font-['Fredoka'] tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 leading-none">
            Certificate of Achievement
          </h3>

          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">This is proudly presented to</p>

          <div className="text-2xl sm:text-4xl font-black text-blue-600 underline decoration-amber-400 decoration-wavy py-2 font-['Fredoka']">
            {childName}
          </div>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto font-bold leading-relaxed">
            For outstanding super-brain logic, successfully configuring automated coding systems, authoring creative AI bedtime books, and reaching Level {level} in the KidVerse AI platform leagues.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 text-left">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-white font-black flex items-center justify-center text-[10px] shadow-md border-2 border-white">
                ★ STAR ★
              </div>
              <div>
                <p className="text-[9px] font-bold text-slate-400 uppercase leading-none">Verified System Sponsor</p>
                <p className="text-xs font-black text-slate-800">KidVerse AI Command Network</p>
              </div>
            </div>

            <button
              onClick={handlePrintCertificate}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl transition-all inline-flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Keepsake Certificate 🖨️</span>
            </button>
          </div>

        </div>

        <div className="absolute left-[-40px] bottom-[-40px] text-9xl opacity-5 pointer-events-none">🎓</div>
        <div className="absolute right-[-40px] top-[-40px] text-9xl opacity-5 pointer-events-none">🏆</div>
      </div>

    </div>
  );
};
