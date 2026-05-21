import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  MapPin, 
  Users, 
  MessageSquare, 
  Send, 
  Plus, 
  Heart, 
  Compass, 
  Search,
  LogOut,
  Menu,
  X,
  Sparkles,
  Share2,
  ArrowRight,
  Plane,
  Hotel,
  Briefcase,
  Building,
  DollarSign,
  BriefcaseBusiness,
  Headphones,
  Tag
} from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import { AuthProvider } from './hooks/useAuth';
import { useForum, useComments, Post } from './hooks/useForum';
import { cn } from './lib/utils';
import { formatDistanceToNow } from 'date-fns';
import Markdown from 'react-markdown';
import { PerksPage } from './components/PerksHub';

// --- Navbar Component ---
function Navbar({ activeView, onViewChange }: { activeView: string, onViewChange: (v: 'forum' | 'planning' | 'hotspots' | 'jobs' | 'contact' | 'perks') => void }) {
  const { user, login, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav id="navbar" className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-200/50 shadow-[0_1px_10px_-5px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          id="logo-container" 
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => onViewChange('forum')}
        >
          <div className="relative">
            <Compass className="w-8 h-8 text-amber-500 group-hover:rotate-90 transition-transform duration-700" />
          </div>
          <span className="text-xl font-black tracking-tighter text-amber-500">WanderNode</span>
        </div>

        <div id="desktop-nav" className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => onViewChange('forum')}
            className={cn(
              "text-sm font-medium transition-colors",
              activeView === 'forum' ? "text-amber-500" : "text-zinc-600 hover:text-zinc-900"
            )}
          >
            Feed
          </button>
          <button 
            onClick={() => onViewChange('hotspots')}
            className={cn(
              "text-sm font-medium transition-colors",
              activeView === 'hotspots' ? "text-amber-500" : "text-zinc-600 hover:text-zinc-900"
            )}
          >
            Hotspots & Deals
          </button>
          <button 
            onClick={() => onViewChange('jobs')}
            className={cn(
              "text-sm font-medium transition-colors",
              activeView === 'jobs' ? "text-amber-500" : "text-zinc-600 hover:text-zinc-900"
            )}
          >
            Remote Jobs
          </button>
          <button 
            onClick={() => onViewChange('perks')}
            className={cn(
              "text-sm font-medium transition-colors-glow flex items-center gap-1.5",
              activeView === 'perks' ? "text-amber-500 font-extrabold" : "text-zinc-600 hover:text-zinc-950"
            )}
          >
            <Tag size={13} className="text-amber-500" />
            Perks Hub
          </button>
          <button 
            onClick={() => onViewChange('planning')}
            className={cn(
              "text-sm font-medium transition-colors",
              activeView === 'planning' ? "text-amber-500" : "text-zinc-600 hover:text-zinc-900"
            )}
          >
            AI Planning
          </button>
          <button 
            onClick={() => onViewChange('contact')}
            className={cn(
              "text-sm font-medium transition-colors",
              activeView === 'contact' ? "text-amber-500" : "text-zinc-600 hover:text-zinc-900"
            )}
          >
            Contact Center
          </button>
        </div>

        <div id="auth-container" className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-8 h-8 rounded-full border border-zinc-200" />
              <button 
                onClick={() => signOut()}
                className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-all"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => login()}
              className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-white px-6 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 active:scale-95"
            >
              Sign In
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-zinc-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-zinc-200 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              <button 
                onClick={() => { onViewChange('forum'); setIsOpen(false); }}
                className={cn(
                  "text-left p-3 rounded-xl font-medium",
                  activeView === 'forum' ? "bg-amber-50 text-amber-600" : "text-zinc-600"
                )}
              >
                Feed
              </button>
              <button 
                onClick={() => { onViewChange('hotspots'); setIsOpen(false); }}
                className={cn(
                  "text-left p-3 rounded-xl font-medium",
                  activeView === 'hotspots' ? "bg-amber-50 text-amber-600" : "text-zinc-600"
                )}
              >
                Hotspots & Deals
              </button>
              <button 
                onClick={() => { onViewChange('jobs'); setIsOpen(false); }}
                className={cn(
                  "text-left p-3 rounded-xl font-medium",
                  activeView === 'jobs' ? "bg-amber-50 text-amber-600" : "text-zinc-600"
                )}
              >
                Remote Jobs
              </button>
              <button 
                onClick={() => { onViewChange('perks'); setIsOpen(false); }}
                className={cn(
                  "text-left p-3 rounded-xl font-medium flex items-center gap-2",
                  activeView === 'perks' ? "bg-amber-50 text-amber-600" : "text-zinc-600"
                )}
              >
                <Tag size={16} className="text-amber-500" />
                Perks Hub
              </button>
              <button 
                onClick={() => { onViewChange('planning'); setIsOpen(false); }}
                className={cn(
                  "text-left p-3 rounded-xl font-medium",
                  activeView === 'planning' ? "bg-amber-50 text-amber-600" : "text-zinc-600"
                )}
              >
                AI Planning
              </button>
              <button 
                onClick={() => { onViewChange('contact'); setIsOpen(false); }}
                className={cn(
                  "text-left p-3 rounded-xl font-medium flex items-center gap-2 w-full",
                  activeView === 'contact' ? "bg-amber-50 text-amber-600" : "text-zinc-600 hover:bg-zinc-50"
                )}
              >
                <MessageSquare size={16} />
                Contact Center
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// --- Topic Filter Component ---
function TopicFilter({ active, onChange }: { active: string, onChange: (t: string) => void }) {
  const topics = ["All", "Hidden Gems", "Meetups", "Tips & Tricks", "General"];
  return (
    <div id="topic-filter" className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
      {topics.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={cn(
            "px-6 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap border shadow-sm",
            active === t 
              ? "bg-zinc-900 text-white border-zinc-900 shadow-zinc-900/10" 
              : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50"
          )}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

// --- Comments Component ---
function CommentSection({ postId }: { postId: string }) {
  const { user } = useAuth();
  const { comments, loading, addComment } = useComments(postId);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;
    await addComment(newComment, user.uid, user.displayName || 'Anonymous', user.photoURL || '');
    setNewComment('');
  };

  return (
    <div id={`comments-${postId}`} className="mt-8 pt-8 border-t border-zinc-200">
      <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6">Discussion</h4>
      
      <div className="space-y-6 mb-8">
        {loading ? (
          <p className="text-zinc-400 text-xs animate-pulse">Loading thoughts...</p>
        ) : comments.length === 0 ? (
          <p className="text-zinc-400 text-sm italic">No one has shared their thoughts yet. Be the first!</p>
        ) : (
          comments.map(comment => (
            <div key={comment.id} className="flex gap-4">
              <img src={comment.authorPhoto} className="w-8 h-8 rounded-full flex-shrink-0" />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-zinc-900 text-sm font-semibold">{comment.authorName}</span>
                  <span className="text-zinc-400 text-[10px]">{comment.createdAt ? formatDistanceToNow(comment.createdAt.toDate()) : 'now'} ago</span>
                </div>
                <p className="text-zinc-700 text-sm leading-relaxed">{comment.content}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {user ? (
        <form onSubmit={handleSubmit} className="relative">
          <input 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add to the conversation..."
            className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 focus:outline-none focus:border-amber-500 transition-all"
          />
          <button 
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-amber-500 hover:text-amber-400 transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
      ) : (
        <p className="text-zinc-400 text-xs italic">Sign in to join the conversation.</p>
      )}
    </div>
  );
}

// --- Post Card Component ---
function PostCard({ post, onLike, onSelect }: { post: Post, onLike: (id: string) => void, onSelect: (post: Post) => void }) {
  // Helper to remove markdown images and links for a cleaner preview
  const getPreviewText = (text: string) => {
    return text
      .replace(/!\[.*?\]\(.*?\)/g, '') // Remove images
      .replace(/\[(.*?)\]\(.*?\)/g, '$1') // Remove links but keep text
      .replace(/[#*`]/g, '') // Remove other markdown symbols
      .trim();
  };

  return (
    <motion.div 
      id={`post-${post.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-white to-zinc-50/50 border border-zinc-200 rounded-2xl overflow-hidden hover:border-amber-300/50 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.1)] transition-all duration-500 group flex flex-col h-full cursor-pointer"
      onClick={() => onSelect(post)}
    >
      {post.imageUrl && (
        <div className="h-48 w-full overflow-hidden relative">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-sm ring-1 ring-zinc-100 flex items-center justify-center bg-zinc-100">
              {post.authorName === 'WanderNode Team' ? (
                <div className="bg-amber-500 w-full h-full flex items-center justify-center">
                  <Compass className="w-5 h-5 text-zinc-900" />
                </div>
              ) : (
                <img src={post.authorPhoto || ''} className="w-full h-full object-cover" />
              )}
            </div>
            <div>
              <h4 className="text-zinc-900 font-medium text-sm">{post.authorName}</h4>
              <p className="text-zinc-400 text-[10px]">{post.createdAt ? formatDistanceToNow(post.createdAt.toDate()) : 'just now'} ago</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-[9px] font-bold uppercase tracking-widest">
            {post.category}
          </span>
        </div>

        <h3 className="text-lg font-bold text-zinc-900 mb-2 leading-tight group-hover:text-amber-500 transition-colors line-clamp-2">{post.title}</h3>
        <p className="text-zinc-600 text-sm line-clamp-3 mb-6 flex-1">{getPreviewText(post.content)}</p>

        <div className="flex items-center gap-6 border-t border-zinc-100 pt-4 mt-auto">
          <button 
            onClick={(e) => { e.stopPropagation(); onLike(post.id); }}
            className="flex items-center gap-2 text-zinc-400 hover:text-pink-500 transition-colors"
          >
            <Heart className="w-4 h-4" />
            <span className="text-xs font-mono">0</span>
          </button>
          <div className="flex items-center gap-2 text-zinc-400 group-hover:text-amber-400 transition-colors">
            <MessageSquare className="w-4 h-4" />
            <span className="text-xs font-mono">Discuss</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// --- Post Detail Modal ---
function PostDetailModal({ post, isOpen, onClose, onLike }: { post: Post | null, isOpen: boolean, onClose: () => void, onLike: (id: string) => void }) {
  if (!post) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-white/95 backdrop-blur-xl z-50 overflow-y-auto"
          >
            <div className="min-h-screen py-12 px-4 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl bg-gradient-to-b from-white to-zinc-50 border border-zinc-200 rounded-[40px] p-8 md:p-12 relative h-fit shadow-2xl"
              >
                <button 
                  onClick={onClose}
                  className="absolute top-8 right-8 text-zinc-400 hover:text-zinc-900 transition-colors"
                >
                  <X />
                </button>

                <div className="mb-10">
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-widest mb-6 inline-block">
                    {post.category}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6 leading-[1.1] tracking-tighter">
                    {post.title}
                  </h1>
                  
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-zinc-200 flex items-center justify-center bg-zinc-100">
                      {post.authorName === 'WanderNode Team' ? (
                        <div className="bg-amber-500 w-full h-full flex items-center justify-center">
                          <Compass className="w-6 h-6 text-zinc-900" />
                        </div>
                      ) : (
                        <img src={post.authorPhoto || ''} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-zinc-900 font-bold">{post.authorName}</h4>
                      <p className="text-zinc-400 text-xs">Shared {post.createdAt ? formatDistanceToNow(post.createdAt.toDate()) : 'just now'} ago</p>
                    </div>
                  </div>

                  {post.imageUrl && (
                    <div className="w-full h-[400px] mb-10 rounded-[32px] overflow-hidden shadow-xl ring-1 ring-zinc-200/50">
                      <img 
                        src={post.imageUrl} 
                        alt={post.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>

                <div className="prose prose-amber max-w-none text-zinc-800 leading-relaxed text-lg mb-10">
                  <Markdown>{post.content}</Markdown>
                </div>

                <div className="flex items-center gap-6 border-y border-zinc-100 py-6 mb-8">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => onLike(post.id)}
                      className="flex items-center gap-2 text-zinc-500 hover:text-pink-500 transition-colors"
                    >
                      <Heart className="w-5 h-5" />
                      <span className="text-sm font-mono font-bold">0 Likes</span>
                    </button>
                  </div>
                  
                  <div className="h-4 w-px bg-zinc-200" />
                  
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Share:</span>
                    <div className="flex gap-2">
                       <button className="p-2 bg-zinc-50 hover:bg-amber-50 rounded-full text-zinc-400 hover:text-amber-600 transition-all border border-zinc-100">
                        <Share2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                <CommentSection postId={post.id} />
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// --- AI Mate Drawer ---
function AIMate() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const getAiHelp = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai/travel-mate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: `Help me with: ${prompt}` }),
      });
      const data = await res.json();
      setResponse(data.text);
    } catch (e) {
      console.error(e);
      setResponse("Sorry, I'm a bit lost at the moment!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-tr from-amber-600 via-amber-500 to-amber-400 rounded-full flex items-center justify-center shadow-[0_10px_40px_-10px_rgba(245,158,11,0.5)] hover:scale-110 transition-transform z-40 border-2 border-white/40"
      >
        <Sparkles className="text-white drop-shadow-md" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl border-l border-zinc-200 p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <Sparkles className="text-amber-500" />
                  <h2 className="text-2xl font-bold text-zinc-900 tracking-tighter">WanderBot</h2>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-zinc-900 transition-colors">
                  <X />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto mb-6 pr-2 scrollbar-thin scrollbar-thumb-zinc-100">
                {response ? (
                  <div className="prose prose-amber max-w-none prose-sm">
                    <Markdown>{response}</Markdown>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <Compass className="w-12 h-12 text-zinc-200 mb-4 animate-pulse" />
                    <p className="text-zinc-400 text-sm">Ask me about local secrets, cultural etiquette, or travel plans!</p>
                  </div>
                )}
              </div>

              <div className="relative">
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Need travel advice?"
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-zinc-900 text-sm focus:outline-none focus:border-amber-500 transition-all resize-none h-32"
                />
                <button 
                  onClick={getAiHelp}
                  disabled={loading || !prompt}
                  className="absolute bottom-4 right-4 bg-amber-500 p-2 rounded-xl text-white disabled:opacity-50 disabled:grayscale transition-all"
                >
                  <Send className={loading ? "animate-spin" : ""} size={18} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// --- Create Post Modal ---
function CreatePostModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { user } = useAuth();
  const { createPost } = useForum();
  const [formData, setFormData] = useState({ title: '', content: '', category: 'General' as Post['category'] });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await createPost({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      authorId: user.uid,
      authorName: user.displayName || 'Anonymous',
      authorPhoto: user.photoURL || ''
    });
    setFormData({ title: '', content: '', category: 'General' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-900/60 backdrop-blur-md z-50 pt-20"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 flex items-center justify-center pointer-events-none z-50 p-4"
          >
            <form 
              onSubmit={handleSubmit}
              className="bg-white border border-zinc-200 p-8 rounded-[40px] w-full max-w-2xl pointer-events-auto relative shadow-2xl"
            >
              <h2 className="text-3xl font-bold text-zinc-900 mb-6 tracking-tighter">Share your Journey</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-zinc-400 mb-2 font-bold">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {["Hidden Gems", "Meetups", "Tips & Tricks", "General"].map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFormData({ ...formData, category: cat as Post['category'] })}
                        className={cn(
                          "px-4 py-2 rounded-full text-xs font-semibold transition-all border",
                          formData.category === cat 
                            ? "bg-zinc-900 text-white border-zinc-900" 
                            : "bg-transparent text-zinc-600 border-zinc-200 hover:border-zinc-400"
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <input 
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Capture it with a title..."
                    className="w-full bg-transparent border-b border-zinc-200 py-4 text-2xl text-zinc-900 font-medium focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div>
                  <textarea 
                    required
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Tell us more about your discovery..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-3xl p-6 text-zinc-900 text-sm focus:outline-none focus:border-amber-500 transition-all h-48"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="submit"
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold h-14 rounded-full transition-all"
                  >
                    Publish Post
                  </button>
                  <button 
                    type="button"
                    onClick={onClose}
                    className="px-8 border border-zinc-200 hover:border-zinc-300 text-zinc-600 font-bold h-14 rounded-full transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// --- AI Planning Page ---
const POPULAR_PLANNING_CITIES = [
  "Amsterdam, Netherlands",
  "Austin, USA",
  "Bali, Indonesia",
  "Bangkok, Thailand",
  "Barcelona, Spain",
  "Berlin, Germany",
  "Budapest, Hungary",
  "Buenos Aires, Argentina",
  "Cape Town, South Africa",
  "Chiang Mai, Thailand",
  "Copenhagen, Denmark",
  "Dahab, Egypt",
  "Dubai, UAE",
  "Dublin, Ireland",
  "Florence, Italy",
  "Hanoi, Vietnam",
  "Ho Chi Minh City, Vietnam",
  "Ibiza, Spain",
  "Istanbul, Turkey",
  "Krakow, Poland",
  "Kyoto, Japan",
  "Lisbon, Portugal",
  "London, UK",
  "Los Angeles, USA",
  "Madrid, Spain",
  "Medellín, Colombia",
  "Melbourne, Australia",
  "Mexico City, Mexico",
  "Miami, USA",
  "Montreal, Canada",
  "Munich, Germany",
  "New York, USA",
  "Paris, France",
  "Phuket, Thailand",
  "Prague, Czech Republic",
  "Reykjavik, Iceland",
  "Rio de Janeiro, Brazil",
  "Rome, Italy",
  "San Francisco, USA",
  "Seoul, South Korea",
  "Singapore",
  "Split, Croatia",
  "Stockholm, Sweden",
  "Sydney, Australia",
  "Taipei, Taiwan",
  "Tallinn, Estonia",
  "Tbilisi, Georgia",
  "Tokyo, Japan",
  "Toronto, Canada",
  "Valencia, Spain",
  "Vancouver, Canada",
  "Vienna, Austria"
];

function AIPlanningPage() {
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('5');
  const [interests, setInterests] = useState<string[]>([]);
  const [itinerary, setItinerary] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const interestOptions = ["Culture", "Nature", "Nightlife", "History", "Budget", "Luxury", "Photography", "Food"];

  const featuredDestinations = [
    {
      name: "Tokyo, Japan",
      image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=800",
      tagline: "Ultra-modern neon meets ancient shrine paths.",
      suggestedInterests: ["Culture", "Food", "Photography"],
      recommendedDuration: "7"
    },
    {
      name: "Rome, Italy",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=800",
      tagline: "Eternal archives, culinary hubs & majestic history.",
      suggestedInterests: ["Culture", "History", "Food"],
      recommendedDuration: "5"
    },
    {
      name: "Lisbon, Portugal",
      image: "https://images.unsplash.com/photo-1509840141065-e275de347f61?auto=format&fit=crop&q=80&w=800",
      tagline: "Maritime heritage and thriving modern tech scene.",
      suggestedInterests: ["Culture", "Nightlife", "Luxury"],
      recommendedDuration: "5"
    },
    {
      name: "Medellín, Colombia",
      image: "https://images.unsplash.com/photo-1599831738722-e3a479ffce84?auto=format&fit=crop&q=80&w=800",
      tagline: "Beautiful valley trails and legendary cafe culture.",
      suggestedInterests: ["Nature", "Nightlife", "Budget"],
      recommendedDuration: "7"
    },
    {
      name: "Bali, Indonesia",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
      tagline: "Tropical workspace setups and serene ocean temples.",
      suggestedInterests: ["Nature", "Budget", "Photography"],
      recommendedDuration: "10"
    }
  ];

  const handleSelectFeatured = (city: typeof featuredDestinations[number]) => {
    setDestination(city.name);
    setDuration(city.recommendedDuration);
    setInterests(city.suggestedInterests);
  };

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const generateItinerary = async () => {
    if (!destination) return;
    setLoading(true);
    setItinerary('');
    try {
      const res = await fetch('/api/ai/travel-mate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: `Plan a ${duration}-day trip to ${destination}. My interests are: ${interests.join(', ')}. Please provide a detailed daily itinerary with local secrets and cultural tips.` 
        }),
      });
      const data = await res.json();
      setItinerary(data.text);
    } catch (e) {
      console.error(e);
      setItinerary("Sorry, I couldn't generate your plan right now. Let's try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 space-y-16">
      
      {/* Dynamic Header Design with Warm tones & Background texture */}
      <div className="relative bg-zinc-900 text-white rounded-[40px] p-8 md:p-16 shadow-2xl border border-zinc-800">
        <div className="absolute inset-0 overflow-hidden rounded-[40px] pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#3f3f4610_1px,transparent_1px),linear-gradient(to_bottom,#3f3f4610_1px,transparent_1px)] bg-[size:3rem_3rem]" />
          <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full" />
          <div className="absolute -left-24 -top-24 w-96 h-96 bg-yellow-500/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-500 px-4 py-1.5 rounded-full">
            <Sparkles size={14} className="animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Unlimited Cloud Processing</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none italic uppercase">
            AI VENTURE <span className="text-amber-500 not-italic">PLANNER.</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto font-medium leading-relaxed leading-snug">
            Draft your dream remote workspace adventure. Tell us where you want to go, or enter your desires into our giant search bar to map local treasures instantly.
          </p>

          <div className="h-4" />

          {/* Majestic Premium Search Bar */}
          <div className="relative w-full max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-zinc-400" />
            </div>
            <input 
              type="text"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              placeholder="Type destination, e.g. Tokyo, Rome, Lisbon..."
              className="w-full bg-zinc-950/80 border border-zinc-800 focus:border-amber-500 rounded-3xl pl-14 pr-36 py-4.5 text-sm md:text-base focus:outline-none focus:ring-4 focus:ring-amber-500/15 placeholder-zinc-500 transition-all font-medium text-white shadow-inner"
            />
            <div className="absolute inset-y-1.5 right-1.5 flex items-center">
              <button
                onClick={generateItinerary}
                disabled={loading || !destination}
                className="h-full bg-amber-500 text-zinc-950 hover:bg-white hover:scale-105 font-black uppercase text-[10px] tracking-wider px-6 rounded-2xl transition-all flex items-center gap-2 disabled:opacity-40 disabled:hover:scale-100 disabled:bg-zinc-800 disabled:text-zinc-500"
              >
                {loading ? <Compass className="animate-spin w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                Craft Plan
              </button>
            </div>

            {/* Auto-suggest dropdown of popular global hubs */}
            {showSuggestions && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-50 text-left divide-y divide-zinc-900 max-h-64 overflow-y-auto">
                <div className="px-4 py-2 text-[10px] uppercase tracking-wider font-bold text-zinc-500 bg-zinc-900/60 flex justify-between">
                  <span>Nomad Destinations</span>
                  <span className="text-amber-500/90 text-[9px] lowercase font-normal italic">WanderNode handles any city/country!</span>
                </div>
                {POPULAR_PLANNING_CITIES.filter(city => 
                  !destination || city.toLowerCase().includes(destination.toLowerCase())
                ).slice(0, 10).map(city => (
                  <button
                    key={city}
                    onMouseDown={() => {
                      setDestination(city);
                      setShowSuggestions(false);
                    }}
                    className="w-full px-5 py-3 text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors flex items-center gap-2.5"
                  >
                    <MapPin size={12} className="text-amber-500 shrink-0" />
                    <span className="truncate">{city}</span>
                  </button>
                ))}
                {POPULAR_PLANNING_CITIES.filter(city => 
                  !destination || city.toLowerCase().includes(destination.toLowerCase())
                ).length === 0 && (
                  <div className="px-5 py-4 text-center text-xs text-zinc-500">
                    Press <span className="text-amber-500">Craft Plan</span> with any custom location globally!
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Featured Destinations Row with Visual Cards */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-500">Curator Picks</span>
            <h3 className="text-2xl font-black text-zinc-900 uppercase tracking-tight">
              POPULAR <span className="font-light">DESTINATIONS.</span>
            </h3>
            <p className="text-zinc-500 text-xs font-semibold">Select an icon-destination to pre-fill the form with curated settings instantly.</p>
          </div>
          <div className="flex gap-1.5 text-zinc-400 font-mono text-[10px] uppercase font-bold items-center bg-zinc-50 px-3 py-1.5 rounded-lg border border-zinc-200 self-start md:self-auto">
            <Sparkles size={12} className="text-amber-500" /> Click to Populate
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {featuredDestinations.map((city) => (
            <button
              key={city.name}
              onClick={() => handleSelectFeatured(city)}
              className={cn(
                "group relative h-48 rounded-[28px] overflow-hidden text-left border focus:outline-none transition-all duration-300 bg-zinc-950",
                destination === city.name 
                  ? "border-amber-500 ring-2 ring-amber-500/20 scale-[0.98] shadow-lg shadow-amber-500/10" 
                  : "border-zinc-800 hover:border-zinc-700 hover:shadow-xl hover:shadow-zinc-900/10 hover:-translate-y-1"
              )}
            >
              {/* Background Cover representation (Unsplash Image) */}
              <img 
                src={city.image} 
                alt={city.name} 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 pointer-events-none opacity-85"
              />
              {/* Gradient tint overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
              
              {/* Card Contents */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end z-10 space-y-1">
                <h4 className="text-white font-black text-lg tracking-tight leading-snug">{city.name}</h4>
                <p className="text-zinc-350 text-[9px] font-medium leading-normal line-clamp-2 md:block hidden">{city.tagline}</p>
                <div className="flex gap-1 pt-1.5 flex-wrap">
                  {city.suggestedInterests.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[7px] font-black uppercase text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Itinerary Display Panel */}
      <div className="w-full">
        {/* Dynamic Display panel for the resulting Itinerary */}
        <div className="w-full flex flex-col">
          <div className="bg-white border border-zinc-200 rounded-[40px] p-8 md:p-12 min-h-[500px] shadow-sm relative overflow-hidden flex flex-col justify-between">
            
            {itinerary ? (
              <motion.div 
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-amber max-w-none flex-1 overflow-y-auto"
              >
                <div className="border-b border-zinc-100 pb-6 mb-8 flex justify-between items-center">
                  <div>
                    <h3 className="text-xs font-black uppercase text-amber-500 tracking-widest">WanderNode AI Itinerary</h3>
                    <h2 className="text-3xl font-black text-zinc-900 tracking-tight uppercase leading-none mt-1">
                      TRIP TRACE: <span className="font-light">{destination}</span>
                    </h2>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400">
                    <Compass size={18} />
                  </span>
                </div>
                
                <div className="markdown-body text-zinc-700 leading-relaxed text-sm space-y-4 font-normal">
                  <Markdown>{itinerary}</Markdown>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center my-auto">
                {loading ? (
                  <div className="space-y-6">
                    <div className="flex justify-center gap-2">
                      <motion.div 
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }} 
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-3.5 h-3.5 bg-amber-500 rounded-full" 
                      />
                      <motion.div 
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }} 
                        transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
                        className="w-3.5 h-3.5 bg-amber-500 rounded-full" 
                      />
                      <motion.div 
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }} 
                        transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
                        className="w-3.5 h-3.5 bg-amber-500 rounded-full" 
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-zinc-900 font-extrabold uppercase tracking-widest text-[10px]">Scanning the global database...</p>
                      <p className="text-zinc-400 text-xs font-medium">Pulling workspace highlights and local transit secrets...</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 max-w-md">
                    {/* Visual Placeholder Graphic */}
                    <div className="relative w-32 h-32 mx-auto flex items-center justify-center bg-zinc-50 rounded-full border border-zinc-150">
                      <div className="absolute inset-2 border-2 border-dashed border-zinc-250 rounded-full animate-spin" style={{ animationDuration: '40s' }} />
                      <MapPin className="text-zinc-300 w-12 h-12 relative z-10" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-black text-zinc-900 tracking-tight uppercase">Ready for your itinerary?</h4>
                      <p className="text-zinc-500 text-xs leading-relaxed font-semibold">
                        Fill in your destination or select one of our curated hub cards above, and let WanderNode's AI handle the mapping. No heavy configuration needed.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Nice decorative footer branding for the card */}
            <div className="mt-8 pt-6 border-t border-zinc-100 flex justify-between items-center text-zinc-400 text-[10px] uppercase font-bold tracking-wider font-mono">
              <span>WanderNode GPS — v2.5</span>
              <span className="flex items-center gap-1"><Sparkles size={11} className="text-amber-500" /> AI Powered</span>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Hotspots Page ---
function HotspotsPage() {
  const destinations = [
    {
      name: "Bali, Indonesia",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
      description: "The ultimate digital nomad paradise with world-class coworking and tropical vibes.",
      deals: {
        flights: "https://klook.tpo.lu/OO4eZaew",
        hotels: "https://klook.tpo.lu/OO4eZaew",
        tours: "https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode"
      }
    },
    {
      name: "Lisbon, Portugal",
      image: "https://images.unsplash.com/photo-1509840141065-e275de347f61?auto=format&fit=crop&q=80&w=800",
      description: "A perfect blend of history, tech community, and surf culture on the Atlantic coast.",
      deals: {
        flights: "https://klook.tpo.lu/OO4eZaew",
        hotels: "https://klook.tpo.lu/OO4eZaew",
        tours: "https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode"
      }
    },
    {
      name: "Kyoto, Japan",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800",
      description: "Serene temples and high-tech efficiency. Ideal for deep work and cultural immersion.",
      deals: {
        flights: "https://klook.tpo.lu/OO4eZaew",
        hotels: "https://klook.tpo.lu/OO4eZaew",
        tours: "https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode"
      }
    },
    {
      name: "Medellin, Colombia",
      image: "https://images.unsplash.com/photo-1599831738722-e3a479ffce84?auto=format&fit=crop&q=80&w=800",
      description: "The city of eternal spring, offering incredible mountain views and a buzzing nightlife.",
      deals: {
        flights: "https://klook.tpo.lu/OO4eZaew",
        hotels: "https://klook.tpo.lu/OO4eZaew",
        tours: "https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode"
      }
    },
    {
      name: "Dahab, Egypt",
      image: "https://images.unsplash.com/photo-1539768942893-daf53e448371?q=80&w=800",
      description: "A laid-back Red Sea sanctuary perfect for divers and nomads looking for slow living.",
      deals: {
        flights: "https://klook.tpo.lu/OO4eZaew",
        hotels: "https://klook.tpo.lu/OO4eZaew",
        tours: "https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode"
      }
    },
    {
      name: "Cape Town, South Africa",
      image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=800",
      description: "Stunning nature meets a thriving tech scene. Work between the mountain and the sea.",
      deals: {
        flights: "https://klook.tpo.lu/OO4eZaew",
        hotels: "https://klook.tpo.lu/OO4eZaew",
        tours: "https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode"
      }
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500 text-white px-4 py-1.5 rounded-full shadow-lg shadow-amber-500/20">
            <Sparkles size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Verified Locations</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter leading-none italic uppercase">
            NOMAD <span className="text-amber-500 not-italic">HOTSPOTS.</span>
          </h2>
          <p className="text-zinc-500 text-xl max-w-2xl font-medium tracking-tight">Curated destinations and the best deals for your next leap. Scroll right to explore more.</p>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => {
              const el = document.getElementById('dest-slider');
              if (el) el.scrollBy({ left: -400, behavior: 'smooth' });
            }}
            className="w-14 h-14 rounded-full border-2 border-zinc-100 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all shadow-xl shadow-zinc-200/50"
          >
            <ArrowRight className="rotate-180" size={24} />
          </button>
          <button 
            onClick={() => {
              const el = document.getElementById('dest-slider');
              if (el) el.scrollBy({ left: 400, behavior: 'smooth' });
            }}
            className="w-14 h-14 rounded-full border-2 border-zinc-100 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all shadow-xl shadow-zinc-200/50"
          >
            <ArrowRight size={24} />
          </button>
        </div>
      </div>

      <div 
        id="dest-slider"
        className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {destinations.map((dest, idx) => (
          <motion.div 
            key={dest.name}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="min-w-[320px] md:min-w-[450px] snap-center group"
          >
            <div className="bg-white border border-zinc-200 rounded-[48px] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-zinc-200 transition-all duration-700">
              <div className="h-72 overflow-hidden relative">
                <img src={dest.image} alt={dest.name} referrerPolicy="no-referrer" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-3xl font-black text-white tracking-tighter uppercase">{dest.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    <span className="text-white/70 text-[10px] uppercase font-black tracking-widest">Active Deals</span>
                  </div>
                </div>
              </div>
              <div className="p-10">
                <p className="text-zinc-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3">{dest.description}</p>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <a href={dest.deals.flights} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="group/link flex items-center justify-center gap-3 bg-zinc-50 hover:bg-zinc-900 hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase transition-all border border-zinc-100">
                      <Plane size={14} className="text-amber-500" />
                      Flights
                    </a>
                    <a href={dest.deals.hotels} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="group/link flex items-center justify-center gap-3 bg-zinc-50 hover:bg-zinc-900 hover:text-white py-4 rounded-2xl text-[10px] font-black uppercase transition-all border border-zinc-100">
                      <Hotel size={14} className="text-amber-500" />
                      Hotels
                    </a>
                  </div>
                  
                  <a 
                    href={dest.deals.tours} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    referrerPolicy="no-referrer" 
                    className="w-full flex items-center justify-center gap-3 bg-amber-500 text-white py-5 rounded-[24px] text-xs font-black uppercase hover:bg-zinc-900 transition-all shadow-lg shadow-amber-500/20 group/btn"
                  >
                    Explore Local Experiences
                    <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="w-full mt-20">
        <div className="bg-zinc-900 rounded-[48px] p-8 md:p-16 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-full h-full bg-amber-500/[0.03] blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none transition-all group-hover:bg-amber-500/20" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full mb-8">
                <Heart size={16} className="fill-amber-400" />
                <span className="text-[12px] font-bold uppercase tracking-[0.2em]">Travel Protection</span>
              </div>
              <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6 leading-[0.9]">THE NOMAD <br/> <span className="text-amber-500 text-5xl md:text-7xl">INSURANCE.</span></h3>
              <p className="text-zinc-400 text-lg mb-10 leading-relaxed max-w-xl">Global travel medical insurance powered by Klook. Whether you are scaling peaks or working from a beach café, stay protected against the unexpected.</p>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <a 
                  href="https://klook.tpo.lu/OO4eZaew" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  referrerPolicy="no-referrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-amber-500 text-zinc-900 px-10 py-5 rounded-[24px] font-black uppercase text-sm hover:scale-105 hover:bg-amber-400 active:scale-95 transition-all shadow-[0_20px_40px_-10px_rgba(245,158,11,0.3)]"
                >
                  Get Your Quote
                  <Send size={18} />
                </a>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-zinc-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                      </div>
                    ))}
                  </div>
                  <p className="text-zinc-500 text-xs font-medium italic">5k+ nomads insured</p>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex w-full max-w-[400px] aspect-square bg-gradient-to-br from-zinc-800/50 to-zinc-900 border border-white/5 rounded-[64px] items-center justify-center relative group-hover:border-amber-500/30 transition-colors">
               <Compass className="w-48 h-48 text-amber-500/10 absolute animate-pulse rotate-12" />
               <Globe className="w-32 h-32 text-amber-500 relative z-10 transition-transform duration-1000 group-hover:rotate-[360deg]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Main App Component ---
// --- Contact Us Section Component ---
function ContactSection() {
  return (
    <section id="contact-us" className="py-32 px-4 bg-zinc-900 text-white border-t border-zinc-800 relative overflow-hidden">
      {/* Blurred travel landscape background */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-25 blur-[6px] pointer-events-none scale-105"
      />
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-amber-500 text-white px-4 py-1.5 rounded-full mb-6 shadow-lg shadow-amber-500/20">
            <Sparkles size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Help Desk</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-white leading-tight">
            WORLDWIDE <span className="text-amber-500 italic block md:inline">CONNECTION.</span>
          </h2>
          <p className="text-zinc-300 text-lg max-w-2xl mx-auto font-medium">Our team is ready to help you navigate your next destination. Reach out and join the collective.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            {/* Help Desk Widget / Logo */}
            <div className="bg-white border border-zinc-200 rounded-[32px] p-6 shadow-xl shadow-zinc-200/40 hover:shadow-2xl hover:shadow-amber-500/5 hover:border-amber-500/50 transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between relative z-10 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-zinc-950 rounded-2xl flex items-center justify-center text-amber-500 group-hover:scale-105 transition-transform duration-300">
                    <Headphones size={26} className="animate-pulse" style={{ animationDuration: '3s' }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-amber-500/10 text-amber-600 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">Support</span>
                      <span className="text-[10px] text-zinc-400 font-semibold">24/7 Desk</span>
                    </div>
                    <h4 className="text-base font-black text-zinc-900 uppercase tracking-tight mt-0.5">WanderNode Customer Care</h4>
                    <p className="text-xs text-zinc-400 font-medium">Assistenza e supporto per nomadi digitali</p>
                  </div>
                </div>

                <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400 group-hover:bg-amber-100 group-hover:text-amber-500 transition-colors">
                  <span className="text-xs font-bold leading-none">WN</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[40px] border border-zinc-200 shadow-xl shadow-zinc-200/50 group hover:border-amber-500/50 transition-all">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 bg-zinc-900 rounded-3xl flex items-center justify-center shadow-2xl group-hover:bg-amber-500 transition-colors">
                  <MessageSquare className="text-amber-500 group-hover:text-white" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900">Direct Comms</h3>
                  <p className="text-zinc-400 text-sm">Average response: 2h</p>
                </div>
              </div>
              <div className="space-y-4">
                <a href="mailto:wandernodesupport@gmail.com" className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl hover:bg-amber-50 transition-colors group/link">
                  <span className="text-zinc-600 font-bold">Inquiries</span>
                  <span className="text-amber-600 text-sm font-mono flex items-center gap-2">
                    wandernodesupport@gmail.com
                    <Send size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </span>
                </a>
              </div>
            </div>

            <div className="bg-amber-500 p-10 rounded-[40px] text-zinc-900 relative overflow-hidden group">
              <Compass className="absolute -bottom-10 -right-10 w-48 h-48 text-black/10 rotate-12 transition-transform group-hover:rotate-45 duration-1000" />
              <h3 className="text-2xl font-black mb-4 relative z-10 tracking-tight">NOMAD OFFICE.</h3>
              <p className="font-medium text-black/70 mb-6 relative z-10 leading-relaxed">We operate as a fully remote team across 12 time zones. Wherever you are, we're likely awake.</p>
              <div className="flex items-center gap-2 relative z-10 font-bold text-xs uppercase tracking-widest bg-black/10 w-fit px-4 py-2 rounded-full">
                 <Globe size={14} />
                 Distributed Collective
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form className="bg-white border border-zinc-200 p-10 md:p-16 rounded-[48px] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -mr-16 -mt-16" />
              <div className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-xs uppercase font-black tracking-widest text-zinc-400 ml-1">Full Name</label>
                    <input type="text" placeholder="John Nomad" className="w-full bg-zinc-50 border-2 border-zinc-100 rounded-2xl px-6 py-5 text-zinc-900 focus:outline-none focus:border-amber-500 focus:bg-white transition-all font-medium" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs uppercase font-black tracking-widest text-zinc-400 ml-1">Email Address</label>
                    <input type="email" placeholder="john@discovery.com" className="w-full bg-zinc-50 border-2 border-zinc-100 rounded-2xl px-6 py-5 text-zinc-900 focus:outline-none focus:border-amber-500 focus:bg-white transition-all font-medium" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs uppercase font-black tracking-widest text-zinc-400 ml-1">Your Inquiry</label>
                  <textarea placeholder="How can we help you track the unknown?" rows={5} className="w-full bg-zinc-50 border-2 border-zinc-100 rounded-[32px] px-6 py-5 text-zinc-900 focus:outline-none focus:border-amber-500 focus:bg-white transition-all resize-none font-medium"></textarea>
                </div>
                <button type="submit" className="w-full bg-zinc-900 hover:bg-amber-500 text-white font-black h-20 rounded-[28px] transition-all group flex items-center justify-center gap-4 shadow-2xl shadow-zinc-900/20 active:scale-[0.98]">
                  <span className="text-lg">INITIALIZE CONTACT</span>
                  <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Jobs Page ---
function JobsPage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('wandernode_jobs_subscribed');
      if (saved) {
        setSubscribed(true);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      try {
        localStorage.setItem('wandernode_jobs_subscribed', 'true');
        localStorage.setItem('wandernode_beta_email', email);
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <div className="relative bg-zinc-950 text-white rounded-[48px] p-8 md:p-16 overflow-hidden shadow-2xl border border-zinc-800">
        {/* Background Decorative Grid and Lights */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
        
        {/* Under Construction Construction Lines / Caution styling */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-zinc-950 to-amber-500 opacity-85" />
        
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 border border-amber-500/30 px-5 py-2 rounded-full animate-pulse shadow-lg shadow-amber-500/5">
            <div className="w-2.5 h-2.5 bg-amber-500 rounded-full" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">UNDER CONSTRUCTION / PAGE COMING SOON</span>
          </div>

          {/* Large Hero */}
          <div className="space-y-4">
            <h2 className="text-5xl md:text-8xl font-black tracking-tight leading-none uppercase italic">
              REMOTE <span className="text-amber-500 not-italic">JOBS.</span>
            </h2>
            <h3 className="text-zinc-400 font-mono text-xs uppercase tracking-[0.25em]">Curating hyper-lucrative async opportunities for globetrotters</h3>
          </div>

          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent my-4" />

          {/* Description */}
          <p className="text-zinc-400 text-lg md:text-xl font-medium tracking-tight max-w-2xl leading-relaxed">
            We are designing the ultimate, zero-friction remote jobs aggregator. Every single position listed will be hand-verified, classified by genuine timezone tolerance, and direct-connected to hiring founders. No middlemen agencies, no outdated postings.
          </p>

          {/* Interactive Terminal / Under Construction Status list */}
          <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl p-6 text-left font-mono text-xs space-y-3 shadow-2xl relative">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-3 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
              <span className="text-[10px] text-zinc-600 ml-2">jobs_indexer_service.py</span>
            </div>
            
            <div className="space-y-2 text-zinc-400">
              <div className="flex justify-between items-center">
                <span>$ init-crawler --module=jobs-board</span>
                <span className="text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded text-[10px] font-bold">READY</span>
              </div>
              <div className="flex justify-between items-center">
                <span>$ verify-timezone-overlap --strict</span>
                <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded text-[10px] font-bold">OK</span>
              </div>
              <div className="flex justify-between items-center">
                <span>$ deploy-talent-vetting-agents</span>
                <span className="text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded text-[10px] font-bold">PENDING API</span>
              </div>
              <div className="flex justify-between items-center">
                <span>$ module_status --current</span>
                <span className="text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded text-[10px] font-bold">CONSTRUCTING...</span>
              </div>
            </div>
          </div>

          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent my-4" />

          {/* Interactive Signup Form */}
          <div className="w-full max-w-xl bg-zinc-950 border border-zinc-800/80 p-8 rounded-4xl relative overflow-hidden shadow-2xl">
            {subscribed ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4 space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-amber-500 text-zinc-950 flex items-center justify-center mx-auto mb-2 font-black text-xl">
                  ✓
                </div>
                <h4 className="text-lg font-bold tracking-tight text-white">Your invite has been reserved!</h4>
                <p className="text-zinc-500 text-xs max-w-sm mx-auto">We've saved your developer access token to this browser. You'll be the first to test drive this board upon launch.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <p className="text-xs font-black uppercase text-amber-500 tracking-wider">Join 500+ nomads on the private whitelist</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-zinc-900 border border-zinc-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-2xl px-5 py-4 text-sm font-medium text-white outline-none transition-all placeholder-zinc-600"
                  />
                  <button 
                    type="submit"
                    className="bg-amber-500 text-zinc-950 hover:bg-white hover:scale-105 active:scale-95 transition-all px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest whitespace-nowrap shrink-0"
                  >
                    Get Early Access
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<'forum' | 'planning' | 'hotspots' | 'jobs' | 'contact' | 'perks'>('forum');
  const [filter, setFilter] = useState('All');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const { user } = useAuth();
  const { posts, loading, likePost } = useForum();
  const featuredPosts: Post[] = [
    {
      id: "featured-1",
      title: "5 SECRET EUROPEAN DESTINATIONS FOR DIGITAL NOMADS ON A BUDGET",
      imageUrl: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1200&auto=format&fit=crop",
      content: `Europe isn't just about expensive capitals like Paris or London. If you're a #DigitalNomad looking for the perfect blend of #Culture, fast Wi-Fi, and low living costs, you need to check out these **hidden gems**. 

Each of these cities offers a unique lifestyle that balances work and exploration without breaking the bank.

---

### 1. **BANSKO, BULGARIA** 
Nestled at the foot of the Pirin Mountains, **Bansko** has transformed from a ski resort into one of Europe's most vibrant nomad hubs. 
- **Cost:** Monthly coworking memberships starting at €100.
- **Housing:** Apartments often under €400.
- **Community:** Incredibly tight-knit, with weekly events ranging from hiking to wine tasting.

### 2. **VALENCIA, SPAIN**
The perfect alternative to Barcelona. It offers the same Mediterranean lifestyle, incredible food (it's the home of Paella!), and beautiful beaches, but at a **fraction of the cost**. The city is extremely bike-friendly and has some of the best high-speed internet infrastructure in Spain.

### 3. **TBILISI, GEORGIA**
A unique blend of ancient history and cutting-edge modernism. Georgia's nomad-friendly visa policies (one year for most nationalities) make it a dream destination. The **cafe culture** is thriving, and the mountain scenery is just a short drive away.

### 4. **PORTO, PORTUGAL**
While Lisbon is getting crowded, **Porto** offers a more authentic, gritty, and romantic vibe. The hills are steep, the wine is world-famous, and the rainy days are the perfect excuse to get some deep work done in a historic library turned cafe.

### 5. **KRAKOW, POLAND**
One of the most beautiful cities in Central Europe. It's affordable, safe, and filled with students and professionals. Krakow's "Old Town" is a UNESCO World Heritage site, and the nightlife is legendary.

---

### **PRO NOMAD TIP:**
Always check the "coworking-to-cafe" ratio before you land. Cities like Bansko are built around dedicated spaces, while Valencia is more about working from beautiful sun-drenched terraces.

To make the most of your trip and find the best local experiences, check out these [exclusive tours and activities across Europe](https://klook.tpk.lv/gNVARyY4). You can also find a curated selection of our favorite activities in the [WanderNode Viator Shop](https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode).`,
      category: "Hidden Gems",
      authorName: "WanderNode Team",
      authorPhoto: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=100&h=100",
      createdAt: { toDate: () => new Date() },
      likesCount: 0,
      authorId: "admin"
    },
    {
      id: "featured-2",
      title: "THE ULTIMATE TOKYO GUIDE: HIDDEN TEMPLES & STREET FOOD SECRETS",
      imageUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200&auto=format&fit=crop",
      content: `Tokyo is a city of layers. Beyond the neon lights of Shibuya and the chaos of Shinjuku, there's a world of quiet temples, wooden houses, and legendary street food stalls that only locals know about. 

To truly experience **Tokyo**, you have to slow down and look into the small alleys.

---

### **THE YANAKA DISTRICT (OLD TOKYO)**
If you're visiting Japan this year, don't miss the **Yanaka Ginza** district. This area survived the bombings of WWII, preserving a glimpse of 'Old Tokyo' (Shitamachi). It's famous for its "Cat Street," traditional snacks, and the Yanaka Cemetery—one of the most beautiful and peaceful spots in the city.

### **SECRET EATS IN OMOIDE YOKOCHO**
Affectionately known as "Piss Alley," this tiny network of corridors near Shinjuku station is packed with miniature izakayas. Most only seat 5 or 6 people. 
- **Order:** Yakitori (grilled chicken skewers).
- **Drink:** A classic Japanese highball.

### **LOGISTICS FOR SUCCESS**
The transport system is efficient but can be overwhelming. Always have a Suica or Pasmo card ready on your phone.

I highly recommend grabbing your [Japan Rail Pass or booking local attraction tickets here](https://klook.tpk.lv/gNVARyY4) to save time and money. For a more personalized experience, check out our [Tokyo curated tours on Viator](https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode). 

**Remember:** In Tokyo, the best experiences are often found in the smallest alleys. Don't be afraid to enter a door on the 4th floor of a nameless building—that's usually where the best bars are.`,
      category: "Tips & Tricks",
      authorName: "WanderNode Team",
      authorPhoto: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=100&h=100",
      createdAt: { toDate: () => new Date() },
      likesCount: 0,
      authorId: "admin-2"
    },
    {
      id: "featured-3",
      title: "BALI BEYOND THE SURFACE: EXPLORING THE UNTAMED NORTH AND EAST",
      imageUrl: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=1200&auto=format&fit=crop",
      content: `Bali is synonymous with its crowded beaches and bustling nomad hotspots like Canggu. However, the true spirit of the **Island of the Gods** lies in its less-traveled corners.

---

### **THE MOUNTAINS OF MUNDUK**
High in the northern highlands, **Munduk** offers a refreshing escape. This area is a trekker's paradise, famous for:
- **Coffee Plantations:** Sprawling green landscapes.
- **Waterfalls:** The majestic Munduk Waterfall.
- **Vibe:** Wake up to the sound of roosters and the scent of clove trees.

### **SIDEMEN: THE BALI OF YESTERDAY**
Sidemen is a sea of emerald green rice terraces located in the shadow of **Mount Agung**. It's the perfect place to disconnect and watch local weavers create traditional 'Songket' fabrics.

### **AMED: A DIVER'S HIDDEN PARADISE**
On the far eastern tip, **Amed** is a peaceful alternative. 
- **Activity:** Diving at the USAT Liberty Wreck.
- **Sunset:** Watch the sun go down over the Bali Sea from a local 'Warung'.

### **CULTURAL ETIQUETTE**
When visiting temples, always wear a sarong and sash. Respect for local customs is deeply appreciated.

Ready to explore? Check out our [Bali Adventure Guide and local activity bookings](https://klook.tpk.lv/gNVARyY4). You can also find specialized trekking and cultural tours in our [WanderNode Viator Shop](https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode).`,
      category: "Hidden Gems",
      authorName: "WanderNode Team",
      authorPhoto: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=100&h=100",
      createdAt: { toDate: () => new Date() },
      likesCount: 0,
      authorId: "admin-3"
    },
    {
      id: "featured-4",
      title: "PATAGONIA MASTERY: TREKKING THE LEGENDARY W CIRCUIT",
      imageUrl: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1200&auto=format&fit=crop",
      content: `Patagonia is the ultimate bucket-list destination. **Torres del Paine National Park** is home to some of the most dramatic landscapes on Earth. The 'W Trek' is the park's most iconic route.

---

### **CONQUERING THE FRENCH VALLEY**
The middle section of the 'W' takes you into an amphitheater of granite walls and hanging glaciers. Listen closely for the thunderous sound of ice breaking off the mountains.

### **THE MAJESTIC GREY GLACIER**
The western arm leads to the **Grey Glacier**. Taking a boat ride or kayaking near these ancient walls of blue ice is a once-in-a-lifetime experience.

### **SUNRISE AT THE BASE OF THE TORRES**
Start at 4 AM to reach the Base of the Towers (Las Torres) by sunrise. Watching the first light hit the iconic granite spires is the spiritual peak of the journey.

---

### **SURVIVAL TIPS FOR THE WILD SOUTH**
- **Weather:** You can experience all four seasons in a single hour.
- **Gear:** High-quality waterproof gear is non-negotiable.
- **Booking:** Campsites fill up months in advance during the peak summer (Dec-Feb).

Planning your trek? Secure your [Patagonia logistics and park passes here](https://klook.tpk.lv/gNVARyY4). For guided expeditions and gear rentals, explore our [curated Patagonia collection on Viator](https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode).`,
      category: "Tips & Tricks",
      authorName: "WanderNode Team",
      authorPhoto: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=100&h=100",
      createdAt: { toDate: () => new Date() },
      likesCount: 0,
      authorId: "admin-4"
    }
  ];

  const allPosts = [...featuredPosts, ...posts].map(p => ({ ...p, likesCount: 0 }));
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'jobs') setView('jobs');
      else if (hash === 'planning') setView('planning');
      else if (hash === 'hotspots') setView('hotspots');
      else if (hash === 'perks' || hash === 'sconti') setView('perks');
      else if (hash === 'contact' || hash === 'contact-us') setView('contact');
      else if (hash === 'forum') setView('forum');
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    const currentHash = window.location.hash.replace('#', '');
    if (view && view !== currentHash) {
      if (view === 'forum') {
        window.history.pushState(null, '', window.location.pathname);
      } else {
        window.location.hash = view;
      }
    }
  }, [view]);

  const filteredPosts = filter === 'All' ? allPosts : allPosts.filter(p => p.category === filter);

  return (
    <div id="wandernode-root" className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-zinc-50/50 to-zinc-100/50 text-zinc-900 selection:bg-amber-500/30">
      <Navbar activeView={view} onViewChange={setView} />
      
      <AnimatePresence mode="wait">
        {view === 'forum' ? (
          <motion.div
            key="forum-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Hero Section */}
            <section id="hero" className="pt-32 pb-20 px-4 overflow-hidden relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-amber-500/[0.03] blur-[150px] rounded-full pointer-events-none" />
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-zinc-200/20 blur-[100px] rounded-full pointer-events-none" />
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-zinc-200/20 blur-[100px] rounded-full pointer-events-none" />
              
              <div className="max-w-7xl mx-auto text-center relative">
                {/* Decorative background image behind heading */}
                <div className="absolute inset-0 flex items-center justify-center -z-10 pointer-events-none overflow-hidden">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 0.25, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-[1000px] h-[600px] bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center rounded-3xl blur-xl opacity-20"
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-[0.9]">
              TRACK THE <br/> <span className="bg-gradient-to-r from-amber-400 via-amber-600 to-amber-500 bg-clip-text text-transparent drop-shadow-sm">UNKNOWN.</span>
            </h1>
                  <p className="max-w-xl mx-auto text-zinc-500 text-lg md:text-xl font-medium tracking-tight mb-10">
                    The nomad collective for authentic experiences. Connect with locals, swap secrets, and navigate the globe with precision.
                  </p>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                  >
                    <button 
                      onClick={() => setSelectedPost(null)} 
                      className="w-full sm:w-auto px-8 py-4 bg-zinc-900 text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-zinc-900/20"
                    >
                      Browse Stories
                    </button>
                    <button 
                      onClick={() => setView('jobs')}
                      className="w-full sm:w-auto px-8 py-4 bg-white border border-zinc-200 text-zinc-900 rounded-2xl font-bold hover:bg-zinc-50 transition-all flex items-center justify-center gap-2 group"
                    >
                      <Briefcase className="text-amber-500 w-5 h-5" />
                      Remote Jobs
                    </button>
                    <button 
                      onClick={() => setView('planning')}
                      className="w-full sm:w-auto px-8 py-4 bg-zinc-50/50 border border-zinc-200 text-zinc-900 rounded-2xl font-bold hover:bg-zinc-100 transition-all flex items-center justify-center gap-2 group"
                    >
                      <Sparkles className="text-amber-500 w-5 h-5 group-hover:animate-pulse" />
                      AI Strategy Planner
                    </button>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Main Content Area */}
            <main id="main-content" className="max-w-7xl mx-auto px-4 pb-32">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <TopicFilter active={filter} onChange={setFilter} />
                
                <button 
                  onClick={() => user ? setIsPostModalOpen(true) : alert("Please sign in to post")}
                  className="flex items-center gap-2 bg-zinc-900 text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-xl shadow-zinc-900/20"
                >
                  <Plus size={20} />
                  Create Post
                </button>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <Compass className="w-12 h-12 text-amber-500 animate-spin" />
                  <p className="text-zinc-400 font-mono text-sm tracking-widest uppercase">Fetching the sphere...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div id="forum-feed" className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredPosts.map((post) => (
                      <PostCard key={post.id} post={post} onLike={likePost} onSelect={setSelectedPost} />
                    ))}
                  </div>

                  {/* Sidebar for Monetization/Affiliates */}
                  <aside className="lg:col-span-1 space-y-6">
                    <div className="bg-white/60 backdrop-blur-sm border border-zinc-200 rounded-3xl p-6 shadow-sm relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full -mr-16 -mt-16" />
                      <h4 className="text-amber-600 text-[10px] font-bold uppercase tracking-widest mb-4 relative z-10">Monetization Hub</h4>
                      <div className="space-y-4 relative z-10">
                        <div className="group/item cursor-pointer">
                          <a href="https://klook.tpo.lu/OO4eZaew" target="_blank" rel="noopener noreferrer">
                            <p className="text-zinc-900 text-sm font-bold group-hover/item:text-amber-600 transition-colors">Travelpayouts</p>
                            <p className="text-zinc-400 text-[10px] mt-1 line-clamp-2">Best flights, hotels, and car rentals deals for your next adventure.</p>
                          </a>
                        </div>
                        <div className="h-px bg-zinc-100" />
                        <div className="group/item cursor-pointer">
                          <a href="https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode" target="_blank" rel="noopener noreferrer">
                            <p className="text-zinc-900 text-sm font-bold group-hover/item:text-amber-600 transition-colors">Viator Tours</p>
                            <p className="text-zinc-400 text-[10px] mt-1 line-clamp-2">The official WanderNode partner shop for tours and activities worldwide.</p>
                          </a>
                        </div>
                      </div>

                      <div className="mt-8 pt-8 border-t border-zinc-100 relative z-10 space-y-3">
                        <h4 className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-1">Nomad Platform</h4>
                        
                        <button 
                          onClick={() => setView('jobs')}
                          className="w-full p-4 bg-zinc-50 border border-zinc-100 rounded-2xl group flex items-start gap-3 text-left hover:border-amber-500/40 transition-all"
                        >
                          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Briefcase className="text-amber-500 w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-zinc-900 text-sm font-bold group-hover:text-amber-600 transition-colors">Job Board</p>
                            <p className="text-zinc-400 text-[10px] mt-0.5">Find your next remote gig.</p>
                          </div>
                        </button>

                        <button 
                          onClick={() => setView('planning')}
                          className="w-full p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl group flex items-start gap-3 text-left hover:border-amber-500/40 transition-all"
                        >
                          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Sparkles className="text-white w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-zinc-900 text-sm font-bold group-hover:text-amber-600 transition-colors">AI Venturer</p>
                            <p className="text-zinc-400 text-[10px] mt-0.5">Plan your next expedition.</p>
                          </div>
                        </button>
                      </div>

                      <a href="https://www.viator.com/partner-shop/wandernode/?medium=link&medium_version=shop&campaign=WanderNode" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="block w-full mt-6">
                        <button className="w-full py-3 bg-gradient-to-r from-zinc-900 to-zinc-800 text-amber-400 text-xs font-bold rounded-xl hover:from-amber-600 hover:to-amber-500 hover:text-white transition-all shadow-lg shadow-zinc-900/10">
                          Explore Our Partner Shop
                        </button>
                      </a>
                    </div>

                    <div className="bg-white/40 backdrop-blur-sm border border-zinc-200 rounded-3xl p-6 shadow-sm">
                      <h4 className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-4">Top Explorers</h4>
                      <div className="space-y-4">
                        <p className="text-zinc-400 text-xs italic">Start sharing to climb the ranks!</p>
                      </div>
                    </div>
                  </aside>
                </div>
              )}
            </main>
          </motion.div>
        ) : view === 'planning' ? (
          <motion.div
            key="planning-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pt-24"
          >
            <AIPlanningPage />
          </motion.div>
        ) : view === 'hotspots' ? (
          <motion.div
            key="hotspots-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pt-24"
          >
            <HotspotsPage />
          </motion.div>
        ) : view === 'jobs' ? (
          <motion.div
            key="jobs-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pt-24"
          >
            <JobsPage />
          </motion.div>
        ) : view === 'perks' ? (
          <motion.div
            key="perks-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pt-24"
          >
            <PerksPage />
          </motion.div>
        ) : (
          <motion.div
            key="contact-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pt-24"
          >
            <ContactSection />
          </motion.div>
        )}
      </AnimatePresence>

      <AIMate />
      <CreatePostModal isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} />
      <PostDetailModal 
        post={selectedPost} 
        isOpen={!!selectedPost} 
        onClose={() => setSelectedPost(null)} 
        onLike={likePost} 
      />

      {/* Newsletter Section */}
      <section className="py-24 px-4 bg-zinc-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 leading-tight">
              NEVER MISS A <span className="text-amber-500">SECRET.</span>
            </h2>
            <p className="text-zinc-400 text-lg">Join 5,000+ nomads getting weekly underground travel tips directly in their inbox.</p>
          </div>
          <div className="w-full max-w-md">
            <form className="flex gap-2 p-2 bg-white/5 border border-white/10 rounded-2xl">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-transparent px-4 py-3 outline-none text-sm"
              />
              <button className="bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded-xl font-bold text-black transition-all">
                Join
              </button>
            </form>
            <p className="mt-4 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">No spam. Just value. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <Compass className="w-6 h-6" />
            <span className="font-bold tracking-tighter">WanderNode</span>
          </div>
          <div className="flex gap-8 text-zinc-400 text-xs font-semibold uppercase tracking-widest">
            <a href="#" className="hover:text-zinc-900 transition-colors">Manifesto</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Safety</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Privacy</a>
          </div>
          <p className="text-zinc-300 text-[10px] font-mono uppercase">© 2026 WanderNode. Explore Deep.</p>
        </div>
      </footer>
    </div>
  );
}
