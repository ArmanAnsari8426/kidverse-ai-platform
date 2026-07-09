import React, { useEffect } from 'react';
import { useKidVerse } from '../context/KidVerseContext';

export const ConfettiOverlay: React.FC = () => {
  const { triggerConfettiFlag, clearConfetti } = useKidVerse();

  useEffect(() => {
    if (triggerConfettiFlag) {
      const timer = setTimeout(() => {
        clearConfetti();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [triggerConfettiFlag, clearConfetti]);

  if (!triggerConfettiFlag) return null;

  // Generate random animated confetti particles using basic React rendering to be completely cross-platform reliable
  const particles = Array.from({ length: 40 }).map((_, i) => {
    const symbols = ['⭐', '🎉', '🌟', '🚀', '🍬', '🦄', '🎈', '💖'];
    const symbol = symbols[i % symbols.length];
    const left = Math.random() * 100;
    const top = Math.random() * 20 - 10;
    const duration = 1.5 + Math.random() * 2;
    const size = 1.2 + Math.random() * 1.5;

    return {
      id: i,
      symbol,
      left,
      top,
      duration,
      size,
    };
  });

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-bounce"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            fontSize: `${p.size}rem`,
            animation: `floatReverse ${p.duration}s ease-out infinite`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        >
          {p.symbol}
        </div>
      ))}
      {/* Golden screen banner flash */}
      <div className="absolute inset-0 bg-gradient-to-tr from-amber-400/20 via-pink-400/10 to-blue-400/20 animate-pulse pointer-events-none" />
    </div>
  );
};
