import React from 'react';
import { ShieldAlert, Heart, MapPin, Award, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC<{ setCurrentPage: (p: string) => void }> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-white border-t-4 border-blue-100 pt-12 pb-8 mt-20 relative overflow-hidden">
      {/* Playful background blobs */}
      <div className="absolute -top-10 left-10 w-40 h-40 bg-pink-100 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-float-slow pointer-events-none" />
      <div className="absolute -top-10 right-10 w-40 h-40 bg-yellow-100 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-float-reverse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Assurance Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b-2 border-slate-100">
          
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🚀</span>
              <span className="text-xl font-black text-blue-600 font-['Fredoka']">KidVerse AI</span>
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Premium state-of-the-art Generative AI EdTech network engineered exclusively for student advancement. Disney-style delight meets Duolingo-style achievement metrics.
            </p>
            <div className="flex gap-2 pt-2">
              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-[10px] font-bold px-2 py-1 rounded-lg border border-amber-200">
                🇺🇸 USA Curriculum
              </span>
              <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-lg border border-blue-200">
                🇮🇳 NEP Aligned
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider mb-3">Magical Zones</h4>
            <ul className="space-y-2 text-xs font-bold text-slate-600">
              <li><button onClick={() => setCurrentPage('stories')} className="hover:text-blue-600 transition-colors">📖 AI Story Generator</button></li>
              <li><button onClick={() => setCurrentPage('games')} className="hover:text-purple-600 transition-colors">🎮 Brain Arcades</button></li>
              <li><button onClick={() => setCurrentPage('coding')} className="hover:text-emerald-600 transition-colors">💻 Drag & Drop Coding</button></li>
              <li><button onClick={() => setCurrentPage('creative')} className="hover:text-pink-600 transition-colors">🎨 Creativity Zone</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider mb-3">Family & Trust</h4>
            <ul className="space-y-2 text-xs font-bold text-slate-600">
              <li><button onClick={() => setCurrentPage('parent')} className="hover:text-teal-600 transition-colors">🛡️ Parent Dashboard</button></li>
              <li><button onClick={() => setCurrentPage('rewards')} className="hover:text-orange-600 transition-colors">🏆 Badges & Streaks</button></li>
              <li><button onClick={() => setCurrentPage('pricing')} className="hover:text-emerald-600 transition-colors">💎 Magic Memberships</button></li>
              <li><button onClick={() => setCurrentPage('blog')} className="hover:text-indigo-600 transition-colors">📝 Educational Blog</button></li>
            </ul>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 space-y-2">
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
              <ShieldAlert className="w-4 h-4" />
              <span>Certified Child-Safe</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Zero advertisements. End-to-end data safety compliant with USA COPPA and regional data privacy standards. Verified human moderator guardrails.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <Award className="w-6 h-6 text-amber-500" />
              <div className="text-[10px] font-bold text-slate-700 leading-tight">
                <span>Top Educational Platform App</span>
                <span className="block text-slate-400 font-normal">Awarded by Global EdTech</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-semibold">
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for future super-learners in the USA & India.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Vercel Fast Network</span>
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-blue-500" /> Global Scale</span>
            <span>© {new Date().getFullYear()} KidVerse AI Inc.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
