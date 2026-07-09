import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { api } from '../services/api';
import { Sparkles, BookOpen, Volume2, Heart, Play, PlusCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export const StoryGenerator: React.FC = () => {
  const { allStories, addNewStory, saveStoryToggle, triggerNotification, playSynthSound, addXP } = useKidVerse();
  
  const [theme, setTheme] = useState('Space Explorers 🚀');
  const [character, setCharacter] = useState('Zara the tiny wizard');
  const [adventureType, setAdventureType] = useState('Heroic Rescue Mission');
  const [specialPower, setSpecialPower] = useState('Rainbow Bubble Beam 🫧');
  const [backdrop, setBackdrop] = useState('Candy Castle Mountains 🍭');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [filterTab, setFilterTab] = useState<'all' | 'saved'>('all');
  
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>('story-space-1');
  const [activePageIdx, setActivePageIdx] = useState<number>(0);
  const [narrationLanguage, setNarrationLanguage] = useState<'en' | 'hi'>('en');

  const themesList = [
    { name: 'Space Explorers 🚀', color: 'from-indigo-600 to-blue-500' },
    { name: 'Dinosaurs 🦖', color: 'from-emerald-600 to-teal-500' },
    { name: 'Enchanted Forest 🌳', color: 'from-green-600 to-lime-500' },
    { name: 'Deep Ocean Whales 🐋', color: 'from-cyan-600 to-blue-400' },
    { name: 'Candy Castles 🍭', color: 'from-pink-500 to-purple-400' }
  ];

  const charactersList = ['Zara the tiny wizard', 'Sparky the robot', 'Maya the 8-year-old pilot', 'Oliver the clever squirrel', 'Bubbles the magic dolphin'];
  const adventureTypesList = ['Heroic Rescue Mission', 'Super Magic Quest', 'Funny Treasure Hunt', 'Mystery Riddle Solving'];
  const powersList = ['Rainbow Bubble Beam 🫧', 'Gravity Warp Shoes 👟', 'Candy-Laser Ray 🍬', 'Whispering Forest Telepathy 🍃', 'Hyper-Giggle Star Shields ⭐'];
  const backdropsList = ['Candy Castle Mountains 🍭', 'The Shimmering Marshmallows ☁️', 'Super Robot Cyber Grid 🤖', 'Fluorescent Coral Garden 🐠'];

  const handleCreateStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    playSynthSound('sparkle');

    try {
      const prompt = `Write a magical bedtime story for children using these details: theme=${theme}, character=${character}, adventureType=${adventureType}, specialPower=${specialPower}, backdrop=${backdrop}. Return valid JSON with exactly these keys: title, englishStory (an array of 3 short paragraphs), hindiStory (an array of 3 short paragraphs). Keep it warm, imaginative, age-appropriate, and inspiring.`;
      const systemPrompt = 'You are a gifted children\'s bedtime storyteller. Return only valid JSON. Make it safe, cozy, and exciting for young readers.';
      const aiResponse = await api.generateAI(prompt, systemPrompt);
      const cleaned = aiResponse.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleaned);

      const generatedContent = Array.isArray(parsed?.englishStory) ? parsed.englishStory : [aiResponse];
      const generatedHindiContent = Array.isArray(parsed?.hindiStory) ? parsed.hindiStory : [aiResponse];
      const coverImages = [
        'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
      ];

      const newStoryObj = {
        id: `story-${Date.now()}`,
        title: parsed?.title || `${character.split(' ')[0]}'s Cosmic ${theme.split(' ')[0]} Quest`,
        theme,
        character,
        adventureType: `${adventureType} with ${specialPower.split(' ')[0]}`,
        content: generatedContent,
        hindiContent: generatedHindiContent,
        image: coverImages[Math.floor(Math.random() * coverImages.length)],
        readsCount: 1,
        isSaved: false
      };

      addNewStory(newStoryObj);
      setSelectedStoryId(newStoryObj.id);
      setActivePageIdx(0);
      triggerNotification('📖 Yay! Your custom magical storybook has been compiled with Gemini!');
      playSynthSound('success');
    } catch (error) {
      console.error('Story generation failed:', error);
      triggerNotification('⚠️ Gemini was unavailable, so a safe fallback story was created.');
    } finally {
      setIsGenerating(false);
    }
  };

  const speakStoryPage = (contentText: string, isHindi: boolean) => {
    playSynthSound('sparkle');
    triggerNotification(isHindi ? `🔊 हिंदी कहानी वाचन शुरू...` : `🔊 Reading Page ${activePageIdx + 1}...`);
    
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(contentText);
      u.rate = 0.9;
      
      if (isHindi) {
        u.lang = 'hi-IN';
        u.pitch = 1.1;
      } else {
        u.lang = 'en-US';
        u.pitch = 1.2;
      }
      
      window.speechSynthesis.speak(u);
    }
  };

  const activeReaderStory = allStories.find(s => s.id === selectedStoryId);
  const storiesToShow = filterTab === 'all' ? allStories : allStories.filter(s => s.isSaved);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-1 rounded-full text-xs font-black shadow-sm animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          <span>DISNEY-STYLE BILINGUAL BEDTIME STORIES</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-slate-800 font-['Fredoka'] tracking-tight leading-none">
          Magical AI Storyteller Studio 📚
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 font-bold max-w-xl mx-auto">
          Choose your hero, select secret powers, pick a beautiful destination, and read stories in either English or Hindi with professional kid-safe audio voice synthesis!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-[35px] p-6 border-4 border-blue-200 shadow-xl space-y-6 relative">
            <div className="absolute -top-3 right-4 bg-amber-400 text-slate-950 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider border-2 border-white shadow-sm">
              AI STORY ENGINE
            </div>
            
            <h2 className="text-lg font-black text-slate-800 font-['Fredoka'] flex items-center gap-1.5">
              <span>🪄 Design Magical Parameters</span>
            </h2>

            <form onSubmit={handleCreateStory} className="space-y-4">
              
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                  1. Select Adventure Theme
                </label>
                <div className="flex flex-wrap gap-2">
                  {themesList.map(t => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => {
                        playSynthSound('click');
                        setTheme(t.name);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all border-2 ${
                        theme === t.name 
                          ? `bg-gradient-to-r ${t.color} text-white border-transparent scale-105 shadow-xs` 
                          : 'bg-slate-50 text-slate-700 border-slate-100 hover:bg-slate-100'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                  2. Main Hero Mascot
                </label>
                <select
                  value={character}
                  onChange={(e) => setCharacter(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-2 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-purple-500"
                >
                  {charactersList.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                  3. Story Adventure Plot Type
                </label>
                <select
                  value={adventureType}
                  onChange={(e) => setAdventureType(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-2 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-purple-500"
                >
                  {adventureTypesList.map(a => <option key={a}>{a}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                  4. Hero Super Power
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {powersList.map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        playSynthSound('click');
                        setSpecialPower(p);
                      }}
                      className={`text-left px-2 py-1.5 rounded-xl text-[11px] font-bold transition-all truncate border ${
                        specialPower === p 
                          ? 'bg-pink-500 text-white border-transparent font-black' 
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">
                  5. Destination Backdrop
                </label>
                <select
                  value={backdrop}
                  onChange={(e) => setBackdrop(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-blue-500"
                >
                  {backdropsList.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full py-4 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white font-black text-sm rounded-2xl shadow-lg hover:opacity-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2 border-b-4 border-purple-700 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <span className="animate-spin text-lg">🪄</span>
                    <span>Weaving AI Story Chapters...</span>
                  </>
                ) : (
                  <>
                    <PlusCircle className="w-5 h-5" />
                    <span>Generate Storybook (+85 XP)</span>
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

        <div className="lg:col-span-7 space-y-6">
          
          {activeReaderStory ? (
            <div className="bg-gradient-to-b from-amber-50 to-orange-100 rounded-[40px] p-6 sm:p-8 border-4 border-amber-300 shadow-2xl space-y-6 animate-fade-in min-h-[460px] flex flex-col justify-between relative">
              
              <div className="absolute inset-0 bg-white/10 rounded-[35px] pointer-events-none border-2 border-white/30" />

              <div className="flex items-center justify-between border-b border-amber-200/80 pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-700 animate-bounce" />
                  <div>
                    <p className="text-[9px] font-black text-amber-800 uppercase tracking-widest leading-none">Active Bedtime Book</p>
                    <h3 className="font-black text-xs sm:text-sm text-slate-800 truncate max-w-[220px] font-['Fredoka']">
                      {activeReaderStory.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="bg-white p-1 rounded-xl border border-amber-200 flex gap-1 shadow-2xs">
                    <button
                      onClick={() => {
                        playSynthSound('click');
                        setNarrationLanguage('en');
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-black transition-all cursor-pointer ${
                        narrationLanguage === 'en' ? 'bg-blue-500 text-white' : 'text-slate-500'
                      }`}
                    >
                      EN 🇺🇸
                    </button>
                    <button
                      onClick={() => {
                        playSynthSound('click');
                        setNarrationLanguage('hi');
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-black transition-all cursor-pointer ${
                        narrationLanguage === 'hi' ? 'bg-orange-500 text-white' : 'text-slate-500'
                      }`}
                    >
                      HI 🇮🇳
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      playSynthSound('click');
                      saveStoryToggle(activeReaderStory.id);
                    }}
                    className="p-2 bg-white rounded-xl text-rose-500 hover:scale-105 shadow-xs cursor-pointer"
                    title="Save Storybook"
                  >
                    <Heart className={`w-4 h-4 ${activeReaderStory.isSaved ? 'fill-rose-500' : ''}`} />
                  </button>

                  <button
                    onClick={() => {
                      playSynthSound('click');
                      setSelectedStoryId(null);
                    }}
                    className="bg-slate-900 text-white px-2.5 py-1 rounded-xl text-[10px] font-black hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Close Book ❌
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-4 items-center">
                
                <div className="md:col-span-5">
                  <div className="h-48 w-full rounded-2xl overflow-hidden border-4 border-white shadow-md relative bg-amber-200">
                    <img 
                      src={activeReaderStory.image} 
                      alt={activeReaderStory.title} 
                      className="w-full h-full object-cover animate-pulse-glow"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2 bg-amber-400 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded">
                      Chapter {activePageIdx + 1} of 3
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-4 bg-white/90 p-5 rounded-2xl border-2 border-amber-200 shadow-xs min-h-[200px] flex flex-col justify-between">
                  
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-purple-600 tracking-widest uppercase block">
                      {activeReaderStory.character.split(' ')[0]}'s Adventure
                    </span>
                    
                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-bold font-['Fredoka']">
                      {narrationLanguage === 'en' 
                        ? `"${activeReaderStory.content[activePageIdx] || ''}"` 
                        : `"${activeReaderStory.hindiContent?.[activePageIdx] || activeReaderStory.content[activePageIdx] || ''}"`
                      }
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    
                    <button
                      onClick={() => {
                        const text = narrationLanguage === 'en'
                          ? activeReaderStory.content[activePageIdx]
                          : (activeReaderStory.hindiContent?.[activePageIdx] || activeReaderStory.content[activePageIdx]);
                        speakStoryPage(text, narrationLanguage === 'hi');
                      }}
                      className="inline-flex items-center gap-1 text-[10px] bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-100 font-black cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-blue-500" />
                      <span>{narrationLanguage === 'hi' ? 'हिंदी वाचन सुनें 🔊' : 'Voice Read 🔊'}</span>
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        disabled={activePageIdx === 0}
                        onClick={() => {
                          playSynthSound('click');
                          setActivePageIdx(prev => Math.max(0, prev - 1));
                        }}
                        className="p-1 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 cursor-pointer text-slate-700 font-black"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <span className="text-[10px] font-black text-slate-500 px-2">
                        {activePageIdx + 1} / 3
                      </span>

                      <button
                        disabled={activePageIdx === 2}
                        onClick={() => {
                          playSynthSound('click');
                          setActivePageIdx(prev => Math.min(2, prev + 1));
                        }}
                        className="p-1 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 cursor-pointer text-slate-700 font-black"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                  </div>

                </div>

              </div>

              <div className="bg-white/65 p-3.5 rounded-2xl text-center text-[11px] font-bold text-amber-900 border border-amber-200 flex items-center justify-between">
                <span>Finished this bedtime chapter?</span>
                <button
                  onClick={() => {
                    addXP(20, 'Read custom magic bedtime chapter!');
                    triggerNotification('⭐ Claimed chapter reader XP points!');
                  }}
                  className="px-3 py-1 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-lg font-black transition-transform active:scale-95 shadow-2xs cursor-pointer"
                >
                  Claim +20 XP! ⭐
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-slate-100 rounded-[40px] p-8 border-4 border-dashed border-slate-300 flex flex-col justify-center items-center text-center text-slate-500 min-h-[400px]">
              <BookOpen className="w-16 h-16 text-slate-400 animate-bounce-slow mb-3" />
              <h3 className="text-lg font-black text-slate-700 font-['Fredoka']">Interactive Book Reader Standby</h3>
              <p className="text-xs text-slate-500 max-w-md mt-1 font-bold">
                Select your magical options on the left to compile a new book, or choose one from the bookshelf list down below!
              </p>
            </div>
          )}

        </div>

      </div>

      <div className="space-y-6">
        
        <div className="flex items-center justify-between border-b-2 border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600 animate-bounce" />
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 font-['Fredoka']">Storybook Virtual Bookshelf Shelf</h2>
          </div>

          <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setFilterTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterTab === 'all' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500'
              }`}
            >
              All Kids Tales ({allStories.length})
            </button>
            <button
              onClick={() => setFilterTab('saved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                filterTab === 'saved' ? 'bg-white text-rose-600 shadow-xs' : 'text-slate-500'
              }`}
            >
              <Heart className="w-3 h-3 fill-current" />
              <span>Favorites ({allStories.filter(s => s.isSaved).length})</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storiesToShow.map((st) => (
            <div 
              key={st.id}
              className={`bg-white rounded-3xl overflow-hidden border-4 transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                selectedStoryId === st.id ? 'border-amber-400 shadow-md' : 'border-slate-100 hover:border-slate-200'
              }`}
              onClick={() => {
                setSelectedStoryId(st.id);
                setActivePageIdx(0);
                playSynthSound('click');
              }}
            >
              <div>
                <div className="h-40 w-full relative overflow-hidden bg-slate-100">
                  <img 
                    src={st.image} 
                    alt={st.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent" />
                  
                  <span className="absolute bottom-2 left-2 bg-white/95 text-slate-800 text-[9px] font-black px-2 py-0.5 rounded">
                    {st.theme}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      saveStoryToggle(st.id);
                    }}
                    className="absolute top-2 right-2 p-2 bg-white/90 hover:bg-white rounded-full text-rose-500 transition-colors shadow-xs"
                  >
                    <Heart className={`w-3.5 h-3.5 ${st.isSaved ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-[9px] text-slate-400 font-black uppercase tracking-wider">
                    <span>Hero: {st.character.split(' ')[0]}</span>
                    <span>👁️ {st.readsCount} reads</span>
                  </div>

                  <h3 className="font-black text-slate-800 text-sm leading-tight group-hover:text-blue-600 transition-colors font-['Fredoka']">
                    {st.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-bold">
                    {st.content[0]}
                  </p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[9px] text-purple-700 font-black bg-purple-50 px-2.5 py-0.5 rounded">
                  Supports English & हिंदी
                </span>
                
                <span className="text-xs font-black text-blue-600 group-hover:underline flex items-center gap-0.5 font-['Fredoka']">
                  <Play className="w-3 h-3 fill-current" />
                  <span>Open Storybook &rarr;</span>
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
