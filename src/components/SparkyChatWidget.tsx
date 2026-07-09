import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { api } from '../services/api';
import { X, Send, Sparkles, Volume2, Sparkle } from 'lucide-react';

export const SparkyChatWidget: React.FC<{ setCurrentPage: (p: string) => void }> = ({ setCurrentPage }) => {
  const { childName, addXP, triggerNotification, playSynthSound } = useKidVerse();
  
  const [isOpen, setIsOpen] = useState(false);
  const [mascotMood, setMascotMood] = useState<'happy' | 'excited' | 'thinking' | 'explaining' | 'success'>('happy');
  
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string; mood: string }>>([
    { 
      sender: 'bot', 
      text: `Hi ${childName.split(' ')[0]}! I'm Sparky the AI Robot! 🤖 I can create customized science facts, suggest games, or give you secret rewards! Ask me anything!`,
      mood: 'happy'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    "🚀 Give me a Space Science fact!",
    "🦖 Tell a dinosaur riddle!",
    "💻 How do kids build web pages?",
    "🎁 Claim secret mascot points!",
    "🧸 Suggest a fun drawing theme"
  ];

  const moodsList = {
    happy: { emoji: '🤖', label: 'Happy Sparky', color: 'bg-blue-500' },
    excited: { emoji: '🎉', label: 'Excited Bot!', color: 'bg-pink-500' },
    thinking: { emoji: '💭', label: 'Thinking Deeply...', color: 'bg-purple-500 animate-pulse' },
    explaining: { emoji: '💡', label: 'Genius Sparky!', color: 'bg-amber-500' },
    success: { emoji: '🌟', label: 'Mega Star Robot', color: 'bg-emerald-500' }
  };

  const handleSend = async (userMsg: string) => {
    const trimmed = userMsg.trim();
    if (!trimmed) return;

    playSynthSound('click');
    setMessages((prev) => [...prev, { sender: 'user' as const, text: trimmed, mood: 'happy' }]);
    setInputVal('');
    setIsTyping(true);
    setMascotMood('thinking');

    const lower = trimmed.toLowerCase();
    let botReply = "Wow, that query sparkles! Keep asking Sparky things to build your super-brain! 🌟";
    let detectedMood: 'happy' | 'excited' | 'thinking' | 'explaining' | 'success' = 'explaining';

    if (lower.includes('point') || lower.includes('secret') || lower.includes('reward') || lower.includes('xp')) {
      addXP(30, 'Sparky AI Mascot secret code trigger');
      botReply = "Hooray! You found the hidden Sparky passcode! I have safely deposited +30 XP into your student status vault right now! 🔥 Keep up the spectacular work!";
      detectedMood = 'success';
      playSynthSound('success');
    } else {
      try {
        const systemPrompt = 'You are Sparky, a cheerful AI helper for children. Be warm, encouraging, short, and safe. Use easy words and add one fun idea when helpful. Keep replies under 90 words.';
        const aiReply = await api.generateAI(trimmed, systemPrompt);
        botReply = aiReply || botReply;
        detectedMood = 'explaining';
        playSynthSound('sparkle');
      } catch (error) {
        console.error('Sparky AI request failed:', error);
        botReply = "I’m still learning, but I’m here to help with safe and fun ideas! 🌈";
        detectedMood = 'happy';
        playSynthSound('sparkle');
      }
    }

    setMessages((prev) => [...prev, { sender: 'bot', text: botReply, mood: detectedMood }]);
    setMascotMood(detectedMood);
    setIsTyping(false);
  };

  const simulateSpeech = (text: string) => {
    playSynthSound('sparkle');
    triggerNotification("🔊 Synthesizing Sparky Voice...");
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.25;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {!isOpen && (
        <button
          onClick={() => {
            playSynthSound('click');
            setIsOpen(true);
            setMascotMood('excited');
          }}
          className="relative group flex items-center gap-2.5 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 p-3.5 sm:pr-6 rounded-full text-white font-bold shadow-2xl hover:scale-110 transition-all duration-300 border-4 border-white animate-float-slow select-none cursor-pointer"
        >
          <div className="absolute -top-2 -right-2 bg-amber-400 text-slate-950 w-6 h-6 rounded-full text-xs flex items-center justify-center font-black border-2 border-white animate-pulse shadow-sm">
            💡
          </div>
          
          <div className="w-11 h-11 bg-white rounded-full shadow-inner flex items-center justify-center text-3xl">
            🤖
          </div>
          
          <div className="hidden sm:block text-left">
            <p className="text-[10px] text-blue-100 font-black uppercase tracking-widest leading-none">Your Safe AI Partner</p>
            <p className="text-base font-black tracking-wide">Ask Sparky AI</p>
          </div>
        </button>
      )}

      {isOpen && (
        <div className="w-[340px] sm:w-[380px] bg-white rounded-[35px] shadow-2xl border-4 border-purple-400 overflow-hidden flex flex-col h-[510px] animate-fade-in">
          
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-3xl border-2 border-white shadow-md transition-colors duration-300 ${moodsList[mascotMood].color}`}>
                {moodsList[mascotMood].emoji}
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-black text-base leading-tight font-['Fredoka']">Sparky AI Helper</h3>
                  <span className="bg-emerald-400 text-slate-950 text-[9px] font-black px-2 py-0.2 rounded-md animate-pulse">
                    COPPA SAFE
                  </span>
                </div>
                <p className="text-[10px] text-blue-100 font-medium">Mood: {moodsList[mascotMood].label}</p>
              </div>
            </div>

            <button 
              onClick={() => {
                playSynthSound('click');
                setIsOpen(false);
              }}
              className="p-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 px-3 py-2 text-[10px] text-slate-700 border-b border-amber-100 flex items-center justify-between font-bold">
            <span className="flex items-center gap-1 text-amber-800">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              <span>India & USA School-Safe Protocol Active</span>
            </span>
            <span className="text-emerald-600">✓ Certified Ad-Free</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50 scrollbar-thin">
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                {m.sender === 'bot' && (
                  <div className="text-2xl bg-white w-8 h-8 rounded-full shadow-2xs flex items-center justify-center shrink-0 border border-slate-100">
                    🤖
                  </div>
                )}
                <div 
                  className={`relative p-3 rounded-2xl text-xs leading-relaxed max-w-[80%] shadow-xs ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none font-bold'
                      : 'bg-white text-slate-800 border-2 border-slate-100 rounded-tl-none font-extrabold'
                  }`}
                >
                  <p>{m.text}</p>
                  
                  {m.sender === 'bot' && (
                    <div className="flex items-center justify-end gap-2 mt-2 pt-1 border-t border-slate-100/60">
                      <button
                        onClick={() => simulateSpeech(m.text)}
                        className="inline-flex items-center gap-1 text-[9px] text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-0.5 rounded-md"
                        title="Speak custom child-optimized text voice"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>Voice Read</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-2 items-center text-slate-400 text-[10px] italic px-2">
                <span>🤖 Sparky is assembling logic stars</span>
                <span className="flex gap-0.5 animate-pulse">
                  <span>•</span><span>•</span><span>•</span>
                </span>
              </div>
            )}
          </div>

          <div className="p-2 bg-white border-t border-slate-100 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none">
            {quickPrompts.map((pt, i) => (
              <button
                key={i}
                onClick={() => handleSend(pt)}
                className="inline-flex items-center gap-1 text-[10px] bg-purple-50 text-purple-700 font-black px-3 py-1.5 rounded-xl hover:bg-purple-100 transition-colors shrink-0 border border-purple-100 cursor-pointer"
              >
                <Sparkle className="w-3 h-3 text-purple-500" />
                <span>{pt}</span>
              </button>
            ))}
          </div>

          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(inputVal); }}
            className="p-3 bg-slate-100 border-t border-slate-200 flex gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Write a magic request here..."
              className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-hidden focus:border-purple-500 font-black text-slate-800 placeholder-slate-400"
            />
            
            <button
              type="submit"
              disabled={!inputVal.trim()}
              className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-3.5 py-2 rounded-xl font-black hover:opacity-90 disabled:opacity-40 transition-opacity flex items-center justify-center shadow-xs cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="bg-slate-900 py-2 px-4 text-center text-[10px] font-bold text-slate-400 flex justify-between items-center">
            <span>Need help coding or math?</span>
            <button 
              type="button"
              onClick={() => {
                playSynthSound('click');
                setIsOpen(false);
                setCurrentPage('coding');
              }}
              className="text-amber-400 underline hover:text-amber-300 cursor-pointer font-black"
            >
              Try Coding Lessons 💻
            </button>
          </div>

        </div>
      )}
    </div>
  );
};
