import React from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { Sparkles } from 'lucide-react';

export const NotificationBanner: React.FC = () => {
  const { recentNotification } = useKidVerse();

  if (!recentNotification) return null;

  return (
    <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
      <div className="bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white font-black px-6 py-3 rounded-full shadow-2xl border-4 border-white flex items-center gap-2 max-w-sm sm:max-w-md mx-auto text-center">
        <Sparkles className="w-5 h-5 animate-spin-slow shrink-0 fill-white" />
        <span className="text-sm tracking-wide">{recentNotification}</span>
        <span className="text-lg">🚀</span>
      </div>
    </div>
  );
};
