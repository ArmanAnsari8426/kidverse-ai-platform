import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { useAuth, type UserRole } from '../context/AuthContext';
import { ArrowRight, KeyRound, Lock, Mail, ShieldCheck, User } from 'lucide-react';

export const LoginSignup: React.FC<{ setCurrentPage: (p: string) => void }> = ({ setCurrentPage }) => {
  const { setChildName, setAvatar, triggerNotification, recordActivity, playSynthSound } = useKidVerse();
  const { signIn, signUp, kidLogin, adminLogin, resetPassword } = useAuth();

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [role, setRole] = useState<UserRole>('kid');
  const [name, setName] = useState('Aarav Leo');
  const [email, setEmail] = useState('parent@family.com');
  const [password, setPassword] = useState('Kidverse@123');
  const [pin, setPin] = useState('1234');
  const [avatarChoice, setAvatarChoice] = useState('🦄');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const destinationByRole: Record<UserRole, string> = {
    kid: 'dashboard',
    parent: 'parent',
    teacher: 'parent',
    admin: 'admin',
  };

  const roleLabels: Array<{ role: UserRole; label: string; icon: string }> = [
    { role: 'kid', label: 'Kid PIN', icon: '🦄' },
    { role: 'parent', label: 'Parent', icon: '🛡️' },
    { role: 'teacher', label: 'Teacher', icon: '👩‍🏫' },
    { role: 'admin', label: 'Admin', icon: '👮' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let authUser;
      if (role === 'kid') {
        authUser = await kidLogin(name, pin, avatarChoice);
        setChildName(authUser.name);
        setAvatar(authUser.avatar);
      } else if (role === 'admin') {
        authUser = await adminLogin(email, password);
      } else if (authMode === 'signup') {
        authUser = await signUp(name, email, password, role);
      } else {
        authUser = await signIn(email, password, role);
      }

      playSynthSound('success');
      triggerNotification(`🔐 Welcome ${authUser.name}! MongoDB connected. ${authUser.role} dashboard unlocked.`);
      recordActivity({
        type: 'profile',
        title: `${authUser.role} login successful`,
        description: `${authUser.name} authenticated via MongoDB backend.`,
        xp: 0,
        area: 'Auth System',
      });
      setCurrentPage(destinationByRole[authUser.role]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed. Check credentials.');
      playSynthSound('fail');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setError('');
    try {
      await resetPassword(email);
      triggerNotification('Password reset request sent.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Password reset failed.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white rounded-[40px] p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-[-20px] bottom-[-20px] text-9xl opacity-10">🔐</div>
        <span className="bg-white/20 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
          MongoDB + JWT Real Auth
        </span>
        <h1 className="text-4xl font-black font-['Fredoka'] leading-tight mt-4">Secure KidVerse Auth System</h1>
        <p className="text-sm text-blue-100 font-bold mt-3 leading-relaxed">
          Real-time MongoDB authentication with JWT tokens. All data stored in MongoDB Atlas database. Role-based dashboards for kids, parents, teachers, and admins.
        </p>
        <div className="mt-6 space-y-3 text-xs font-black">
          <div className="bg-white/15 p-3 rounded-2xl">Kid demo: Aarav Leo / PIN 1234</div>
          <div className="bg-white/15 p-3 rounded-2xl">Parent demo: parent@family.com / Kidverse@123</div>
          <div className="bg-white/15 p-3 rounded-2xl">Admin demo: admin@kidverse.ai / Admin@12345</div>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white rounded-[40px] p-6 sm:p-8 border-4 border-blue-100 shadow-xl space-y-6">
        <div className="text-center space-y-1">
          <div className="w-14 h-14 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto shadow-xs">🚀</div>
          <h2 className="text-3xl font-black text-slate-800 font-['Fredoka']">
            {authMode === 'login' ? 'Login to KidVerse AI' : 'Create Account'}
          </h2>
          <p className="text-xs text-slate-500 font-bold">Connected to MongoDB Atlas real-time database.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 p-2 rounded-3xl border border-slate-100">
          {roleLabels.map((item) => (
            <button
              key={item.role}
              type="button"
              onClick={() => {
                setRole(item.role);
                setError('');
                if (item.role === 'admin') { setEmail('admin@kidverse.ai'); setPassword('Admin@12345'); }
                else if (item.role === 'parent') { setEmail('parent@family.com'); setPassword('Kidverse@123'); }
              }}
              className={`p-3 rounded-2xl text-xs font-black transition-all ${role === item.role ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-blue-50'}`}
            >
              <span className="text-xl block">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {role !== 'kid' && role !== 'admin' && (
          <div className="flex justify-center gap-2 bg-slate-100 p-1 rounded-2xl max-w-xs mx-auto">
            <button type="button" onClick={() => setAuthMode('login')} className={`px-5 py-2 rounded-xl text-xs font-black ${authMode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}>Login</button>
            <button type="button" onClick={() => setAuthMode('signup')} className={`px-5 py-2 rounded-xl text-xs font-black ${authMode === 'signup' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}>Signup</button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {role === 'kid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Kid Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold focus:outline-hidden focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">4 Digit Magic PIN</label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={pin} maxLength={4} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold focus:outline-hidden focus:border-blue-500" />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Avatar</label>
                <div className="flex gap-2 flex-wrap">
                  {['🦄', '🦁', '🤖', '🚀', '🐱', '🦊'].map((av) => (
                    <button key={av} type="button" onClick={() => setAvatarChoice(av)} className={`w-12 h-12 rounded-2xl text-2xl border-2 ${avatarChoice === av ? 'bg-amber-300 border-slate-900' : 'bg-slate-50 border-slate-100'}`}>{av}</button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {authMode === 'signup' && role !== 'admin' && (
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold focus:outline-hidden focus:border-teal-500" />
                  </div>
                </div>
              )}
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold focus:outline-hidden focus:border-teal-500" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold focus:outline-hidden focus:border-teal-500" />
                </div>
              </div>
            </div>
          )}

          {error && <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-3 text-xs font-black">{error}</div>}

          <button disabled={loading} type="submit" className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-black text-sm shadow-md hover:opacity-95 disabled:opacity-50 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>{loading ? 'Connecting to MongoDB...' : role === 'kid' ? 'Enter KidVerse with Magic PIN' : authMode === 'signup' && role !== 'admin' ? 'Create Account' : 'Login Securely'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {role !== 'kid' && role !== 'admin' && (
          <button type="button" onClick={handleReset} className="block mx-auto text-xs font-black text-blue-600 hover:underline">
            Forgot password? Send reset link
          </button>
        )}
      </div>
    </div>
  );
};
