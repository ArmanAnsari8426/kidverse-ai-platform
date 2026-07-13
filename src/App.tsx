import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { KidVerseProvider } from './context/KidVerseContext';
import { AuthProvider, useAuth, type UserRole } from './context/AuthContext';
import { Header } from './components/Header';
import { SparkyChatWidget } from './components/SparkyChatWidget';
import { ConfettiOverlay } from './components/ConfettiOverlay';
import { NotificationBanner } from './components/NotificationBanner';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { StoryGenerator } from './pages/StoryGenerator';
import { GamesArcade } from './pages/GamesArcade';
import { CodingWorkspace } from './pages/CodingWorkspace';
import { CreativityZone } from './pages/CreativityZone';
import { RewardsBadges } from './pages/RewardsBadges';
import { ParentDashboard } from './pages/ParentDashboard';
import { AdminPanel } from './pages/AdminPanel';
import { PricingPage } from './pages/PricingPage';
import { BlogView } from './pages/BlogView';
import { LoginSignup } from './pages/LoginSignup';
import { UserDashboard } from './pages/UserDashboard';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const { isAuthenticated, hasRole } = useAuth();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const protectedView = (roles: UserRole[], view: React.ReactNode) => {
    if (!isAuthenticated) return <LoginSignup setCurrentPage={setCurrentPage} />;
    if (!hasRole(roles)) {
      return (
        <div className="max-w-xl mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-[35px] p-8 border-4 border-rose-100 shadow-xl">
            <span className="text-5xl block mb-3">🔒</span>
            <h1 className="text-3xl font-black text-slate-800 font-['Fredoka']">Protected Dashboard</h1>
            <p className="text-sm text-slate-500 font-bold mt-2">
              Is dashboard ke liye correct role se login karna zaroori hai.
            </p>
            <button
              onClick={() => setCurrentPage('login')}
              className="mt-6 px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black"
            >
              Login with another account
            </button>
          </div>
        </div>
      );
    }
    return view;
  };

  const renderCurrentView = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'stories':
        return <StoryGenerator />;
      case 'games':
        return <GamesArcade setCurrentPage={setCurrentPage} />;
      case 'coding':
        return <CodingWorkspace />;
      case 'creative':
        return <CreativityZone />;
      case 'rewards':
        return <RewardsBadges setCurrentPage={setCurrentPage} />;
      case 'parent':
        return protectedView(['parent', 'teacher', 'admin'], <ParentDashboard />);
      case 'admin':
        return protectedView(['admin'], <AdminPanel />);
      case 'pricing':
        return <PricingPage />;
      case 'blog':
        return <BlogView />;
      case 'login':
        return <LoginSignup setCurrentPage={setCurrentPage} />;
      case 'dashboard':
        return protectedView(['kid', 'parent', 'teacher', 'admin'], <UserDashboard setCurrentPage={setCurrentPage} />);
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-amber-300 selection:text-slate-900 relative bg-[#f0f7ff]">
      
      {/* Dynamic cartoon floating circles */}
      <div className="absolute top-1/4 left-5 w-64 h-64 bg-purple-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float-slow pointer-events-none" />
      <div className="absolute top-2/3 right-5 w-72 h-72 bg-blue-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float-reverse pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-yellow-100/20 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse pointer-events-none" />

      <div className="flex-1 flex flex-col relative z-10">
        
        {/* Navigation Bar */}
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

        {/* Global Toast Alert Notifier */}
        <NotificationBanner />

        {/* Page view area */}
        <main className="flex-1 animate-fade-in transition-opacity duration-300">
          {renderCurrentView()}
        </main>

        {/* Sparky Mascot Chat helper */}
        <SparkyChatWidget setCurrentPage={setCurrentPage} />

        {/* Rainbow Confetti Celebrator */}
        <ConfettiOverlay />

      </div>

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />

    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <KidVerseProvider>
        <AppContent />
        <Analytics />
      </KidVerseProvider>
    </AuthProvider>
  );
}
