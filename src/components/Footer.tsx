import React from 'react';
import { ShieldAlert, Heart, MapPin, Award, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC<{ setCurrentPage: (p: string) => void }> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-gradient-to-b from-white via-blue-50/30 to-slate-900 border-t-4 border-gradient-to-r border-blue-300 pt-16 pb-8 mt-24 relative overflow-hidden">
      {/* Enhanced animated background blobs */}
      <div className="absolute -top-20 left-10 w-60 h-60 bg-gradient-to-r from-pink-200 to-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float-slow pointer-events-none" />
      <div className="absolute -top-20 right-10 w-60 h-60 bg-gradient-to-r from-blue-200 to-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-float-reverse pointer-events-none" />
      <div className="absolute top-40 left-1/2 w-60 h-60 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Assurance Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b-2 border-slate-200">
          
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🚀</span>
              <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-['Fredoka']">KidVerse AI</span>
            </div>
            <p className="text-sm text-slate-700 font-semibold leading-relaxed bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent">
              Premium state-of-the-art Generative AI EdTech platform engineered exclusively for student advancement. Disney-style delight meets Duolingo-style achievement metrics.
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 text-[11px] font-bold px-3 py-2 rounded-lg border-2 border-amber-300 shadow-sm hover:shadow-md transition-shadow">
                  🇺🇸 USA Curriculum
                </span>
                <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 text-[11px] font-bold px-3 py-2 rounded-lg border-2 border-blue-300 shadow-sm hover:shadow-md transition-shadow">
                  🇮🇳 NEP Aligned
                </span>
              </div>
              <div className="text-[11px] font-bold text-slate-600 italic">
                ✨ Crafted with 💜 by <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text font-black">Arman Ansari</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase text-slate-600 tracking-widest mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">🎪 Magical Zones</h4>
            <ul className="space-y-2.5 text-sm font-bold text-slate-700">
              <li><button onClick={() => setCurrentPage('stories')} className="hover:text-blue-600 hover:translate-x-1 transition-all font-bold">📖 AI Story Generator</button></li>
              <li><button onClick={() => setCurrentPage('games')} className="hover:text-purple-600 hover:translate-x-1 transition-all font-bold">🎮 Brain Arcades</button></li>
              <li><button onClick={() => setCurrentPage('coding')} className="hover:text-emerald-600 hover:translate-x-1 transition-all font-bold">💻 Drag & Drop Coding</button></li>
              <li><button onClick={() => setCurrentPage('creative')} className="hover:text-pink-600 hover:translate-x-1 transition-all font-bold">🎨 Creativity Zone</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase text-slate-600 tracking-widest mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">👨‍👩‍👧 Family & Trust</h4>
            <ul className="space-y-2.5 text-sm font-bold text-slate-700">
              <li><button onClick={() => setCurrentPage('parent')} className="hover:text-teal-600 hover:translate-x-1 transition-all font-bold">🛡️ Parent Dashboard</button></li>
              <li><button onClick={() => setCurrentPage('rewards')} className="hover:text-orange-600 hover:translate-x-1 transition-all font-bold">🏆 Badges & Streaks</button></li>
              <li><button onClick={() => setCurrentPage('pricing')} className="hover:text-emerald-600 hover:translate-x-1 transition-all font-bold">💎 Magic Memberships</button></li>
              <li><button onClick={() => setCurrentPage('blog')} className="hover:text-indigo-600 hover:translate-x-1 transition-all font-bold">📝 Educational Blog</button></li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-2xl border-2 border-emerald-300 space-y-3 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-black">
              <ShieldAlert className="w-5 h-5" />
              <span>✅ Certified Child-Safe</span>
            </div>
            <p className="text-sm text-slate-700 font-semibold leading-relaxed">
              🚫 Zero advertisements. 🔒 End-to-end data safety compliant with USA COPPA and regional data privacy standards. 👮 Verified human moderator guardrails.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <Award className="w-7 h-7 text-amber-500 drop-shadow-lg" />
              <div className="text-xs font-black text-slate-800 leading-tight">
                <span className="block">⭐ Top Educational Platform</span>
                <span className="block text-slate-600 font-semibold">Global EdTech Award</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom credits with enhanced styling */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-xs font-bold text-slate-600">
          <div className="flex items-center gap-2 justify-center lg:justify-start">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
            <span>for young super-learners across 🌍</span>
          </div>
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-6">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg border border-blue-300 hover:bg-blue-200 transition-colors"><CheckCircle2 className="w-4 h-4" /> Vercel Fast Network</span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg border border-purple-300 hover:bg-purple-200 transition-colors"><MapPin className="w-4 h-4" /> Global Scale</span>
            <span className="px-3 py-1.5 bg-slate-200 text-slate-800 rounded-lg font-black border border-slate-300">© {new Date().getFullYear()} KidVerse AI™</span>
          </div>
        </div>

        {/* Creator attribution */}
        <div className="mt-8 pt-8 border-t-2 border-slate-200 text-center">
          <p className="text-xs text-slate-600 font-semibold">
            Designed & Developed with ❤️ by <span className="font-black text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text">Arman Ansari</span>
          </p>
          <p className="text-[11px] text-slate-500 mt-2 font-semibold">
            Building the future of AI-powered education for kids worldwide 🌟
          </p>
        </div>

      </div>
    </footer>
  );
};
