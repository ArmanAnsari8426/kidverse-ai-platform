import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { GAMES_LIST, Game } from '../data/mockContent';
import { ShieldCheck, RefreshCw } from 'lucide-react';

export const GamesArcade: React.FC<{ setCurrentPage: (p: string) => void }> = ({ setCurrentPage }) => {
  const { addXP, triggerNotification, playSynthSound, unlockedLevels, unlockGameLevel } = useKidVerse();
  
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [gameScore, setGameScore] = useState<number>(0);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);

  // 1. Rocket Math Blitz
  const [mathNum1, setMathNum1] = useState(7);
  const [mathNum2, setMathNum2] = useState(6);
  const [mathInput, setMathInput] = useState('');
  const [rocketFuel, setRocketFuel] = useState(35);

  // 2. Magical Letter Quest (Spelling Bubbles)
  const spellingWordsList = ['ROBOT', 'STAR', 'MAGIC', 'ANGEL', 'GIGGLE'];
  const [spellingWordIdx, setSpellingWordIdx] = useState(0);
  const [spellingInput, setSpellingInput] = useState('');
  const bubbleLetters = ['A', 'B', 'C', 'D', 'E', 'G', 'I', 'L', 'M', 'O', 'R', 'S', 'T'];

  // 3. Dino Card Match
  const [cards, setCards] = useState([
    { id: 0, icon: '🦖', flipped: false, matched: false },
    { id: 1, icon: '🦄', flipped: false, matched: false },
    { id: 2, icon: '🤖', flipped: false, matched: false },
    { id: 3, icon: '🦖', flipped: false, matched: false },
    { id: 4, icon: '🦄', flipped: false, matched: false },
    { id: 5, icon: '🤖', flipped: false, matched: false },
  ]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  // 4. Galaxy Puzzle Jigsaw (Constellation Orbit aligner)
  const [puzzleStars, setPuzzleStars] = useState<Array<{ id: number; active: boolean; name: string }>>([
    { id: 1, active: false, name: 'Sirius' },
    { id: 2, active: true, name: 'Polaris' },
    { id: 3, active: false, name: 'Vega' },
    { id: 4, active: false, name: 'Rigel' },
    { id: 5, active: true, name: 'Altair' },
    { id: 6, active: false, name: 'Capella' }
  ]);

  const launchGame = (game: Game) => {
    playSynthSound('click');
    if (game.category === 'coding') {
      setCurrentPage('coding');
      return;
    }
    setActiveGameId(game.id);
    setGameScore(0);
    setSelectedLevel(1);

    if (game.category === 'math') {
      setRocketFuel(35);
      generateMathQuestion(1);
    } else if (game.category === 'spelling') {
      setSpellingWordIdx(0);
      setSpellingInput('');
    } else if (game.category === 'memory') {
      resetMemoryDeck();
    } else if (game.category === 'puzzle') {
      setPuzzleStars([
        { id: 1, active: false, name: 'Sirius' },
        { id: 2, active: true, name: 'Polaris' },
        { id: 3, active: false, name: 'Vega' },
        { id: 4, active: false, name: 'Rigel' },
        { id: 5, active: true, name: 'Altair' },
        { id: 6, active: false, name: 'Capella' }
      ]);
    }
    triggerNotification(`🎮 Sparky loaded ${game.title}! Double XP enabled!`);
  };

  const generateMathQuestion = (lvl: number) => {
    const range = lvl * 5;
    setMathNum1(Math.floor(Math.random() * range) + 3);
    setMathNum2(Math.floor(Math.random() * range) + 2);
    setMathInput('');
  };

  const handleMathSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correctAns = mathNum1 + mathNum2;
    if (parseInt(mathInput) === correctAns) {
      playSynthSound('success');
      setGameScore(prev => prev + 20);
      setRocketFuel(prev => Math.min(100, prev + 20));
      triggerNotification('🚀 Rocket boosters powered up by 20%!');
      
      if (rocketFuel >= 80) {
        addXP(80, `Mastered Rocket Math Blitz at Level ${selectedLevel}!`);
        unlockGameLevel('game-math-1');
        setRocketFuel(30);
        triggerNotification('🎉 Amazing! Spaceship launched into outer galaxy!');
      }
      generateMathQuestion(selectedLevel);
    } else {
      playSynthSound('fail');
      setRocketFuel(prev => Math.max(10, prev - 15));
      triggerNotification('❌ Incorrect! Engines require recalculated energy!');
    }
  };

  const handleBubbleLetterClick = (letter: string) => {
    playSynthSound('sparkle');
    const targetWord = spellingWordsList[spellingWordIdx];
    const nextInput = spellingInput + letter;
    
    if (targetWord.startsWith(nextInput)) {
      setSpellingInput(nextInput);
      if (nextInput === targetWord) {
        playSynthSound('success');
        setGameScore(prev => prev + 25);
        triggerNotification(`🎉 Spelled "${targetWord}" correctly!`);
        
        if (spellingWordIdx + 1 < spellingWordsList.length) {
          setSpellingWordIdx(prev => prev + 1);
          setSpellingInput('');
        } else {
          addXP(90, 'Finished spelling bubble tournament!');
          unlockGameLevel('game-spell-1');
          setSpellingWordIdx(0);
          setSpellingInput('');
        }
      }
    } else {
      playSynthSound('fail');
      triggerNotification(`💥 Bubble pop incorrect! Try matching "${targetWord}" letters!`);
      setSpellingInput('');
    }
  };

  const resetMemoryDeck = () => {
    const items = ['🦖', '🦄', '🤖', '🦖', '🦄', '🤖'].sort(() => Math.random() - 0.5);
    setCards(items.map((icon, idx) => ({
      id: idx,
      icon,
      matched: false,
      flipped: false
    })));
    setFlippedIndices([]);
  };

  const handleMemoryCardClick = (idx: number) => {
    if (flippedIndices.length === 2) return;
    if (cards[idx].flipped || cards[idx].matched) return;

    playSynthSound('click');
    const updated = [...cards];
    updated[idx].flipped = true;
    setCards(updated);

    const newFlipped = [...flippedIndices, idx];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const first = newFlipped[0];
      const second = newFlipped[1];

      if (cards[first].icon === cards[second].icon) {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => i === first || i === second ? { ...c, matched: true } : c));
          setFlippedIndices([]);
          setGameScore(prev => prev + 30);
          playSynthSound('success');
          
          const allMatched = updated.every(c => c.matched || c.id === first || c.id === second);
          if (allMatched) {
            addXP(80, 'Matched all Dinosaur cards!');
            unlockGameLevel('game-mem-1');
            resetMemoryDeck();
          }
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => i === first || i === second ? { ...c, flipped: false } : c));
          setFlippedIndices([]);
          playSynthSound('fail');
        }, 1000);
      }
    }
  };

  const handleStarToggle = (id: number) => {
    playSynthSound('draw');
    setPuzzleStars(prev => prev.map(star => star.id === id ? { ...star, active: !star.active } : star));
    
    setTimeout(() => {
      const allActive = puzzleStars.every(s => s.id === id ? !s.active : s.active);
      if (allActive) {
        playSynthSound('success');
        addXP(100, 'Aligned all Space Star Constellations!');
        unlockGameLevel('game-puz-1');
        triggerNotification('🎉 Superb! Space constellation sparkles yellow!');
      }
    }, 200);
  };

  const activeGame = GAMES_LIST.find(g => g.id === activeGameId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 rounded-[40px] p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-[-20px] bottom-[-20px] text-9xl opacity-10 pointer-events-none select-none">🎮</div>
        <div className="space-y-2 text-center sm:text-left relative z-10">
          <div className="inline-flex items-center gap-2 bg-black/30 px-4 py-1.5 rounded-full text-xs font-black">
            <span>🎮</span>
            <span>DISNEY & DUOLINGO GAMIFIED ARCADE MACHINE</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black font-['Fredoka'] leading-none tracking-tight">
            Learning Arcade Arcana 🕹️
          </h1>
          <p className="text-xs sm:text-sm text-purple-100 max-w-xl font-bold leading-relaxed">
            Burst alphabet bubbles to spell magic words, calculate equations to launch rockets, and align star constellations! Fun, addictive, and ad-free learning.
          </p>
        </div>
      </div>

      {activeGame ? (
        <div className="bg-slate-900 rounded-[40px] p-6 sm:p-8 text-white border-8 border-purple-400 shadow-2xl animate-fade-in flex flex-col justify-between min-h-[540px]">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl bg-slate-800 p-2.5 rounded-2xl">{activeGame.icon}</span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black font-['Fredoka']">{activeGame.title}</h2>
                  <span className="bg-purple-600 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase">
                    Level {selectedLevel}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Type: {activeGame.category} | Target: 10 yr old students</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-800">
              <div className="text-center">
                <span className="text-[9px] font-black text-slate-500 block uppercase">Score Points</span>
                <span className="text-xs font-black text-amber-400">⭐ {gameScore}</span>
              </div>
              <div className="text-center border-l border-slate-800 pl-4">
                <span className="text-[9px] font-black text-slate-500 block uppercase">Unlock Stage</span>
                <span className="text-xs font-black text-purple-400">Level {unlockedLevels[activeGame.id] || 1}</span>
              </div>

              <button
                onClick={() => {
                  playSynthSound('click');
                  setActiveGameId(null);
                }}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-rose-400 rounded-xl transition-colors ml-2 cursor-pointer font-black text-xs"
              >
                Exit ❌
              </button>
            </div>
          </div>

          <div className="my-6 bg-slate-950 rounded-3xl p-6 flex flex-col justify-center items-center min-h-[300px] relative border border-slate-800">
            
            {activeGame.category === 'math' && (
              <div className="max-w-md w-full text-center space-y-6 animate-fade-in">
                
                <div className="flex justify-center gap-2">
                  {[1, 2, 3].map(lvlNum => {
                    const maxUnlocked = unlockedLevels['game-math-1'] || 1;
                    const isLocked = lvlNum > maxUnlocked;
                    return (
                      <button
                        key={lvlNum}
                        disabled={isLocked}
                        onClick={() => {
                          playSynthSound('click');
                          setSelectedLevel(lvlNum);
                          generateMathQuestion(lvlNum);
                        }}
                        className={`px-3 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          selectedLevel === lvlNum
                            ? 'bg-blue-500 text-white shadow-xs'
                            : isLocked 
                            ? 'bg-slate-900 text-slate-600 cursor-not-allowed opacity-40' 
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                        }`}
                      >
                        {isLocked ? `🔒 Level ${lvlNum}` : `Level ${lvlNum}`}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-slate-400 font-bold">Add the equations to boost the spaceship thruster fuels status!</p>
                
                <div className="w-full bg-slate-900 p-4 rounded-2xl border border-slate-800 relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 h-2 bg-gradient-to-r from-blue-50 to-emerald-400 transition-all duration-500" style={{ width: `${rocketFuel}%` }} />
                  
                  <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
                    <span>Thruster Charge Status</span>
                    <span className="text-emerald-400 font-black">{rocketFuel}% Boosted</span>
                  </div>

                  <div className="text-4xl sm:text-5xl font-black font-['Fredoka'] text-amber-400 tracking-widest animate-bounce my-2">
                    <span>{mathNum1}</span>
                    <span className="text-white mx-2">+</span>
                    <span>{mathNum2}</span>
                    <span className="text-white mx-2">=</span>
                    <span className="bg-slate-950 text-white px-3 py-0.5 rounded border-2 border-slate-800">{mathInput || '?'}</span>
                  </div>
                </div>

                <form onSubmit={handleMathSubmit} className="flex gap-2 max-w-xs mx-auto">
                  <input
                    type="number"
                    required
                    value={mathInput}
                    onChange={(e) => setMathInput(e.target.value)}
                    placeholder="Type calculation"
                    className="w-2/3 bg-slate-900 border-2 border-slate-700 rounded-xl py-2 px-3 text-center font-bold focus:outline-hidden focus:border-blue-500 text-white text-sm"
                  />
                  <button
                    type="submit"
                    className="w-1/3 bg-blue-500 hover:bg-blue-600 text-white font-black rounded-xl transition-all text-xs cursor-pointer"
                  >
                    Launch 🚀
                  </button>
                </form>
              </div>
            )}

            {activeGame.category === 'spelling' && (
              <div className="max-w-md w-full text-center space-y-6 animate-fade-in">
                <p className="text-xs text-slate-400 font-bold">POP alphabet bubbles in correct order to spell the secret word!</p>

                <div className="bg-purple-950/60 p-5 rounded-3xl border border-purple-800">
                  <div className="flex justify-between text-[9px] font-black text-purple-300 mb-1">
                    <span>Target Word {spellingWordIdx + 1} of {spellingWordsList.length}</span>
                    <span>SPARKY AI APPROVED</span>
                  </div>

                  <div className="text-2xl font-black text-pink-300 tracking-widest bg-slate-900 p-2.5 rounded-xl">
                    {spellingWordsList[spellingWordIdx]}
                  </div>

                  <div className="mt-3 text-xs font-black text-slate-200">
                    Current input: <span className="text-emerald-400 underline decoration-wavy decoration-emerald-400 pl-1 font-mono tracking-widest text-sm">{spellingInput || '___'}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[9px] font-black text-slate-500 uppercase block">Tap falling alphabet bubbles below:</span>
                  <div className="flex flex-wrap justify-center gap-2 max-w-xs mx-auto">
                    {bubbleLetters.map((letter, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleBubbleLetterClick(letter)}
                        className="w-10 h-10 bg-gradient-to-tr from-pink-400 via-purple-400 to-blue-400 hover:from-pink-500 hover:to-blue-500 text-white font-black text-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform active:scale-95 border border-white cursor-pointer animate-bounce-slow select-none"
                      >
                        {letter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeGame.category === 'memory' && (
              <div className="max-w-sm w-full text-center space-y-4 animate-fade-in">
                <p className="text-xs text-slate-400 font-bold">Match cute prehistoric cartoon dinosaur card deck pairs!</p>
                
                <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
                  {cards.map((card, idx) => (
                    <button
                      key={card.id}
                      onClick={() => handleMemoryCardClick(idx)}
                      className={`h-20 rounded-2xl text-3xl flex items-center justify-center transition-all transform active:scale-95 cursor-pointer ${
                        card.flipped || card.matched 
                          ? 'bg-gradient-to-tr from-amber-300 to-orange-400 text-slate-950 scale-100 border-2 border-white shadow-md font-sans' 
                          : 'bg-slate-800 text-slate-800 hover:bg-slate-700 border border-slate-700'
                      }`}
                    >
                      {card.flipped || card.matched ? card.icon : '🦖'}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    playSynthSound('click');
                    resetMemoryDeck();
                  }}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white mt-2 cursor-pointer font-black"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Reshuffle Card Deck</span>
                </button>
              </div>
            )}

            {activeGame.category === 'puzzle' && (
              <div className="max-w-md w-full text-center space-y-6 animate-fade-in">
                <p className="text-xs text-slate-400 font-bold">Align the Star constellation grid. Tap mismatched stars to toggle them to active glowing status!</p>
                
                <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto bg-slate-900 p-4 rounded-3xl border-2 border-indigo-900">
                  {puzzleStars.map(star => (
                    <button
                      key={star.id}
                      onClick={() => handleStarToggle(star.id)}
                      className={`p-3 rounded-2xl flex flex-col items-center justify-center transition-all transform active:scale-95 cursor-pointer border-2 ${
                        star.active
                          ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md scale-105'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      <span className="text-2xl animate-pulse">{star.active ? '★' : '☆'}</span>
                      <span className="text-[9px] font-bold uppercase mt-1">{star.name}</span>
                    </button>
                  ))}
                </div>

                <div className="text-[10px] text-slate-400 font-bold">
                  Challenge status: <span className="text-amber-400 font-black">Connect all 6 stars to unseal galactic constellation rewards!</span>
                </div>
              </div>
            )}

          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>School safe COPPA certified</span>
            </span>

            <button
              onClick={() => {
                playSynthSound('click');
                setActiveGameId(null);
              }}
              className="text-xs text-slate-300 hover:underline font-black cursor-pointer"
            >
              &larr; Exit Arcade Machine
            </button>
          </div>

        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GAMES_LIST.map((game) => {
            const maxLvl = unlockedLevels[game.id] || 1;
            
            return (
              <div
                key={game.id}
                className="bg-white rounded-[35px] p-6 border-4 border-slate-100 hover:border-purple-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 bg-gradient-to-tr ${game.bgGradient} text-white rounded-2xl flex items-center justify-center text-2xl shadow-md group-hover:rotate-6 transition-transform duration-300 select-none`}>
                      {game.icon}
                    </div>

                    <div className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                      <span className="text-[9px] font-black text-slate-500 uppercase">{game.category}</span>
                    </div>
                  </div>

                  <h3 className="font-black text-lg text-slate-800 mb-1 font-['Fredoka']">{game.title}</h3>
                  <p className="text-xs text-slate-500 font-bold leading-relaxed line-clamp-2">{game.description}</p>

                  <div className="mt-4 flex items-center gap-1 bg-purple-50 px-2.5 py-1 rounded-xl w-max">
                    <span className="text-xs">🏆</span>
                    <span className="text-[10px] font-black text-purple-700">
                      Current Max Level: {maxLvl}
                    </span>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-black text-amber-500">
                    <span>⭐</span>
                    <span>+{game.rewardXP} XP</span>
                  </div>

                  <button
                    onClick={() => launchGame(game)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl transition-all shadow-2xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>Launch Game</span>
                    <span>&rarr;</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
