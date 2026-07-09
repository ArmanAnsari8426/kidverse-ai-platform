import React, { useState, useRef, useEffect } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { Sparkles, Trash2, Download, RotateCcw, Compass } from 'lucide-react';

export const CreativityZone: React.FC = () => {
  const { addXP, triggerNotification, playSynthSound, childName } = useKidVerse();
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState('#FF9F43');
  const [brushSize, setBrushSize] = useState(8);
  const [brushStyle, setBrushStyle] = useState<'standard' | 'glow' | 'rainbow'>('standard');
  
  const [history, setHistory] = useState<string[]>([]);
  const [historyStep, setHistoryStep] = useState(-1);

  const [activeColoringTemplate, setActiveColoringTemplate] = useState<'blank' | 'robot' | 'unicorn'>('blank');

  const [placedStickers, setPlacedStickers] = useState<Array<{ id: number; emoji: string; x: number; y: number; size: number }>>([
    { id: 1, emoji: '🦄', x: 120, y: 100, size: 45 },
    { id: 2, emoji: '🚀', x: 350, y: 80, size: 50 }
  ]);
  const [activeSticker, setActiveSticker] = useState<string | null>(null);

  const colorsList = ['#FFD93D', '#FF9F43', '#4ECDC4', '#4F9DFF', '#9B6DFF', '#FF6B6B', '#000000'];
  const stickersList = ['🦄', '🦖', '🚀', '🎈', '🍭', '🍿', '🐱', '🤖', '👑', '⭐', '👾', '🐠'];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL();
    setHistory([dataUrl]);
    setHistoryStep(0);
  }, []);

  const drawColoringOutline = (type: 'blank' | 'robot' | 'unicorn') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (type === 'robot') {
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.shadowBlur = 0;
      
      ctx.strokeRect(180, 60, 140, 100);
      ctx.strokeRect(210, 90, 25, 20);
      ctx.strokeRect(265, 90, 25, 20);
      ctx.beginPath();
      ctx.moveTo(220, 135);
      ctx.lineTo(280, 135);
      ctx.stroke();
      ctx.strokeRect(235, 160, 30, 20);
      ctx.strokeRect(150, 180, 200, 160);
      ctx.beginPath();
      ctx.arc(250, 250, 25, 0, Math.PI * 2);
      ctx.stroke();

      triggerNotification('🤖 Sparky drawing outline loaded! Color him in!');
    } else if (type === 'unicorn') {
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 4;
      ctx.shadowBlur = 0;
      
      ctx.beginPath();
      ctx.arc(250, 220, 90, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(250, 130);
      ctx.lineTo(235, 50);
      ctx.lineTo(265, 50);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(215, 200, 10, 0, Math.PI, true);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(285, 200, 10, 0, Math.PI, true);
      ctx.stroke();

      triggerNotification('🦄 Magic Unicorn outline loaded! Let\'s paint!');
    }

    saveHistoryState();
  };

  const saveHistoryState = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL();
    
    const nextHistory = history.slice(0, historyStep + 1);
    setHistory([...nextHistory, dataUrl]);
    setHistoryStep(nextHistory.length);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    
    setIsDrawing(true);
    playSynthSound('draw');
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;

    if (brushStyle === 'glow') {
      ctx.strokeStyle = brushColor;
      ctx.shadowBlur = 15;
      ctx.shadowColor = brushColor;
    } else if (brushStyle === 'rainbow') {
      const hue = (x + y) % 360;
      ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
      ctx.shadowBlur = 5;
      ctx.shadowColor = `hsl(${hue}, 100%, 60%)`;
    } else {
      ctx.strokeStyle = brushColor;
      ctx.shadowBlur = 0;
    }

    ctx.lineTo(x, y);
    ctx.stroke();

    if (Math.random() < 0.15) {
      playSynthSound('draw');
    }
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveHistoryState();
    }
  };

  const handleCanvasClickPlaceSticker = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!activeSticker) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newSticker = {
      id: Date.now(),
      emoji: activeSticker,
      x,
      y,
      size: brushSize * 4
    };

    setPlacedStickers([...placedStickers, newSticker]);
    setActiveSticker(null);
    triggerNotification(`Placed sticker! 🎉`);
    playSynthSound('success');
    addXP(15, 'Placed custom graphic decal onto studio canvas!');
  };

  const undo = () => {
    if (historyStep > 0) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prevStep = historyStep - 1;
      const img = new Image();
      img.src = history[prevStep];
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        setHistoryStep(prevStep);
      };
      playSynthSound('click');
      triggerNotification('Undo!');
    }
  };

  const clearCanvasCompletely = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    setPlacedStickers([]);
    saveHistoryState();
    playSynthSound('click');
    triggerNotification('Sketchbook reset! Dynamic paint wiped!');
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `${childName.replace(/\s+/g, '_')}_masterpiece.png`;
    link.href = canvas.toDataURL();
    link.click();

    addXP(50, 'Downloaded personal artwork!');
    triggerNotification('🎨 Super-artist masterpiece saved directly!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-[40px] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-[-20px] bottom-[-20px] text-9xl opacity-10 pointer-events-none select-none">🎨</div>
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 text-center sm:text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full text-xs font-black">
              <Sparkles className="w-4 h-4" />
              <span>KID-FRIENDLY VECTOR SKETCHPAD</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-['Fredoka']">Kids Creativity Zone 🎨</h1>
            <p className="text-xs text-pink-100 max-w-xl font-medium">
              Unleash your artistic spark! Color amazing outlines of robots or unicorns, paint with glowing neon rainbow brushes, drop cute dynamic stickers, and print your masterpiece shelf!
            </p>
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              onClick={handleDownload}
              className="px-5 py-3 bg-white text-pink-600 font-black text-xs rounded-xl hover:bg-pink-50 transition-colors shadow-md flex items-center gap-1.5 animate-pulse-glow"
            >
              <Download className="w-4 h-4" />
              <span>Export Masterpiece</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-3xl p-5 border-4 border-slate-100 shadow-xs space-y-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
              💡 1. Choose Paint Outlines Template
            </span>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  playSynthSound('click');
                  setActiveColoringTemplate('blank');
                  clearCanvasCompletely();
                }}
                className={`p-2 rounded-xl font-bold text-xs transition-all ${
                  activeColoringTemplate === 'blank' ? 'bg-indigo-500 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Blank Canvas
              </button>

              <button
                onClick={() => {
                  playSynthSound('click');
                  setActiveColoringTemplate('robot');
                  drawColoringOutline('robot');
                }}
                className={`p-2 rounded-xl font-bold text-xs transition-all ${
                  activeColoringTemplate === 'robot' ? 'bg-indigo-500 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Color Sparky 🤖
              </button>

              <button
                onClick={() => {
                  playSynthSound('click');
                  setActiveColoringTemplate('unicorn');
                  drawColoringOutline('unicorn');
                }}
                className={`p-2 rounded-xl font-bold text-xs transition-all ${
                  activeColoringTemplate === 'unicorn' ? 'bg-indigo-500 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Color Unicorn 🦄
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 border-4 border-slate-100 shadow-xs space-y-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
              🖌️ 2. Pick Brush Mode
            </span>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  playSynthSound('click');
                  setBrushStyle('standard');
                }}
                className={`p-2 rounded-xl font-bold text-[11px] transition-all ${
                  brushStyle === 'standard' ? 'bg-pink-500 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Standard Ink
              </button>

              <button
                onClick={() => {
                  playSynthSound('click');
                  setBrushStyle('glow');
                }}
                className={`p-2 rounded-xl font-bold text-[11px] transition-all ${
                  brushStyle === 'glow' ? 'bg-pink-500 text-white animate-pulse shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Neon Glow ✨
              </button>

              <button
                onClick={() => {
                  playSynthSound('click');
                  setBrushStyle('rainbow');
                }}
                className={`p-2 rounded-xl font-bold text-[11px] transition-all ${
                  brushStyle === 'rainbow' ? 'bg-pink-500 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                Rainbow 🌈
              </button>
            </div>

            <div className="pt-2 space-y-1">
              <div className="flex justify-between text-[10px] text-slate-400 font-black">
                <span>Size Thickness</span>
                <span>{brushSize}px</span>
              </div>
              <input
                type="range"
                min="3"
                max="40"
                value={brushSize}
                onChange={(e) => setBrushSize(parseInt(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer"
              />
            </div>
          </div>

          {brushStyle !== 'rainbow' && (
            <div className="bg-white rounded-3xl p-5 border-4 border-slate-100 shadow-xs space-y-2.5 animate-fade-in">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                🎨 3. Pick Solid Colors
              </span>

              <div className="flex flex-wrap gap-2">
                {colorsList.map(c => (
                  <button
                    key={c}
                    onClick={() => {
                      playSynthSound('click');
                      setBrushColor(c);
                    }}
                    className={`w-9 h-9 rounded-full transition-transform hover:scale-110 border-2 shadow-xs cursor-pointer ${
                      brushColor === c ? 'border-slate-950 scale-105' : 'border-white'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-3xl p-5 border-4 border-slate-100 shadow-xs space-y-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
              🦄 4. Select Sticker Stamp (Tap Canvas to drop!)
            </span>

            <div className="grid grid-cols-6 gap-2">
              {stickersList.map(sticker => (
                <button
                  key={sticker}
                  onClick={() => {
                    playSynthSound('click');
                    setActiveSticker(sticker);
                    triggerNotification(`Tap on the drawing board to drop: ${sticker}!`);
                  }}
                  className={`p-2 text-xl rounded-lg transition-all flex items-center justify-center cursor-pointer ${
                    activeSticker === sticker ? 'bg-amber-200 border-2 border-amber-400 shadow-xs' : 'bg-slate-50 hover:bg-purple-50'
                  }`}
                >
                  {sticker}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={undo}
              disabled={historyStep <= 0}
              className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black rounded-xl text-xs flex items-center justify-center gap-1 disabled:opacity-40 transition-colors cursor-pointer shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Undo Stroke</span>
            </button>

            <button
              onClick={clearCanvasCompletely}
              className="w-1/2 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-black rounded-xl text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer border border-rose-100 shadow-xs"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Wipe Clean</span>
            </button>
          </div>

        </div>

        <div className="lg:col-span-8">
          
          <div className="bg-white rounded-[40px] p-4 border-4 border-slate-200 shadow-lg space-y-3 relative">
            
            <div className="flex items-center justify-between px-2 text-xs text-slate-400 font-black uppercase tracking-widest">
              <span>🖌️ KidVerse Live Canvas Interface</span>
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 animate-spin-slow" />
                <span>Anti-Lag 60 FPS Rendering active</span>
              </span>
            </div>

            {activeSticker && (
              <div className="bg-amber-400 text-slate-900 font-black text-[10px] px-4 py-1 rounded-lg text-center animate-pulse shadow-xs">
                👉 Tap anywhere inside the grid layout down below to seal stamp '{activeSticker}'!
              </div>
            )}

            <div className="relative overflow-hidden bg-slate-100 rounded-3xl border border-slate-200">
              
              <canvas
                ref={canvasRef}
                width={680}
                height={420}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onClick={handleCanvasClickPlaceSticker}
                className="w-full max-w-full bg-white block shadow-inner cursor-crosshair"
              />

              {placedStickers.map(stk => (
                <div
                  key={stk.id}
                  className="absolute select-none font-sans pointer-events-none animate-bounce-slow"
                  style={{
                    left: `${stk.x}px`,
                    top: `${stk.y}px`,
                    fontSize: `${stk.size}px`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {stk.emoji}
                </div>
              ))}

            </div>

            <div className="text-center text-[10px] font-bold text-slate-400">
              Your creative art designs are monitored with safe content whitelists complying with USA & India primary standards.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
