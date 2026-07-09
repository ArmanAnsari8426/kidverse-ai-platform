import React, { useState } from 'react';
import { useKidVerse } from '../context/KidVerseContext';
import { FileText, Search, Tag, ArrowLeft } from 'lucide-react';

export const BlogView: React.FC = () => {
  const { addXP, triggerNotification, blogs, dashboardMetrics, activityEvents } = useKidVerse();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Coding for Kids',
    'AI Learning',
    'Educational Games',
    'Fun Activities',
    'Parenting Tips',
    'Brain Development',
    'Creativity for Kids',
    'Bedtime Stories'
  ];

  const activePost = blogs.find(p => p.slug === selectedSlug);

  const filteredPosts = blogs.filter(post => {
    const matchesCat = activeCategory === 'All' || post.category === activeCategory;
    const matchesQuery = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {activePost ? (
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-4 border-slate-100 shadow-md space-y-6 animate-fade-in">
          
          <button
            onClick={() => setSelectedSlug(null)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All SEO Hub Articles</span>
          </button>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-purple-100 text-purple-700 text-[10px] font-black px-2.5 py-1 rounded-md uppercase">
                {activePost.category}
              </span>
              <span className="text-xs text-slate-400 font-bold">• {activePost.readTime}</span>
              <span className="text-xs text-slate-400 font-bold">• By {activePost.author}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-800 font-['Fredoka'] leading-tight">
              {activePost.title}
            </h1>
          </div>

          <div className="h-64 sm:h-96 w-full rounded-2xl overflow-hidden bg-slate-100 relative">
            <img src={activePost.image} alt={activePost.title} className="w-full h-full object-cover" />
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-full text-[10px] font-bold text-slate-700">
              ⚡ Accelerated AMP Ready
            </div>
          </div>

          <div 
            className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: activePost.content }}
          />

          <div className="pt-6 border-t border-slate-100 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
              High-Ranking Targeted Search Keywords:
            </span>
            <div className="flex flex-wrap gap-2">
              {activePost.keywords.map((kw, kIdx) => (
                <span key={kIdx} className="bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-lg font-mono">
                  #{kw.replace(/\s+/g, '')}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💡</span>
              <div>
                <p className="text-xs font-bold text-amber-900">Did you find this parenting guide helpful?</p>
                <p className="text-[11px] text-amber-700">Claim your reader experience tokens</p>
              </div>
            </div>

            <button
              onClick={() => {
                addXP(30, 'Read premium Google Discovery SEO Guide!');
                triggerNotification('⭐ Article read logged successfully!');
              }}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-black text-xs rounded-xl transition-colors shadow-xs shrink-0"
            >
              Claim +30 XP Bonus
            </button>
          </div>

        </div>
      ) : (
        <div className="space-y-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" />
              <span>SEARCH ENGINE RANKING ACCELERATOR</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-800 font-['Fredoka']">
              The KidVerse EdTech Magazine
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Actionable deep-dive articles crafted to deliver low bounce rate insights for parents, schools, and computer foundations across India and the United States.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 max-w-md mx-auto">
              <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-2xs">
                <span className="block text-[9px] font-black text-slate-400 uppercase">Live Posts</span>
                <span className="text-lg font-black text-indigo-600">{dashboardMetrics.blogsPublished}</span>
              </div>
              <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-2xs">
                <span className="block text-[9px] font-black text-slate-400 uppercase">Last Update</span>
                <span className="text-xs font-black text-emerald-600">{dashboardMetrics.lastUpdated}</span>
              </div>
              <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-2xs">
                <span className="block text-[9px] font-black text-slate-400 uppercase">Activity</span>
                <span className="text-lg font-black text-amber-500">{activityEvents.filter((a) => a.type === 'blog').length}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-4 sm:p-6 border-4 border-slate-100 shadow-xs space-y-4">
            
            <div className="relative max-w-md mx-auto">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search keywords like 'coding for kids', 'AI apps'..."
                className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs font-bold text-slate-700 focus:outline-hidden focus:border-indigo-500"
              />
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1 justify-start sm:justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                    activeCategory === cat
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>

          {filteredPosts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center text-slate-400 font-bold border-2 border-dashed border-slate-200">
              <p>No highly targeted SEO keyword matches found for that specific category query.</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }} 
                className="text-xs text-indigo-600 underline mt-1"
              >
                Reset search view
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setSelectedSlug(post.slug)}
                  className="bg-white rounded-3xl overflow-hidden border-2 border-slate-100 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    <div className="h-44 w-full relative overflow-hidden bg-slate-100">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <span className="text-[10px] text-slate-400 font-bold block">{post.readTime}</span>
                      <h3 className="font-black text-slate-800 text-base leading-tight group-hover:text-indigo-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-3 font-medium leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1 text-slate-400 font-mono text-[10px]">
                      <Tag className="w-3 h-3" />
                      <span className="truncate max-w-[120px]">{post.keywords[0]}</span>
                    </div>

                    <span className="font-black text-xs text-indigo-600 group-hover:underline">
                      Read Full Article &rarr;
                    </span>
                  </div>

                </div>
              ))}
            </div>
          )}

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white text-center space-y-2">
            <span className="bg-white/20 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
              Google Discover Boost
            </span>
            <h3 className="font-black text-sm sm:text-base">Want daily study insights delivered right to your notification tray?</h3>
            <p className="text-xs text-blue-100 max-w-xl mx-auto font-medium">
              Join over 45,000 global teachers and guardians subscribed to our AI learning optimization digests.
            </p>
          </div>

        </div>
      )}

    </div>
  );
};
