import React, { useEffect, useRef, useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { useAuth } from '../context/AuthContext';
import {
  Award,
  BookOpen,
  ChevronDown,
  Code2,
  FileText,
  Gamepad2,
  Globe2,
  LogOut,
  Menu,
  Palette,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  Star,
  UserRound,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const primaryNav = [
  { id: 'stories', label: 'Stories', icon: BookOpen },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'coding', label: 'Coding', icon: Code2 },
  { id: 'creative', label: 'Create', icon: Palette },
];

const exploreNav = [
  { id: 'rewards', label: 'Rewards', description: 'Track badges and progress', icon: Award },
  { id: 'parent', label: 'For parents', description: 'Insights and child safety', icon: ShieldCheck },
  { id: 'pricing', label: 'Plans', description: 'Choose the right plan', icon: Sparkles },
  { id: 'blog', label: 'Learning blog', description: 'Ideas and helpful guides', icon: FileText },
  { id: 'admin', label: 'Admin', description: 'Platform management', icon: ShieldAlert },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const { isAuthenticated, logout } = useAuth();
  const { xp, stars, level, soundEnabled, toggleSound, country, setCountry, avatar, childName, playSynthSound } = useKidVerse();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(event.target as Node)) setExploreOpen(false);
    };
    document.addEventListener('mousedown', closeOnOutsideClick);
    return () => document.removeEventListener('mousedown', closeOnOutsideClick);
  }, []);

  const handleNavClick = (id: string) => {
    playSynthSound('click');
    setCurrentPage(id);
    setMobileMenuOpen(false);
    setExploreOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    playSynthSound('click');
    await logout();
    setCurrentPage('home');
    setMobileMenuOpen(false);
  };

  const isExploreActive = exploreNav.some((item) => item.id === currentPage);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.18)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 items-center gap-2.5 rounded-xl outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          aria-label="KidVerse home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-lg font-extrabold leading-none tracking-tight text-slate-900">KidVerse</span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Learn. Make. Grow.</span>
          </span>
        </button>

        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {primaryNav.map(({ id, label, icon: Icon }) => {
            const active = currentPage === id;
            return (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'}`}
              >
                {label}
              </button>
            );
          })}
          <div ref={exploreRef} className="relative">
            <button
              onClick={() => setExploreOpen((open) => !open)}
              aria-expanded={exploreOpen}
              className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${isExploreActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'}`}
            >
              Explore <ChevronDown className={`h-4 w-4 transition-transform ${exploreOpen ? 'rotate-180' : ''}`} />
            </button>
            {exploreOpen && (
              <div className="absolute left-0 top-[calc(100%+10px)] w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                {exploreNav.map(({ id, label, description, icon: Icon }) => (
                  <button key={id} onClick={() => handleNavClick(id)} className="flex w-full items-center gap-3 rounded-lg p-3 text-left hover:bg-slate-50">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-600"><Icon className="h-4 w-4" /></span>
                    <span><span className="block text-sm font-bold text-slate-800">{label}</span><span className="block text-xs text-slate-500">{description}</span></span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center divide-x divide-slate-200 rounded-lg border border-slate-200 bg-slate-50/70 md:flex">
            <button onClick={() => handleNavClick('rewards')} className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-white" title="Your progress">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {level} <span className="text-slate-300">·</span> {xp} XP
            </button>
            <button onClick={() => handleNavClick('rewards')} className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-white" title="Stars collected">
              <Award className="h-3.5 w-3.5 text-violet-500" /> {stars}
            </button>
          </div>

          <button onClick={() => setCountry(country === 'USA' ? 'India' : 'USA')} className="hidden rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 sm:block" title={`Region: ${country}`} aria-label="Change region">
            <Globe2 className="h-4.5 w-4.5" />
          </button>
          <button onClick={() => { playSynthSound('click'); toggleSound(); }} className="hidden rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 sm:block" title={soundEnabled ? 'Mute sound' : 'Enable sound'} aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}>
            {soundEnabled ? <Volume2 className="h-[18px] w-[18px]" /> : <VolumeX className="h-[18px] w-[18px]" />}
          </button>

          {isAuthenticated ? (
            <button onClick={() => handleNavClick('dashboard')} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white py-1.5 pl-1.5 pr-2.5 text-sm font-bold text-slate-700 shadow-sm transition-colors hover:border-indigo-200 hover:bg-indigo-50">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-indigo-100 text-sm">{avatar}</span>
              <span className="hidden max-w-20 truncate xl:block">{childName.split(' ')[0]}</span>
            </button>
          ) : (
            <button onClick={() => handleNavClick('login')} className="hidden rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-sm shadow-indigo-200 transition-colors hover:bg-indigo-700 sm:block">Get started</button>
          )}

          <button onClick={() => setMobileMenuOpen((open) => !open)} className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden" aria-expanded={mobileMenuOpen} aria-label="Toggle navigation menu">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-2">
              {[...primaryNav, ...exploreNav].map(({ id, label, icon: Icon }) => {
                const active = currentPage === id;
                return <button key={id} onClick={() => handleNavClick(id)} className={`flex items-center gap-2.5 rounded-lg border px-3 py-3 text-left text-sm font-semibold ${active ? 'border-indigo-200 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}><Icon className="h-4 w-4" />{label}</button>;
              })}
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
              <button onClick={() => setCountry(country === 'USA' ? 'India' : 'USA')} className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-600"><Globe2 className="h-4 w-4" /> {country}</button>
              <button onClick={() => { playSynthSound('click'); toggleSound(); }} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-600">{soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}</button>
              {isAuthenticated ? <button onClick={handleLogout} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white"><LogOut className="h-4 w-4" /> Sign out</button> : <button onClick={() => handleNavClick('login')} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white"><UserRound className="h-4 w-4" /> Get started</button>}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
