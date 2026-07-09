import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { useAuth } from '../context/AuthContext';
import { 
  Sparkles, 
  BookOpen, 
  Gamepad2, 
  Palette, 
  Code2, 
  Award, 
  ShieldCheck, 
  DollarSign, 
  FileText, 
  Flame,
  Star,
  ShieldAlert,
  Volume2,
  VolumeX,
  Menu,
  X
} from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { 
    xp, 
    stars, 
    streak, 
    level,
    soundEnabled, 
    toggleSound, 
    country, 
    setCountry, 
    avatar, 
    childName,
    playSynthSound
  } = useKidVerse();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home 🎪', icon: Sparkles, color: 'text-amber-400' },
    { id: 'stories', label: 'AI Stories 📖', icon: BookOpen, color: 'text-blue-400' },
    { id: 'games', label: 'Arcade 🎮', icon: Gamepad2, color: 'text-purple-400' },
    { id: 'coding', label: 'Coding 💻', icon: Code2, color: 'text-emerald-400' },
    { id: 'creative', label: 'Creativity 🎨', icon: Palette, color: 'text-pink-400' },
    { id: 'rewards', label: 'Badges 🏆', icon: Award, color: 'text-orange-400' },
    { id: 'parent', label: 'Parents 🛡️', icon: ShieldCheck, color: 'text-teal-400' },
    { id: 'admin', label: 'Admin 👮', icon: ShieldAlert, color: 'text-rose-500' },
    { id: 'pricing', label: 'Pricing 💎', icon: DollarSign, color: 'text-emerald-500' },
    { id: 'blog', label: 'SEO Blog 📝', icon: FileText, color: 'text-indigo-400' },
  ];

  const handleNavClick = (id: string) => {
    playSynthSound('click');
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    playSynthSound('click');
    await logout();
    setCurrentPage('home');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b-4 border-blue-200 shadow-lg transition-all duration-300 rounded-b-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-11 h-11 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white shadow-md transform group-hover:rotate-12 transition-transform duration-300 border-2 border-white">
              <span className="text-2xl animate-pulse-glow">🚀</span>
            </div>
            <div>
              <div className="flex items-center">
                <span className="text-2xl font-black text-slate-800 tracking-wide font-['Fredoka']">KidVerse</span>
                <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full ml-1 shadow-xs animate-bounce">AI</span>
              </div>
              <p className="text-[9px] text-slate-500 font-bold tracking-wider uppercase hidden sm:block">Disney & Duolingo Magical EdTech</p>
            </div>
          </div>

          {/* Desktop Nav Link Items */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1 px-2.5 py-2 rounded-xl font-black text-xs transition-all duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 shadow-inner border-b-2 border-blue-500 transform scale-105' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${item.color} shrink-0`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Gamified Stats Drawer */}
          <div className="flex items-center gap-2">
            
            {/* Stats Row */}
            <div className="hidden md:flex items-center gap-2 bg-slate-100/80 p-1 rounded-2xl border border-slate-200">
              {/* Level Badge */}
              <div 
                onClick={() => handleNavClick('rewards')}
                className="flex items-center gap-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2.5 py-1 rounded-xl shadow-xs cursor-pointer hover:scale-105 transition-transform"
                title="Your Super Level"
              >
                <span className="text-[9px] font-black">LVL</span>
                <span className="text-xs font-extrabold">{level}</span>
              </div>

              {/* XP Value */}
              <div 
                onClick={() => handleNavClick('dashboard')}
                className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-xl shadow-2xs cursor-pointer hover:bg-blue-50 transition-colors"
                title="Dynamic XP Score"
              >
                <span className="text-[10px] font-bold text-blue-600">XP</span>
                <span className="text-xs font-black text-slate-700">{xp}</span>
              </div>

              {/* Star Value */}
              <div 
                onClick={() => handleNavClick('rewards')}
                className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-xl shadow-2xs cursor-pointer hover:bg-amber-50 transition-colors"
                title="Star Bank Tokens"
              >
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="text-xs font-black text-slate-700">{stars}</span>
              </div>

              {/* Streak */}
              <div className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-amber-400 text-white px-2 py-0.5 rounded-xl shadow-2xs" title="Streak Days">
                <Flame className="w-3 h-3 fill-current animate-pulse text-red-200" />
                <span className="text-xs font-black">{streak}d</span>
              </div>
            </div>

            {/* Country switch toggle */}
            <button
              onClick={() => setCountry(country === 'USA' ? 'India' : 'USA')}
              className="flex items-center gap-1 px-2 py-1 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black hover:bg-slate-100 transition-all shadow-2xs cursor-pointer"
              title="Change Target Audience Region & Currency"
            >
              <span>{country === 'USA' ? '🇺🇸' : '🇮🇳'}</span>
              <span className="hidden xl:inline text-slate-600">{country}</span>
            </button>

            {/* Sound toggler */}
            <button
              onClick={() => {
                playSynthSound('click');
                toggleSound();
              }}
              className="p-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors cursor-pointer"
              title={soundEnabled ? 'Mute magical soundscapes' : 'Unmute soundscapes'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-500" /> : <VolumeX className="w-4 h-4 text-rose-500" />}
            </button>

            {/* Active child avatar display */}
            <button
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-1 bg-gradient-to-r from-blue-500 to-purple-600 p-1 pr-2 rounded-2xl text-white font-black hover:opacity-95 transition-opacity shadow-sm border-2 border-white"
            >
              <span className="w-7 h-7 bg-white text-slate-800 rounded-xl flex items-center justify-center text-lg shadow-xs select-none">
                {avatar}
              </span>
              <span className="text-[10px] hidden sm:inline max-w-[70px] truncate">
                {childName.split(' ')[0]}
              </span>
            </button>

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="hidden sm:flex flex-col items-start bg-rose-50 hover:bg-rose-100 border border-rose-100 px-2.5 py-1 rounded-xl transition-colors"
                title={`Logged in as ${user?.role}`}
              >
                <span className="text-[9px] font-black text-rose-500 uppercase">Logout</span>
                <span className="text-[10px] font-black text-slate-700 max-w-[80px] truncate">{user?.name}</span>
              </button>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                className="hidden sm:block bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-xl text-[10px] font-black transition-colors"
              >
                Login 🔐
              </button>
            )}

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-slate-600 hover:text-blue-600 rounded-xl cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile dropdown drawer view */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t-2 border-blue-100 px-4 pt-2 pb-6 space-y-1 shadow-2xl rounded-b-3xl animate-fade-in">
          
          {/* Dynamic student info block */}
          <div className="flex items-center justify-around py-2.5 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl mb-3 text-center">
            <div>
              <span className="text-[9px] font-bold text-slate-400 block uppercase">Student Level</span>
              <span className="text-xs font-black text-purple-600">⭐ Level {level}</span>
            </div>
            <div className="border-x border-slate-200 px-4">
              <span className="text-[9px] font-bold text-slate-400 block uppercase">Star Coins</span>
              <span className="text-xs font-black text-amber-500">🌟 {stars}</span>
            </div>
            <div>
              <span className="text-[9px] font-bold text-slate-400 block uppercase">Active XP</span>
              <span className="text-xs font-black text-blue-600">{xp}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl font-bold text-xs text-left transition-all ${
                    isActive 
                      ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-500 shadow-xs' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${item.color} shrink-0`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              onClick={() => (isAuthenticated ? handleLogout() : handleNavClick('login'))}
              className="flex items-center gap-2 p-2.5 rounded-xl font-bold text-xs text-left text-slate-600 hover:bg-slate-50"
            >
              <span>🔐</span>
              <span>{isAuthenticated ? `Logout (${user?.role})` : 'Login / Signup'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
