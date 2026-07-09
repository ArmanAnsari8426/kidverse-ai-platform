import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { Shield, Plus, Trash2, Radio, Database, Activity } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const { 
    allStories, 
    addNewStory, 
    deleteStory, 
    profiles, 
    systemLogs, 
    blogs,
    dashboardMetrics,
    activityEvents,
    addAdminNotification, 
    addSystemLog,
    addBlogPost,
    deleteBlogPost,
    playSynthSound,
    triggerNotification,
    country
  } = useKidVerse();

  // Live push form states
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastBody, setBroadcastBody] = useState('');
  const [broadcastTarget, setBroadcastTarget] = useState('All Users');

  // Story Injector states
  const [storyTitle, setStoryTitle] = useState('');
  const [storyCharacter, setStoryCharacter] = useState('Zara the tiny wizard');
  const [storyTheme, setStoryTheme] = useState('Space Explorers 🚀');
  const [storyPower, setStoryPower] = useState('Giggle Stars Shield 🌟');
  const [storyText1, setStoryText1] = useState('');
  const [storyText2, setStoryText2] = useState('');
  const [storyTextHindi, setStoryTextHindi] = useState('');

  // Blog Publisher states
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('Coding for Kids');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogKeywords, setBlogKeywords] = useState('');
  const [blogContent, setBlogContent] = useState('');

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle.trim() || !broadcastBody.trim()) return;
    addAdminNotification(broadcastTitle, broadcastBody, broadcastTarget);
    setBroadcastTitle('');
    setBroadcastBody('');
    playSynthSound('success');
  };

  const handleInjectStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyTitle.trim() || !storyText1.trim()) {
      triggerNotification('⚠️ Please enter a story title and text!');
      return;
    }

    addNewStory({
      id: `story-admin-${Date.now()}`,
      title: storyTitle,
      theme: storyTheme,
      character: storyCharacter,
      adventureType: `Admin Uploaded - ${storyPower}`,
      content: [
        storyText1,
        storyText2 || 'The journey was beautiful and all friends celebrated with sweet milkshakes!',
        'And so our brave hero realized that kindness and math curiosity are the ultimate magic keys!'
      ],
      hindiContent: [
        storyTextHindi || 'एक बार की बात है, हमारे साहसी नायक ने एक अद्भुत यात्रा शुरू की।',
        'सभी दोस्तों ने मीठे मिल्कशेक के साथ जश्न मनाया और बहुत मज़ा किया!',
        'और नायक को एहसास हुआ कि दयालुता सबसे बड़ी शक्ति है!'
      ],
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
      readsCount: 50,
      isSaved: true
    });

    setStoryTitle('');
    setStoryText1('');
    setStoryText2('');
    setStoryTextHindi('');
    triggerNotification('📚 Custom Bedtime Storybook injected successfully into Shared virtual Shelf!');
    playSynthSound('badge');
  };

  const handlePublishBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim() || !blogContent.trim()) {
      triggerNotification('⚠️ Please enter a blog title and content!');
      return;
    }

    const newBlogObj = {
      id: `blog-custom-${Date.now()}`,
      title: blogTitle,
      slug: blogTitle.toLowerCase().replace(/\s+/g, '-'),
      category: blogCategory,
      readTime: '5 min read',
      author: 'KidVerse Administrator Portal',
      excerpt: blogExcerpt || 'A dynamic guide supporting child logical development and safety tools.',
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
      keywords: blogKeywords ? blogKeywords.split(',').map(k => k.trim()) : ['kids learning platform', 'coding for kids'],
      content: `<h2>${blogTitle}</h2><p>${blogContent}</p>`
    };

    addBlogPost(newBlogObj);
    
    setBlogTitle('');
    setBlogExcerpt('');
    setBlogKeywords('');
    setBlogContent('');
    triggerNotification('📝 Search-Engine Optimized Blog article published live to directory!');
    addSystemLog(`Admin published new blog article: ${blogTitle}`, 'success');
    playSynthSound('badge');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Admin Hero banner */}
      <div className="bg-gradient-to-r from-rose-600 to-purple-600 text-white rounded-[40px] p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-[-20px] bottom-[-20px] text-9xl opacity-10 pointer-events-none select-none">🛡️</div>
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 bg-black/30 px-3 py-1 rounded-full text-xs font-black tracking-widest">
              <Shield className="w-4 h-4 text-rose-300" />
              <span>Live Database command Panel</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-['Fredoka'] tracking-tight">KidVerse AI Command Center 👮</h1>
            <p className="text-xs text-rose-100 max-w-xl font-medium">
              Real-time moderator infrastructure tool. Post bedtime stories, write live search-engine optimized blog posts, broadcast push notifications, and view active diagnostic logs instantly!
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl text-center border border-white/20 shrink-0">
            <span className="text-[9px] font-bold text-rose-200 block uppercase">Region Target mode</span>
            <span className="text-base font-black">{country === 'USA' ? '🇺🇸 USA ($ USD)' : '🇮🇳 India (₹ INR)'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {[
          { label: 'Stories', value: dashboardMetrics.storiesCreated, icon: '📚', color: 'text-purple-600' },
          { label: 'Blogs', value: dashboardMetrics.blogsPublished, icon: '📝', color: 'text-indigo-600' },
          { label: 'Profiles', value: dashboardMetrics.totalProfiles, icon: '👨‍👩‍👧', color: 'text-blue-600' },
          { label: 'Games', value: dashboardMetrics.gamesPlayed, icon: '🎮', color: 'text-orange-600' },
          { label: 'Badges', value: dashboardMetrics.rewardsUnlocked, icon: '🏆', color: 'text-amber-600' },
          { label: 'Events', value: activityEvents.length, icon: '⚡', color: 'text-emerald-600' },
        ].map((metric) => (
          <div key={metric.label} className="bg-white rounded-3xl p-4 border-2 border-slate-100 shadow-xs text-center">
            <span className="text-3xl block mb-1">{metric.icon}</span>
            <span className={`text-xl font-black font-['Fredoka'] ${metric.color}`}>{metric.value}</span>
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">{metric.label}</span>
          </div>
        ))}
      </div>

      {/* Interactive Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Injectors Forms */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* FORM 1: Injects new bedtime story */}
          <div className="bg-white rounded-[35px] p-6 border-4 border-slate-100 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-purple-600 pb-2 border-b border-slate-100">
              <Database className="w-5 h-5" />
              <h2 className="text-lg font-black text-slate-800 font-['Fredoka']">
                Upload & Inject Custom Bedtime Story
              </h2>
            </div>

            <form onSubmit={handleInjectStory} className="space-y-3">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Story Book Title
                  </label>
                  <input
                    type="text"
                    required
                    value={storyTitle}
                    onChange={(e) => setStoryTitle(e.target.value)}
                    placeholder="e.g. Sparky meets Space Octopus"
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Adventure Theme Room
                  </label>
                  <select
                    value={storyTheme}
                    onChange={(e) => setStoryTheme(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-2 py-2 text-xs font-bold text-slate-800 focus:outline-hidden"
                  >
                    <option>Space Explorers 🚀</option>
                    <option>Dinosaurs 🦖</option>
                    <option>Enchanted Forest 🌳</option>
                    <option>Deep Ocean Whales 🐋</option>
                    <option>Candy Castles 🍭</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Mascot Hero
                  </label>
                  <input
                    type="text"
                    value={storyCharacter}
                    onChange={(e) => setStoryCharacter(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Robotic Power Capability
                  </label>
                  <input
                    type="text"
                    value={storyPower}
                    onChange={(e) => setStoryPower(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800"
                  />
                </div>

                <div>
                  <span className="text-[8px] text-slate-400 block leading-tight pt-3 font-medium">
                    Auto registers inside active virtual shelf database
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                  English Story Content - Chapter 1
                </label>
                <textarea
                  required
                  rows={2}
                  value={storyText1}
                  onChange={(e) => setStoryText1(e.target.value)}
                  placeholder="Wholesome introductory chapter..."
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-purple-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                  English Story Content - Chapter 2
                </label>
                <textarea
                  rows={1}
                  value={storyText2}
                  onChange={(e) => setStoryText2(e.target.value)}
                  placeholder="Solving mathematical or spelling quest clue..."
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-purple-500 resize-none"
                />
              </div>

              <div className="bg-orange-50 p-3 rounded-2xl border border-orange-100 space-y-2">
                <label className="block text-[9px] font-black text-slate-600 uppercase tracking-wider">
                  🇮🇳 हिंदी अनुवाद / Hindi Version Audio Text Mappings
                </label>
                <textarea
                  rows={2}
                  value={storyTextHindi}
                  onChange={(e) => setStoryTextHindi(e.target.value)}
                  placeholder="उदा. एक बार की बात है, रोबोट स्पार्की ने बादलों में एक चमकीला तारा देखा..."
                  className="w-full bg-white border border-orange-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-orange-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-black text-xs rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Inject Bedtime Storybook live</span>
              </button>

            </form>
          </div>

          {/* FORM 2: Publish New SEO Blog Article */}
          <div className="bg-white rounded-[35px] p-6 border-4 border-slate-100 shadow-xs space-y-4">
            
            <div className="flex items-center gap-2 text-indigo-600 pb-2 border-b border-slate-100">
              <Shield className="w-5 h-5" />
              <h2 className="text-lg font-black text-slate-800 font-['Fredoka']">
                Write & Publish SEO Blog Article
              </h2>
            </div>

            <form onSubmit={handlePublishBlog} className="space-y-3">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Article Headline
                  </label>
                  <input
                    type="text"
                    required
                    value={blogTitle}
                    onChange={(e) => setBlogTitle(e.target.value)}
                    placeholder="e.g. Best Brain Games for Kids"
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Target Keyword category
                  </label>
                  <select
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-2 py-2 text-xs font-bold text-slate-800 focus:outline-hidden"
                  >
                    <option>Coding for Kids</option>
                    <option>AI Learning</option>
                    <option>Educational Games</option>
                    <option>Fun Activities</option>
                    <option>Parenting Tips</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Google Discover short Excerpt
                  </label>
                  <input
                    type="text"
                    value={blogExcerpt}
                    onChange={(e) => setBlogExcerpt(e.target.value)}
                    placeholder="e.g. Discover how dynamic color feedback loops..."
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Target Keywords tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={blogKeywords}
                    onChange={(e) => setBlogKeywords(e.target.value)}
                    placeholder="e.g. safe AI for kids, fun learning games"
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">
                  Semantic Body Content (HTML markup supported)
                </label>
                <textarea
                  required
                  rows={3}
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  placeholder="<p>Type main body elements here. Parents from India and USA will explore this instantly!</p>"
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-indigo-500 resize-none font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Live to SEO Directory</span>
              </button>

            </form>
          </div>

        </div>

        {/* Right Column - Audits & live status */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Push Broadcaster form */}
          <div className="bg-white rounded-3xl p-6 border-4 border-slate-100 shadow-xs space-y-3">
            <h3 className="text-xs font-black text-slate-400 tracking-widest flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-rose-500" />
              <span>Broadcast Live System Alert Banner</span>
            </h3>

            <form onSubmit={handleSendBroadcast} className="space-y-2.5">
              <input
                type="text"
                required
                value={broadcastTitle}
                onChange={(e) => setBroadcastTitle(e.target.value)}
                placeholder="Alert title banner..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold"
              />

              <textarea
                rows={2}
                required
                value={broadcastBody}
                onChange={(e) => setBroadcastBody(e.target.value)}
                placeholder="Alert message details..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold resize-none"
              />

              <select
                value={broadcastTarget}
                onChange={(e) => setBroadcastTarget(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-1 px-2 text-xs font-bold"
              >
                <option>All Users</option>
                <option>Parents Only</option>
                <option>Schools & Teachers</option>
              </select>

              <button
                type="submit"
                className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-xl cursor-pointer"
              >
                Broadcast Alert Live
              </button>
            </form>
          </div>

          {/* Active Kids Profiles Database */}
          <div className="bg-white rounded-3xl p-5 border-4 border-slate-100 shadow-xs space-y-3">
            <span className="text-xs font-black text-slate-400 uppercase block">Active Kids Profiles Database</span>
            <div className="space-y-2">
              {profiles.map(prof => (
                <div key={prof.id} className="p-3 bg-slate-50 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl bg-white p-1 rounded shadow-2xs select-none">{prof.avatar}</span>
                    <div>
                      <h4 className="text-xs font-black text-slate-800 leading-none">{prof.name}</h4>
                      <p className="text-[9px] text-slate-400 font-medium">Age: {prof.age} years | Stars: {prof.stars}</p>
                    </div>
                  </div>

                  <span className="text-[9px] font-black text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded">
                    NEP Certified
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Diagnostic Audit Console */}
          <div className="bg-slate-950 rounded-[30px] p-5 text-white shadow-xl space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-black text-teal-400 flex items-center gap-1 font-mono">
                <Activity className="w-4 h-4" />
                <span>System Security Logs stream</span>
              </span>
              
              <span className="text-[8px] font-black text-emerald-400 bg-emerald-950 p-1 rounded border border-emerald-900 font-mono">
                SECURED SSL
              </span>
            </div>

            <div className="space-y-2 font-mono text-[10px] max-h-52 overflow-y-auto pr-1 text-slate-300 leading-relaxed font-mono">
              {systemLogs.map(log => (
                <div key={log.id}>
                  <span className="text-slate-600">[{log.timestamp}]</span>
                  <span className="text-teal-400 pl-1">[{log.type.toUpperCase()}]</span>
                  <span className="pl-1">{log.message}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <div className="bg-white rounded-[35px] p-6 border-4 border-slate-100 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
          <div>
            <h3 className="text-base font-black text-slate-800 font-['Fredoka']">Manage Published Educational Blogs</h3>
            <p className="text-xs text-slate-400 font-medium">Admin posts are visible instantly in the Educational Blog page.</p>
          </div>
          <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{blogs.length} Live Posts</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {blogs.slice(0, 9).map((post) => (
            <div key={post.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 text-xs">
              <div className="min-w-0">
                <h4 className="font-black text-slate-800 truncate font-['Fredoka']">{post.title}</h4>
                <p className="text-[9px] text-slate-400 font-medium truncate">{post.category} • {post.readTime}</p>
              </div>
              <button
                onClick={() => {
                  playSynthSound('click');
                  deleteBlogPost(post.id);
                }}
                className="p-1.5 text-rose-600 hover:bg-rose-100 rounded-lg cursor-pointer shrink-0"
                title="Delete blog post"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Database Moderation story delete row */}
      <div className="bg-white rounded-[35px] p-6 border-4 border-slate-100 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-2">
          <h3 className="text-base font-black text-slate-800 font-['Fredoka']">Delete Bedtime Stories from Cloud Library</h3>
          <p className="text-xs text-slate-400 font-medium">Authorized parent moderator can permanently wipe generated records.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allStories.map(s => (
            <div key={s.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
              <div className="min-w-0">
                <h4 className="font-black text-slate-800 truncate font-['Fredoka']">{s.title}</h4>
                <p className="text-[9px] text-slate-400 font-medium">Theme: {s.theme} | Reads: {s.readsCount}</p>
              </div>
              <button
                onClick={() => {
                  playSynthSound('click');
                  deleteStory(s.id);
                }}
                className="p-1.5 text-rose-600 hover:bg-rose-100 rounded-lg cursor-pointer"
                title="Delete permanently"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
