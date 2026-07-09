import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BlogPost, Story, INITIAL_STORIES, INITIAL_BADGES, SEO_BLOGS } from '../data/mockContent';

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  stars: number;
  streak: number;
  age: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  type: 'info' | 'warning' | 'success';
  message: string;
}

export interface AdminNotification {
  id: string;
  title: string;
  body: string;
  date: string;
  target: string;
}

export interface ActivityEvent {
  id: string;
  type: 'story' | 'game' | 'coding' | 'creative' | 'reward' | 'parent' | 'admin' | 'blog' | 'profile';
  title: string;
  description: string;
  area: string;
  xp: number;
  profileId: string;
  timeLabel: string;
  timestamp: number;
}

export interface DashboardMetrics {
  storiesCreated: number;
  gamesPlayed: number;
  codingRuns: number;
  artworksSaved: number;
  blogsPublished: number;
  totalProfiles: number;
  rewardsUnlocked: number;
  totalXPEarned: number;
  screenTimeMinutes: number;
  lastUpdated: string;
}

interface KidVerseContextType {
  xp: number;
  stars: number;
  streak: number;
  level: number;
  xpNextLevel: number;
  childName: string;
  avatar: string;
  country: 'USA' | 'India';
  soundEnabled: boolean;
  savedStories: Story[];
  allStories: Story[];
  blogs: BlogPost[];
  badges: typeof INITIAL_BADGES;
  unlockedLevels: Record<string, number>; // gameId -> maxUnlockedLevel
  profiles: ChildProfile[];
  activeProfileId: string;
  systemLogs: SystemLog[];
  adminNotifications: AdminNotification[];
  activityEvents: ActivityEvent[];
  dashboardMetrics: DashboardMetrics;
  
  // Actions
  addXP: (amount: number, reason?: string) => void;
  saveStoryToggle: (storyId: string) => void;
  addNewStory: (newStory: Story) => void;
  toggleSound: () => void;
  setCountry: (c: 'USA' | 'India') => void;
  setAvatar: (av: string) => void;
  setChildName: (name: string) => void;
  unlockBadge: (badgeId: string) => void;
  triggerConfettiFlag: boolean;
  clearConfetti: () => void;
  triggerNotification: (text: string) => void;
  recentNotification: string | null;
  
  // Audio API Sounds
  playSynthSound: (type: 'click' | 'success' | 'draw' | 'badge' | 'levelUp' | 'fail' | 'sparkle') => void;
  
  // Profiles management
  switchProfile: (profileId: string) => void;
  addNewProfile: (profile: Omit<ChildProfile, 'xp' | 'stars' | 'streak'>) => void;
  updateProfileAge: (age: number) => void;
  
  // Admin triggers
  deleteStory: (id: string) => void;
  addAdminNotification: (title: string, body: string, target: string) => void;
  addSystemLog: (message: string, type?: 'info' | 'warning' | 'success') => void;
  unlockGameLevel: (gameId: string) => void;
  recordActivity: (event: Omit<ActivityEvent, 'id' | 'timestamp' | 'timeLabel' | 'profileId'>) => void;
  addBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
}

const KidVerseContext = createContext<KidVerseContextType | undefined>(undefined);

const storageKey = (key: string) => `kidverse-ai:${key}`;

function loadStored<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(storageKey(key));
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const seedProfiles: ChildProfile[] = [
  { id: 'p-1', name: 'Aarav Leo', avatar: '🦄', xp: 450, stars: 65, streak: 5, age: 8 },
  { id: 'p-2', name: 'Diya Star', avatar: '🦁', xp: 120, stars: 15, streak: 1, age: 6 },
];

const seedLogs: SystemLog[] = [
  { id: 'log-1', timestamp: '10:42:11 AM', type: 'success', message: 'Realtime dashboard store initialized.' },
  { id: 'log-2', timestamp: '10:43:05 AM', type: 'info', message: 'COPPA safety rules connected.' },
  { id: 'log-3', timestamp: '10:45:22 AM', type: 'success', message: 'Sparky Safe AI assistant connected.' },
];

const seedNotifications: AdminNotification[] = [
  { id: 'n-1', title: 'Welcome to KidVerse AI!', body: 'Start with block coding or a bilingual magic bedtime story.', date: 'Today', target: 'All Users' },
  { id: 'n-2', title: 'Live Dashboards Enabled', body: 'Parent and Admin analytics now update instantly after each child action.', date: 'Today', target: 'Parents Only' },
];

const seedActivities: ActivityEvent[] = [
  {
    id: 'act-1',
    type: 'story',
    title: 'Story read aloud opened',
    description: 'Maya space story was opened in bilingual reading mode.',
    area: 'AI Story Generator',
    xp: 20,
    profileId: 'p-1',
    timeLabel: 'Just now',
    timestamp: Date.now() - 1000,
  },
  {
    id: 'act-2',
    type: 'game',
    title: 'Rocket Math level played',
    description: 'Rocket Math Blitz generated live score and fuel progress.',
    area: 'Brain Arcades',
    xp: 50,
    profileId: 'p-1',
    timeLabel: '5 min ago',
    timestamp: Date.now() - 300000,
  },
  {
    id: 'act-3',
    type: 'coding',
    title: 'Code block executed',
    description: 'Sparky coding block sequence was validated in console.',
    area: 'Drag & Drop Coding',
    xp: 80,
    profileId: 'p-1',
    timeLabel: '12 min ago',
    timestamp: Date.now() - 720000,
  },
];

function inferActivity(reason: string): Pick<ActivityEvent, 'type' | 'area'> {
  const lower = reason.toLowerCase();
  if (lower.includes('story') || lower.includes('generated') || lower.includes('bedtime') || lower.includes('chapter')) return { type: 'story', area: 'AI Story Generator' };
  if (lower.includes('math') || lower.includes('rocket') || lower.includes('game') || lower.includes('puzzle') || lower.includes('spelling') || lower.includes('dinosaur')) return { type: 'game', area: 'Brain Arcades' };
  if (lower.includes('code') || lower.includes('javascript') || lower.includes('html')) return { type: 'coding', area: 'Drag & Drop Coding' };
  if (lower.includes('art') || lower.includes('paint') || lower.includes('canvas') || lower.includes('sticker')) return { type: 'creative', area: 'Creativity Zone' };
  if (lower.includes('blog')) return { type: 'blog', area: 'Educational Blog' };
  if (lower.includes('profile')) return { type: 'profile', area: 'User Dashboard' };
  return { type: 'reward', area: 'Badges & Streaks' };
}

export const KidVerseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profiles, setProfiles] = useState<ChildProfile[]>(() => loadStored('profiles', seedProfiles));
  const [activeProfileId, setActiveProfileId] = useState<string>(() => loadStored('activeProfileId', 'p-1'));
  const activeProfile = profiles.find((p) => p.id === activeProfileId) || profiles[0] || seedProfiles[0];

  const [xp, setXp] = useState<number>(() => loadStored('xp', activeProfile.xp));
  const [stars, setStars] = useState<number>(() => loadStored('stars', activeProfile.stars));
  const [streak, setStreak] = useState<number>(() => loadStored('streak', activeProfile.streak));
  const [avatar, setAvatarState] = useState<string>(() => loadStored('avatar', activeProfile.avatar));
  const [childName, setChildNameState] = useState<string>(() => loadStored('childName', activeProfile.name));
  const [country, setCountryState] = useState<'USA' | 'India'>(() => loadStored('country', 'USA'));
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadStored('soundEnabled', true));
  const [allStories, setAllStories] = useState<Story[]>(() => loadStored('stories', INITIAL_STORIES));
  const [blogs, setBlogs] = useState<BlogPost[]>(() => loadStored('blogs', SEO_BLOGS));
  const [badges, setBadges] = useState(() => loadStored('badges', INITIAL_BADGES));
  const [unlockedLevels, setUnlockedLevels] = useState<Record<string, number>>(() =>
    loadStored('unlockedLevels', {
      'game-math-1': 2,
      'game-spell-1': 1,
      'game-mem-1': 3,
      'game-code-1': 1,
      'game-puz-1': 1,
    })
  );
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>(() => loadStored('systemLogs', seedLogs));
  const [adminNotifications, setAdminNotifications] = useState<AdminNotification[]>(() => loadStored('adminNotifications', seedNotifications));
  const [activityEvents, setActivityEvents] = useState<ActivityEvent[]>(() => loadStored('activityEvents', seedActivities));

  // Confetti & Notify
  const [triggerConfettiFlag, setTriggerConfettiFlag] = useState<boolean>(false);
  const [recentNotification, setRecentNotification] = useState<string | null>(null);

  // Level calculation: Let kid level up every 200 XP points
  const level = Math.floor(xp / 200) + 1;
  const xpNextLevel = level * 200;

  useEffect(() => { window.localStorage.setItem(storageKey('profiles'), JSON.stringify(profiles)); }, [profiles]);
  useEffect(() => { window.localStorage.setItem(storageKey('activeProfileId'), JSON.stringify(activeProfileId)); }, [activeProfileId]);
  useEffect(() => { window.localStorage.setItem(storageKey('xp'), JSON.stringify(xp)); }, [xp]);
  useEffect(() => { window.localStorage.setItem(storageKey('stars'), JSON.stringify(stars)); }, [stars]);
  useEffect(() => { window.localStorage.setItem(storageKey('streak'), JSON.stringify(streak)); }, [streak]);
  useEffect(() => { window.localStorage.setItem(storageKey('avatar'), JSON.stringify(avatar)); }, [avatar]);
  useEffect(() => { window.localStorage.setItem(storageKey('childName'), JSON.stringify(childName)); }, [childName]);
  useEffect(() => { window.localStorage.setItem(storageKey('country'), JSON.stringify(country)); }, [country]);
  useEffect(() => { window.localStorage.setItem(storageKey('soundEnabled'), JSON.stringify(soundEnabled)); }, [soundEnabled]);
  useEffect(() => { window.localStorage.setItem(storageKey('stories'), JSON.stringify(allStories)); }, [allStories]);
  useEffect(() => { window.localStorage.setItem(storageKey('blogs'), JSON.stringify(blogs)); }, [blogs]);
  useEffect(() => { window.localStorage.setItem(storageKey('badges'), JSON.stringify(badges)); }, [badges]);
  useEffect(() => { window.localStorage.setItem(storageKey('unlockedLevels'), JSON.stringify(unlockedLevels)); }, [unlockedLevels]);
  useEffect(() => { window.localStorage.setItem(storageKey('systemLogs'), JSON.stringify(systemLogs)); }, [systemLogs]);
  useEffect(() => { window.localStorage.setItem(storageKey('adminNotifications'), JSON.stringify(adminNotifications)); }, [adminNotifications]);
  useEffect(() => { window.localStorage.setItem(storageKey('activityEvents'), JSON.stringify(activityEvents)); }, [activityEvents]);

  const dashboardMetrics = useMemo<DashboardMetrics>(() => ({
    storiesCreated: allStories.length,
    gamesPlayed: activityEvents.filter((e) => e.type === 'game').length,
    codingRuns: activityEvents.filter((e) => e.type === 'coding').length,
    artworksSaved: activityEvents.filter((e) => e.type === 'creative').length,
    blogsPublished: blogs.length,
    totalProfiles: profiles.length,
    rewardsUnlocked: badges.filter((b) => b.earned).length,
    totalXPEarned: xp,
    screenTimeMinutes: Math.min(120, 18 + activityEvents.length * 3),
    lastUpdated: activityEvents[0]?.timeLabel || 'Live now',
  }), [activityEvents, allStories.length, badges, blogs.length, profiles.length, xp]);

  // Synthetic Sound System using Web Audio API
  const playSynthSound = (type: 'click' | 'success' | 'draw' | 'badge' | 'levelUp' | 'fail' | 'sparkle') => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'draw') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800 + Math.random() * 400, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } else if (type === 'success') {
        osc.type = 'sine';
        const now = ctx.currentTime;
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        osc.frequency.setValueAtTime(783.99, now + 0.2);
        osc.frequency.setValueAtTime(1046.50, now + 0.3);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.start();
        osc.stop(now + 0.5);
      } else if (type === 'badge') {
        osc.type = 'sawtooth';
        const now = ctx.currentTime;
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(739.99, now + 0.08);
        osc.frequency.setValueAtTime(880.00, now + 0.16);
        osc.frequency.setValueAtTime(1174.66, now + 0.24);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start();
        osc.stop(now + 0.55);
      } else if (type === 'levelUp') {
        osc.type = 'triangle';
        const now = ctx.currentTime;
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(2000, now + 0.8);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);
        osc.start();
        osc.stop(now + 0.85);
      } else if (type === 'fail') {
        osc.type = 'sawtooth';
        const now = ctx.currentTime;
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.35);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.start();
        osc.stop(now + 0.38);
      } else if (type === 'sparkle') {
        osc.type = 'sine';
        const now = ctx.currentTime;
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.exponentialRampToValueAtTime(1800, now + 0.15);
        gain.gain.setValueAtTime(0.08, now);
        osc.start();
        osc.stop(now + 0.15);
      }
    } catch (e) {
      // Browser security context block
    }
  };

  const triggerNotification = (text: string) => {
    setRecentNotification(text);
    setTimeout(() => {
      setRecentNotification(null);
    }, 4000);
  };

  const addSystemLog = (message: string, type: 'info' | 'warning' | 'success' = 'info') => {
    const timeStr = new Date().toLocaleTimeString();
    setSystemLogs(prev => [
      { id: `log-${Date.now()}-${Math.random()}`, timestamp: timeStr, type, message },
      ...prev.slice(0, 49)
    ]);
  };

  const recordActivity = (event: Omit<ActivityEvent, 'id' | 'timestamp' | 'timeLabel' | 'profileId'>) => {
    const now = Date.now();
    const timeLabel = new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setActivityEvents(prev => [
      { ...event, id: `act-${now}-${Math.random()}`, timestamp: now, timeLabel, profileId: activeProfileId },
      ...prev.slice(0, 99)
    ]);
  };

  const addXP = (amount: number, reason: string = 'Activity Completed!') => {
    const prevLevel = Math.floor(xp / 200) + 1;
    const newXp = xp + amount;
    const inferred = inferActivity(reason);
    setXp(newXp);
    setStars((prev) => prev + Math.ceil(amount / 10));
    
    const currentLevel = Math.floor(newXp / 200) + 1;
    if (currentLevel > prevLevel) {
      setTimeout(() => {
        playSynthSound('levelUp');
        triggerNotification(`🎉 LEVEL UP! You are now Level ${currentLevel}! 🌟`);
      }, 500);
    } else {
      playSynthSound('success');
    }

    setTriggerConfettiFlag(true);
    triggerNotification(`+${amount} XP! ${reason}`);
    addSystemLog(`Awarded +${amount} XP to child profile for: ${reason}`, 'success');
    recordActivity({ ...inferred, title: reason, description: `Live update: +${amount} XP earned by ${childName}.`, xp: amount });

    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfileId 
          ? { ...p, xp: newXp, stars: p.stars + Math.ceil(amount / 10) } 
          : p
      )
    );

    if (reason.toLowerCase().includes('story') || reason.toLowerCase().includes('generated')) {
      unlockBadge('b-story');
    }
    if (reason.toLowerCase().includes('code') || reason.toLowerCase().includes('javascript')) {
      unlockBadge('b-code');
    }
    if (reason.toLowerCase().includes('art') || reason.toLowerCase().includes('paint') || reason.toLowerCase().includes('canvas')) {
      unlockBadge('b-artist');
    }
    if (reason.toLowerCase().includes('math') || reason.toLowerCase().includes('rocket')) {
      unlockBadge('b-math');
    }
  };

  const saveStoryToggle = (storyId: string) => {
    setAllStories((prevStories) =>
      prevStories.map((story) =>
        story.id === storyId ? { ...story, isSaved: !story.isSaved } : story
      )
    );
    playSynthSound('click');
    triggerNotification('Updated your magical bookshelf shelf bookmarks!');
    recordActivity({ type: 'story', title: 'Story bookshelf updated', description: `Story ${storyId} favorite status changed.`, xp: 0, area: 'AI Story Generator' });
    addSystemLog(`Story bookmarks toggled: ${storyId}`, 'info');
  };

  const addNewStory = (newStory: Story) => {
    setAllStories((prev) => [newStory, ...prev]);
    addXP(85, 'Successfully woven custom magic AI storybook!');
    recordActivity({ type: 'story', title: `New story: ${newStory.title}`, description: `${newStory.theme} story added to live bookshelf.`, xp: 85, area: 'AI Story Generator' });
    addSystemLog(`Generated AI story: ${newStory.title}`, 'success');
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => !prev);
    triggerNotification(!soundEnabled ? 'Sound Effects Enabled 🔊' : 'Sound Effects Muted 🔕');
  };

  const setCountry = (c: 'USA' | 'India') => {
    setCountryState(c);
    playSynthSound('click');
    triggerNotification(`Platform target region switched to ${c}`);
    recordActivity({ type: 'admin', title: 'Region changed', description: `Pricing/curriculum region set to ${c}.`, xp: 0, area: 'Admin Controls' });
    addSystemLog(`System region altered: ${c}`, 'info');
  };

  const setAvatar = (av: string) => {
    setAvatarState(av);
    playSynthSound('sparkle');
    triggerNotification(`Display mascot altered to ${av}!`);
    setProfiles((prev) =>
      prev.map((p) => (p.id === activeProfileId ? { ...p, avatar: av } : p))
    );
    recordActivity({ type: 'profile', title: 'Avatar updated', description: `${childName} selected ${av} as profile mascot.`, xp: 0, area: 'User Dashboard' });
    addSystemLog(`Mascot updated: ${av}`, 'info');
  };

  const setChildName = (name: string) => {
    setChildNameState(name);
    triggerNotification(`Account avatar nick changed to ${name}!`);
    setProfiles((prev) =>
      prev.map((p) => (p.id === activeProfileId ? { ...p, name } : p))
    );
    recordActivity({ type: 'profile', title: 'Profile name updated', description: `Learner profile renamed to ${name}.`, xp: 0, area: 'User Dashboard' });
    addSystemLog(`Child display name updated to ${name}`, 'info');
  };

  const unlockBadge = (badgeId: string) => {
    setBadges((prev) => {
      const exists = prev.find((b) => b.id === badgeId);
      if (exists && !exists.earned) {
        playSynthSound('badge');
        triggerNotification(`🏆 Achievement Unlocked: ${exists.title}!`);
        recordActivity({ type: 'reward', title: `Badge unlocked: ${exists.title}`, description: exists.description, xp: 25, area: 'Badges & Streaks' });
        addSystemLog(`Meticulous badge earned: ${exists.title}`, 'success');
        return prev.map((b) => (b.id === badgeId ? { ...b, earned: true, date: 'Just Now' } : b));
      }
      return prev;
    });
  };

  const clearConfetti = () => {
    setTriggerConfettiFlag(false);
  };

  const switchProfile = (profileId: string) => {
    const found = profiles.find(p => p.id === profileId);
    if (found) {
      setActiveProfileId(profileId);
      setChildNameState(found.name);
      setAvatarState(found.avatar);
      setXp(found.xp);
      setStars(found.stars);
      setStreak(found.streak);
      playSynthSound('sparkle');
      triggerNotification(`Switched active learner profile to ${found.name}!`);
      recordActivity({ type: 'profile', title: 'Learner profile switched', description: `Active dashboard now tracks ${found.name}.`, xp: 0, area: 'Parent Dashboard' });
      addSystemLog(`Profile swap: ${found.name}`, 'info');
    }
  };

  const addNewProfile = (newP: Omit<ChildProfile, 'xp' | 'stars' | 'streak'>) => {
    const fullProfile: ChildProfile = {
      ...newP,
      xp: 0,
      stars: 0,
      streak: 1
    };
    setProfiles(prev => [...prev, fullProfile]);
    playSynthSound('success');
    triggerNotification(`New profile created for ${newP.name}!`);
    recordActivity({ type: 'parent', title: 'New child profile created', description: `${newP.name} was added by parent/admin.`, xp: 0, area: 'Parent Dashboard' });
    addSystemLog(`Created new child profile: ${newP.name}`, 'success');
  };

  const updateProfileAge = (age: number) => {
    setProfiles(prev => prev.map(p => p.id === activeProfileId ? { ...p, age } : p));
    triggerNotification(`Adjusted academic age configuration to ${age} years!`);
    recordActivity({ type: 'parent', title: 'Profile age updated', description: `${childName} age target set to ${age}.`, xp: 0, area: 'Parent Dashboard' });
  };

  const deleteStory = (storyId: string) => {
    setAllStories(prev => prev.filter(s => s.id !== storyId));
    playSynthSound('click');
    triggerNotification('Moderator removed AI story from database.');
    recordActivity({ type: 'admin', title: 'Story deleted', description: `Admin removed story ID ${storyId}.`, xp: 0, area: 'Admin Panel' });
    addSystemLog(`Story removed: ${storyId}`, 'warning');
  };

  const addAdminNotification = (title: string, body: string, target: string) => {
    const newNotif: AdminNotification = {
      id: `n-${Date.now()}`,
      title,
      body,
      date: 'Just now',
      target
    };
    setAdminNotifications(prev => [newNotif, ...prev]);
    triggerNotification('Broadcasting push notification to system queue!');
    recordActivity({ type: 'admin', title: `Broadcast: ${title}`, description: body, xp: 0, area: 'Admin Panel' });
    addSystemLog(`Broadcast set: ${title}`, 'info');
  };

  const unlockGameLevel = (gameId: string) => {
    setUnlockedLevels(prev => {
      const cur = prev[gameId] || 1;
      const updated = { ...prev, [gameId]: cur + 1 };
      triggerNotification(`💥 Unlock Level ${cur + 1} for game successfully!`);
      playSynthSound('success');
      recordActivity({ type: 'game', title: 'Game level unlocked', description: `${gameId} reached level ${cur + 1}.`, xp: 30, area: 'Brain Arcades' });
      addSystemLog(`Unlocked level ${cur + 1} for ${gameId}`, 'success');
      return updated;
    });
  };

  const addBlogPost = (post: BlogPost) => {
    setBlogs(prev => [post, ...prev]);
    triggerNotification('Blog post published and visible instantly!');
    recordActivity({ type: 'blog', title: `Blog published: ${post.title}`, description: post.excerpt, xp: 0, area: 'Educational Blog' });
    addSystemLog(`Blog published: ${post.title}`, 'success');
  };

  const deleteBlogPost = (id: string) => {
    setBlogs(prev => prev.filter((post) => post.id !== id));
    triggerNotification('Blog post removed from live SEO dashboard.');
    recordActivity({ type: 'blog', title: 'Blog post deleted', description: `Blog ${id} was removed.`, xp: 0, area: 'Educational Blog' });
    addSystemLog(`Blog deleted: ${id}`, 'warning');
  };

  const savedStories = allStories.filter((s) => s.isSaved);

  return (
    <KidVerseContext.Provider
      value={{
        xp,
        stars,
        streak,
        level,
        xpNextLevel,
        childName,
        avatar,
        country,
        soundEnabled,
        savedStories,
        allStories,
        blogs,
        badges,
        unlockedLevels,
        profiles,
        activeProfileId,
        systemLogs,
        adminNotifications,
        activityEvents,
        dashboardMetrics,
        
        addXP,
        saveStoryToggle,
        addNewStory,
        toggleSound,
        setCountry,
        setAvatar,
        setChildName,
        unlockBadge,
        triggerConfettiFlag,
        clearConfetti,
        triggerNotification,
        recentNotification,
        
        playSynthSound,
        switchProfile,
        addNewProfile,
        updateProfileAge,
        
        deleteStory,
        addAdminNotification,
        addSystemLog,
        unlockGameLevel,
        recordActivity,
        addBlogPost,
        deleteBlogPost
      }}
    >
      {children}
    </KidVerseContext.Provider>
  );
};

export const useKidVerse = () => {
  const context = useContext(KidVerseContext);
  if (!context) {
    throw new Error('useKidVerse must be used within a KidVerseProvider');
  }
  return context;
};
