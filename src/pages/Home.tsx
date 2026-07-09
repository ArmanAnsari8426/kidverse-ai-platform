import React from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { Gamepad2, BookOpen, Heart, ArrowRight, Star, ShieldCheck } from 'lucide-react';

export const Home: React.FC<{ setCurrentPage: (p: string) => void }> = ({ setCurrentPage }) => {
  const { allStories, addXP, level, childName, playSynthSound } = useKidVerse();

  const categories = [
    { title: 'AI Story Creator 📚', desc: 'Pick worlds & generate bedtime tales instantly', icon: '📖', color: 'bg-blue-500', link: 'stories' },
    { title: 'Brain Arcade 🎮', desc: 'Speed math, dinosaur card matching, and puzzles', icon: '🕹️', color: 'bg-purple-500', link: 'games' },
    { title: 'Block Coding 💻', desc: 'Drag logical script commands to guide Sparky', icon: '💻', color: 'bg-emerald-500', link: 'coding' },
    { title: 'Creativity Studio 🎨', desc: 'Paint with neon glow, place stickers & save art', icon: '🎨', color: 'bg-pink-500', link: 'creative' },
  ];

  const testimonials = [
    { quote: "The visual HTML sandbox is amazing. My 8-year-old has already built her first customized web page card!", parent: "Preeti M., Mother in Bangalore", avatar: "👩🏽‍💼" },
    { quote: "It is completely safe, ad-free, and the voice read narrator voice is exceptionally friendly and clear.", parent: "David S., Parent in California", avatar: "👨🏼‍💻" },
    { quote: "Sparky feels like a positive private mentor. Our elementary students are fully obsessed with streak flame challenges!", parent: "Mrs. Jenkins, Primary School Teacher", avatar: "👩🏻‍🏫" }
  ];

  const trustBadges = [
    '100% Kid-Safe & Filtered AI 🛡️',
    'Zero Advertisements Guaranteed 🚫',
    'USA COPPA Standards Compliant 🇺🇸',
    'India NEP Curriculum Aligned 🇮🇳'
  ];

  const handleStartAdventure = () => {
    playSynthSound('success');
    addXP(30, 'Commenced the Great KidVerse Journey!');
    setCurrentPage('games');
  };

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      
      {/* Hero Section: Extremely Magical Disney/Duolingo look */}
      <section className="relative pt-12 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-b-[60px] bg-gradient-to-b from-blue-100 via-purple-50/40 to-white border-b-4 border-blue-200">
        
        {/* Floating whimsical objects */}
        <div className="absolute top-8 left-6 text-5xl animate-float-slow pointer-events-none select-none">⭐</div>
        <div className="absolute top-28 right-12 text-6xl animate-float-reverse pointer-events-none select-none">☁️</div>
        <div className="absolute bottom-6 left-1/3 text-4xl animate-bounce pointer-events-none select-none">✨</div>
        <div className="absolute top-1/3 right-1/4 text-5xl animate-float-slow pointer-events-none select-none">🚀</div>
        <div className="absolute bottom-16 right-8 text-6xl animate-float-reverse pointer-events-none select-none">🦄</div>
        
        {/* Giant glowing magical background aura */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-tr from-yellow-200 via-pink-200 to-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none animate-spin-slow" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md border-2 border-amber-300 animate-pulse-glow select-none">
              <span className="text-amber-500 font-black text-xs uppercase tracking-widest">✨ Child-Safe AI Educational Startup</span>
              <span className="text-sm">🌟</span>
            </div>

            <h1 className="text-4xl sm:text-7xl font-black text-slate-800 leading-none font-['Fredoka'] tracking-tight">
              The AI World Where <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500">Kids Become Creators!</span>
            </h1>

            <p className="text-base sm:text-xl text-slate-600 font-bold max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Unlock magical customized bedtime stories, puzzle block coding tutorials, and high-speed learning game arcades. Strictly secure, ad-free, and loved by families globally!
            </p>

            {/* Magical pop buttons (Duolingo style) */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={handleStartAdventure}
                className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white font-black text-xl rounded-[25px] shadow-xl hover:scale-105 active:translate-y-1 transition-all flex items-center justify-center gap-2 group border-b-8 border-orange-600 cursor-pointer select-none"
              >
                <span>Start Adventure! 🎪</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  playSynthSound('click');
                  setCurrentPage('stories');
                }}
                className="w-full sm:w-auto px-8 py-5 bg-white text-blue-600 font-black text-lg rounded-[25px] shadow-md hover:bg-blue-50 active:translate-y-0.5 transition-all border-3 border-blue-200 flex items-center justify-center gap-2 cursor-pointer select-none"
              >
                <BookOpen className="w-5 h-5 text-blue-500" />
                <span>Write AI Tales 📖</span>
              </button>
            </div>

            {/* Simple micro statistics */}
            <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-black text-slate-500">
              <span className="flex items-center gap-1">⭐ 4.9/5 Parent Rating</span>
              <span className="flex items-center gap-1">🔥 45,000+ Active Kids</span>
              <span className="flex items-center gap-1">🛡️ Safe Whitelists Certified</span>
            </div>

          </div>

          {/* Right Mascot Cartoon Centre */}
          <div className="lg:col-span-5 relative flex justify-center items-center select-none">
            
            <div className="relative w-80 sm:w-[380px] h-80 sm:h-[380px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-[50px] shadow-2xl p-6 flex flex-col justify-between overflow-hidden border-4 border-white transform hover:scale-102 transition-transform duration-300">
              
              {/* Internal radial glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/25 rounded-full filter blur-2xl" />

              {/* Top mini status panel */}
              <div className="bg-white/95 backdrop-blur-xs p-3.5 rounded-2xl shadow-md flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🤖</span>
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 leading-none uppercase tracking-wider">Companion Guide</p>
                    <p className="text-xs font-black text-slate-800">Sparky AI is live!</p>
                  </div>
                </div>

                <span className="bg-emerald-400 text-slate-950 text-[9px] font-black px-2.5 py-0.5 rounded-md animate-pulse">
                  ONLINE
                </span>
              </div>

              {/* Animated floating robot mascot */}
              <div className="text-center py-2">
                <div className="text-[110px] sm:text-[130px] animate-float-slow filter drop-shadow-lg cursor-pointer">
                  🤖
                </div>
                <div className="text-white text-xs font-black bg-slate-950/40 px-4 py-1.5 rounded-full max-w-max mx-auto border border-white/10">
                  "Let's win Level {level} together!"
                </div>
              </div>

              {/* Bottom stats summary bar */}
              <div className="bg-slate-950/40 p-3 rounded-2xl text-white flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest leading-none">Current Student Profile</p>
                  <p className="text-xs font-black text-amber-300 mt-1">✨ {childName} (Active)</p>
                </div>

                <button
                  onClick={() => {
                    playSynthSound('success');
                    addXP(25, 'Mascot welcome boost');
                  }}
                  className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black rounded-xl transition-colors shadow-2xs cursor-pointer"
                >
                  Claim +25 XP!
                </button>
              </div>

            </div>

            {/* Side floating stickers */}
            <div className="absolute -left-8 top-1/4 bg-white p-3 rounded-2xl shadow-xl border-2 border-amber-200 animate-float-slow hidden sm:block">
              <span className="text-2xl block text-center">🍿</span>
              <span className="text-[9px] font-black text-slate-600 block">Fun Activities</span>
            </div>

            <div className="absolute -right-6 bottom-1/3 bg-white p-3 rounded-2xl shadow-xl border-2 border-pink-200 animate-float-reverse hidden sm:block">
              <span className="text-2xl block text-center">🦄</span>
              <span className="text-[9px] font-black text-slate-600 block">Magic Powers</span>
            </div>

          </div>

        </div>

      </section>

      {/* Trust Badges Grid Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {trustBadges.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 text-center border-2 border-slate-100 shadow-2xs">
              <span className="text-xs sm:text-sm font-black text-slate-800">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Games Arcade previews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 text-center sm:text-left">
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Gamepad2 className="w-6 h-6 text-purple-600 animate-spin-slow" />
              <h2 className="text-2xl sm:text-4xl font-black text-slate-800 font-['Fredoka']">
                Trending Learning Arcade Games
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-bold mt-1">
              Power up logical reasoning. Level up, earn stars, and unlock new stages!
            </p>
          </div>

          <button
            onClick={() => {
              playSynthSound('click');
              setCurrentPage('games');
            }}
            className="text-xs font-black text-purple-700 bg-purple-50 hover:bg-purple-100 px-5 py-3 rounded-2xl border border-purple-200 shadow-2xs cursor-pointer"
          >
            Launch Game Machines 🎮
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Game 1 */}
          <div className="bg-gradient-to-br from-blue-500 via-indigo-500 to-blue-600 rounded-[35px] p-6 text-white shadow-lg relative overflow-hidden group flex flex-col justify-between min-h-[240px]">
            <div className="absolute right-[-15px] bottom-[-15px] text-[100px] opacity-10 font-black">🚀</div>
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-3xl bg-white/20 p-2 rounded-xl">🚀</span>
                <span className="bg-white text-blue-700 text-[9px] font-black px-2.5 py-0.5 rounded-md uppercase shadow-xs">MATH</span>
              </div>
              <h3 className="text-xl font-black font-['Fredoka'] mb-1">Rocket Math Blitz</h3>
              <p className="text-xs text-blue-100 font-medium leading-relaxed">
                Solve addition speeds to charge spaceships and venture into planetary orbit!
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-black bg-black/20 px-2 py-0.5 rounded">★ +50 XP</span>
              <button 
                onClick={() => {
                  playSynthSound('click');
                  setCurrentPage('games');
                }}
                className="bg-white text-indigo-700 font-black text-xs px-4 py-2 rounded-xl hover:bg-slate-100 shadow-sm cursor-pointer"
              >
                Play Now
              </button>
            </div>
          </div>

          {/* Game 2 */}
          <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 rounded-[35px] p-6 text-white shadow-lg relative overflow-hidden group flex flex-col justify-between min-h-[240px]">
            <div className="absolute right-[-15px] bottom-[-15px] text-[100px] opacity-10 font-black">🦄</div>
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-3xl bg-white/20 p-2 rounded-xl">🦄</span>
                <span className="bg-white text-pink-700 text-[9px] font-black px-2.5 py-0.5 rounded-md uppercase shadow-xs">SPELLING</span>
              </div>
              <h3 className="text-xl font-black font-['Fredoka'] mb-1">Magical Letter Quest</h3>
              <p className="text-xs text-pink-100 font-medium leading-relaxed">
                Spells the positive happy words correctly to trigger dynamic star showers!
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-black bg-black/20 px-2 py-0.5 rounded">★ +60 XP</span>
              <button 
                onClick={() => {
                  playSynthSound('click');
                  setCurrentPage('games');
                }}
                className="bg-white text-pink-700 font-black text-xs px-4 py-2 rounded-xl hover:bg-slate-100 shadow-sm cursor-pointer"
              >
                Spell Now
              </button>
            </div>
          </div>

          {/* Game 3 */}
          <div className="bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 rounded-[35px] p-6 text-white shadow-lg relative overflow-hidden group flex flex-col justify-between min-h-[240px]">
            <div className="absolute right-[-15px] bottom-[-15px] text-[100px] opacity-10 font-black">💻</div>
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-3xl bg-white/20 p-2 rounded-xl">💻</span>
                <span className="bg-white text-emerald-700 text-[9px] font-black px-2.5 py-0.5 rounded-md uppercase shadow-xs">CODING</span>
              </div>
              <h3 className="text-xl font-black font-['Fredoka'] mb-1">Blocky Commands Bot</h3>
              <p className="text-xs text-emerald-50 font-medium leading-relaxed">
                Arrange logical coding commands to direct robotic sparky movements!
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-black bg-black/20 px-2 py-0.5 rounded">★ +100 XP</span>
              <button 
                onClick={() => {
                  playSynthSound('click');
                  setCurrentPage('coding');
                }}
                className="bg-white text-emerald-700 font-black text-xs px-4 py-2 rounded-xl hover:bg-slate-100 shadow-sm cursor-pointer"
              >
                Code Now
              </button>
            </div>
          </div>

        </div>

      </section>

      {/* Four pillars Category selection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="bg-blue-100 text-blue-800 text-xs font-black px-3.5 py-1 rounded-full uppercase">
            4 Pillers of Genius
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-800 font-['Fredoka'] mt-2 leading-tight">
            Explore KidVerse Core Zones
          </h2>
          <p className="text-xs text-slate-500 font-bold mt-1">Choose a learning category to unlock milestones</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <div
              key={index}
              onClick={() => {
                playSynthSound('click');
                setCurrentPage(cat.link);
              }}
              className="bg-white rounded-[30px] p-6 border-4 border-slate-100 hover:border-blue-400 shadow-xs hover:shadow-md cursor-pointer transition-all duration-300 text-center group flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className={`w-14 h-14 ${cat.color} text-white text-2xl rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform animate-float-slow`}>
                  {cat.icon}
                </div>

                <h3 className="font-black text-base text-slate-800 font-['Fredoka'] mb-1.5">{cat.title}</h3>
                <p className="text-xs text-slate-500 font-bold leading-relaxed">{cat.desc}</p>
              </div>

              <span className="mt-4 text-xs font-black text-blue-500 block group-hover:translate-x-1 transition-transform">
                Enter Room &rarr;
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* AI Storybook Preview Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-[45px] p-8 sm:p-12 border-4 border-purple-200 relative overflow-hidden">
          
          <div className="absolute top-4 right-4 bg-purple-600 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
            ✨ Gemini Powered
          </div>

          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-blue-600 animate-bounce" />
              <h3 className="text-2xl sm:text-3.5xl font-black text-slate-800 font-['Fredoka']">
                Personalized AI Bedtime Storyteller
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 font-bold leading-relaxed">
              Generate clean, safe, and grammatically beautiful children storybooks based on custom character names and powers. Turn active bedtime hours into delightful cognitive development!
            </p>

            <div className="bg-white rounded-3xl p-5 border-2 border-slate-200 shadow-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2 text-[9px] font-black text-slate-400 uppercase">
                <span>Featured Sandbox Preview Story</span>
                <span>👁️ 2,410 Reads</span>
              </div>
              <h4 className="font-black text-sm text-slate-800 mb-1">{allStories[0].title}</h4>
              <p className="text-xs text-slate-500 italic leading-relaxed">
                "{allStories[0].content[0]}..."
              </p>
            </div>

            <button
              onClick={() => {
                playSynthSound('click');
                setCurrentPage('stories');
              }}
              className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-xs rounded-xl hover:opacity-90 transition-opacity shadow-xs cursor-pointer"
            >
              Generate Custom AI Bedtime Story &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic levels & rewards showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-[45px] p-6 sm:p-10 text-slate-950 relative overflow-hidden shadow-md text-center space-y-6">
          <div className="absolute left-[-20px] top-[-20px] text-9xl opacity-5 font-black select-none">🏆</div>
          
          <span className="bg-slate-950 text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
            DUOLINGO INSPIRED ACHIEVEMENTS
          </span>
          
          <h2 className="text-3xl sm:text-5xl font-black font-['Fredoka'] leading-none">
            XP Multipliers, Daily Streaks & Printable Certificates
          </h2>

          <p className="text-xs sm:text-sm text-slate-900 font-bold max-w-xl mx-auto leading-relaxed">
            Every puzzle completed and artwork saved adds dynamic experience experience tokens directly into the student level bank. Print certified excel diplomas to display in class or home study chambers!
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <div className="bg-white/95 p-4 rounded-2xl text-center min-w-[110px] shadow-sm">
              <span className="text-3xl block">🔥</span>
              <span className="text-xs font-black block mt-1">5d Streak</span>
            </div>

            <div className="bg-white/95 p-4 rounded-2xl text-center min-w-[110px] shadow-sm">
              <span className="text-3xl block">💎</span>
              <span className="text-xs font-black block mt-1">Star Coins</span>
            </div>

            <div className="bg-white/95 p-4 rounded-2xl text-center min-w-[110px] shadow-sm">
              <span className="text-3xl block">🏆</span>
              <span className="text-xs font-black block mt-1">Badges</span>
            </div>

            <div className="bg-white/95 p-4 rounded-2xl text-center min-w-[110px] shadow-sm">
              <span className="text-3xl block">🎓</span>
              <span className="text-xs font-black block mt-1">NEP Seal</span>
            </div>
          </div>
        </div>
      </section>

      {/* Safe Parent Trust Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[35px] p-6 sm:p-10 border-4 border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-teal-600 font-bold text-xs bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              <ShieldCheck className="w-4 h-4" />
              <span>Certified Guardrails Monitor Active</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-slate-800 font-['Fredoka'] leading-tight">
              Complete Peace of Mind for Parents & Educators
            </h2>

            <p className="text-xs sm:text-sm text-slate-500 font-bold leading-relaxed">
              We safeguard generative queries strictly so that responses always remain educational and encouraging. Parents log in privately to regulate daily study screen limitations, switch profiles, and audit active timeline statements.
            </p>

            <button
              onClick={() => {
                playSynthSound('click');
                setCurrentPage('parent');
              }}
              className="px-5 py-3 bg-slate-950 hover:bg-slate-800 text-white font-black text-xs rounded-xl transition-colors shadow-2xs cursor-pointer inline-flex items-center gap-1"
            >
              <span>Manage Parent Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-5 bg-slate-50 p-5 rounded-3xl border border-slate-200/60 space-y-3.5 text-xs font-bold">
            <span className="text-[10px] font-black text-slate-400 block uppercase">Guardian Safeguards snaps</span>

            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs flex justify-between items-center">
              <span className="text-slate-700">Active Daily screen limit:</span>
              <span className="text-teal-600">30 mins standard</span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs flex justify-between items-center">
              <span className="text-slate-700">Third-party advertising:</span>
              <span className="text-emerald-600">0% Blocked</span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs flex justify-between items-center">
              <span className="text-slate-700">Target Global Curriculums:</span>
              <span className="text-blue-600">India + USA Standard</span>
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500 mx-auto mb-2" />
          <h2 className="text-2xl sm:text-4xl font-black text-slate-800 font-['Fredoka']">
            Loved by Families Worldwide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border-2 border-slate-100 shadow-2xs flex flex-col justify-between">
              
              <div>
                <div className="flex items-center gap-0.5 text-amber-400 mb-3">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>

                <p className="text-xs text-slate-600 italic leading-relaxed font-bold">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-slate-50 mt-4">
                <span className="text-2xl bg-slate-100 p-1 rounded-xl">👩‍👧</span>
                <span className="text-[11px] font-black text-slate-700">{item.parent}</span>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Membership invitation card banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-[40px] p-8 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left max-w-xl space-y-1">
            <span className="bg-black/25 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
              Affordable Subscriptions
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-['Fredoka']">
              Unlock Infinite Magic AI Generations
            </h3>
            <p className="text-xs text-emerald-100 font-bold">
              Always free to start. Optional upgrade packages adapted for families in both India (₹) and USA ($).
            </p>
          </div>

          <button
            onClick={() => {
              playSynthSound('click');
              setCurrentPage('pricing');
            }}
            className="px-6 py-3.5 bg-white text-emerald-800 font-black text-xs sm:text-sm rounded-xl hover:bg-slate-100 shadow-md shrink-0 cursor-pointer select-none"
          >
            See pricing metrics 💎
          </button>
        </div>
      </section>

    </div>
  );
};
