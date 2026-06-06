import { useState, FormEvent } from 'react';
import { FeedPost, Comment } from '../types';
import { Heart, MessageSquare, Eye, Send, Play, CheckCircle2, Trophy, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TalentFeedProps {
  athleteName: string;
  athleteAvatar: string;
  posts: FeedPost[];
  onAddPost: (newPost: FeedPost) => void;
  onLikePost: (id: string) => void;
  onAddComment: (postId: string, commentText: string) => void;
}

type FeedTab = 'feed' | 'following' | 'trending' | 'top';

export default function TalentFeed({
  athleteName,
  athleteAvatar,
  posts,
  onAddPost,
  onLikePost,
  onAddComment
}: TalentFeedProps) {
  const [activeTab, setActiveTab] = useState<FeedTab>('feed');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});

  const [newPostText, setNewPostText] = useState('');
  const [isCreatingPost, setIsCreatingPost] = useState(false);

  const tabs: { id: FeedTab; label: string }[] = [
    { id: 'feed', label: 'Talent Feed' },
    { id: 'following', label: 'Following' },
    { id: 'trending', label: 'Trending' },
    { id: 'top', label: 'Top Athletes' }
  ];

  const handlePostSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const createdPost: FeedPost = {
      id: `p-${Date.now()}`,
      authorName: athleteName,
      authorTitle: '100m Sprinter · U-17 · Athlete Profile Verified',
      authorAvatar: athleteAvatar,
      timeAgo: 'Just now',
      text: newPostText,
      likes: 0,
      isVerified: true,
      isLikedByUser: false,
      views: 1,
      comments: []
    };

    onAddPost(createdPost);
    setNewPostText('');
    setIsCreatingPost(false);
  };

  const handleCommentSubmit = (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    onAddComment(postId, text);
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  const toggleComments = (postId: string) => {
    setExpandedComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <div
      id="talent-feed-card"
      className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <Flame className="h-5 w-5 text-[#0a0a0a] animate-pulse" />
            <span>KhelOS Social Sphere</span>
          </h3>
          <p className="text-[10px] text-slate-500 mt-0.5">
            Scout-verified athletic progress feed and video reviews
          </p>
        </div>

        <button
          id="trigger-create-post-header"
          onClick={() => setIsCreatingPost(!isCreatingPost)}
          className={`px-4 py-2 text-xs font-extrabold rounded-xl transition-all self-start sm:self-center shadow-sm ${
            isCreatingPost
              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              : 'bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white shadow-[#0a0a0a]/8'
          }`}
        >
          {isCreatingPost ? 'Close publisher' : 'Write custom post'}
        </button>
      </div>

      <div id="feed-tabs" className="flex flex-wrap gap-1 bg-slate-50 p-1 rounded-xl">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            id={`feed-tab-${tb.id}`}
            onClick={() => setActiveTab(tb.id)}
            className={`flex-1 min-w-[70px] text-[11px] font-bold py-2 rounded-lg text-center transition-all ${
              activeTab === tb.id ? 'bg-white text-[#0a0a0a] shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {tb.label}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {isCreatingPost && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form
              onSubmit={handlePostSubmit}
              className="bg-slate-50 p-4 rounded-xl border border-dashed border-[#d8d6cf] mt-1 space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-200">
                  <img
                    src={athleteAvatar}
                    alt={athleteName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <textarea
                  value={newPostText}
                  onChange={(e) => setNewPostText(e.target.value)}
                  placeholder="Record your training reps, PBs, or trial feedback..."
                  className="flex-1 bg-white border border-slate-200 text-xs p-3 focus:outline-none focus:border-[#0a0a0a]/30 rounded-xl max-h-32 resize-none leading-relaxed"
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setIsCreatingPost(false)}
                  className="px-3.5 py-1.5 text-slate-500 hover:bg-slate-100 rounded-lg text-[11px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newPostText.trim()}
                  className="px-4 py-1.5 bg-[#0a0a0a] hover:bg-[#2a2a2a] disabled:from-slate-400 disabled:to-slate-400 text-white font-extrabold rounded-lg text-[11px] shadow-sm hover:shadow-md transition-all duration-150"
                >
                  Publish to feed
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-5">
        {activeTab === 'feed' ? (
          posts.length === 0 ? (
            <div className="p-8 text-center border border-dashed border-slate-200 rounded-2xl bg-slate-50">
              <Trophy className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <h4 className="text-xs font-bold text-slate-600">No posts yet</h4>
              <p className="text-[10px] text-slate-500 mt-1 max-w-xs mx-auto">
                Be the first to share your training progress with the KhelOS community.
              </p>
            </div>
          ) : (
            posts.map((post: FeedPost) => (
              <div
                key={post.id}
                id={`post-${post.id}`}
                className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col space-y-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-slate-200 bg-slate-200 shrink-0">
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-800 truncate">{post.authorName}</span>
                        {post.isVerified && (
                          <CheckCircle2 className="h-3 w-3 text-[#0a0a0a] fill-indigo-100 shrink-0" />
                        )}
                      </div>
                      <p className="text-[9px] text-slate-500 font-medium truncate">{post.authorTitle}</p>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono shrink-0">{post.timeAgo}</span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed break-words font-sans">{post.text}</p>

                {post.imageUrl && (
                  <div className="relative rounded-xl overflow-hidden shadow-xs border border-[#e2e0db] bg-[#0a0a0a] aspect-video group">
                    <img
                      src={post.imageUrl}
                      alt="Sprinter telemetry action"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 brightness-90"
                    />
                    <div className="absolute inset-0 pointer-events-none opacity-90 z-10 font-mono text-[9px] text-[#6b6a66]">
                      <div className="absolute top-3 left-3 bg-[#0a0a0a]/85 px-2 py-1 rounded border border-white/20">
                        <span>ACCEL: 10.42 m/s²</span>
                      </div>
                      <div className="absolute top-3 right-3 bg-[#0a0a0a]/85 px-2 py-1 rounded border border-white/20 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-[#0a0a0a] rounded-full animate-ping" />
                        <span>POSE CHECKPOINT SECURE</span>
                      </div>
                      <div className="absolute bottom-3 left-3 bg-[#0a0a0a]/85 px-2 py-1 rounded border border-white/20">
                        <span>STRIDE: 2.18m (F: 4.5Hz)</span>
                      </div>
                      <div className="absolute bottom-3 right-3 bg-[#0a0a0a]/85 px-2 py-1 rounded border border-white/20">
                        <span>CONTACT: 0.082s</span>
                      </div>
                      <svg className="absolute inset-0 w-full h-full">
                        <line x1="30%" y1="65%" x2="45%" y2="50%" stroke="#818CF8" strokeWidth="2" strokeDasharray="3,3" />
                        <line x1="45%" y1="50%" x2="52%" y2="78%" stroke="#A78BFA" strokeWidth="2" strokeDasharray="3,3" />
                        <line x1="52%" y1="78%" x2="55%" y2="92%" stroke="#34D399" strokeWidth="2" />
                        <circle cx="30%" cy="65%" r="4" fill="#818CF8" />
                        <circle cx="45%" cy="50%" r="4" fill="#A78BFA" />
                        <circle cx="52%" cy="78%" r="4" fill="#34D399" />
                        <circle cx="55%" cy="92%" r="4" fill="#F472B6" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition duration-200 cursor-pointer">
                      <div className="p-3 bg-white/90 group-hover:bg-[#2a2a2a] group-hover:text-white rounded-full text-slate-800 transition duration-200 shadow-md">
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                  <div className="flex items-center gap-4 text-slate-500 font-mono text-[10px]">
                    <button
                      onClick={() => onLikePost(post.id)}
                      className={`flex items-center gap-1 hover:text-[#0a0a0a] transition ${
                        post.isLikedByUser ? 'text-[#0a0a0a] font-bold' : ''
                      }`}
                      aria-label={post.isLikedByUser ? 'Unlike post' : 'Like post'}
                    >
                      <Heart className={`h-4 w-4 ${post.isLikedByUser ? 'fill-current text-[#0a0a0a]' : ''}`} />
                      <span>{post.likes}</span>
                    </button>

                    <button
                      onClick={() => toggleComments(post.id)}
                      className="flex items-center gap-1 hover:text-[#0a0a0a] transition"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>
                        {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[9px]">
                    <Eye className="h-3.5 w-3.5" />
                    <span>{post.views} views</span>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedComments[post.id] && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-3 border-t border-slate-200 space-y-3 overflow-hidden"
                    >
                      {post.comments.length > 0 && (
                        <div className="bg-white p-3 rounded-xl space-y-2.5 border border-slate-200">
                          {post.comments.map((comm: Comment) => (
                            <div
                              key={comm.id}
                              className="text-[11px] leading-relaxed border-b border-slate-100 last:border-b-0 pb-2 last:pb-0"
                            >
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="font-bold text-slate-800">{comm.author}</span>
                                <span className="text-[9px] text-slate-500 shrink-0">{comm.time}</span>
                              </div>
                              <p className="text-slate-600 mt-0.5">{comm.text}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={commentInputs[post.id] || ''}
                          onChange={(e) =>
                            setCommentInputs({ ...commentInputs, [post.id]: e.target.value })
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleCommentSubmit(post.id);
                          }}
                          placeholder="Type high-performance feedback..."
                          className="flex-1 bg-white border border-slate-200 text-xs px-3 py-1.5 rounded-xl focus:border-[#0a0a0a]/30 focus:outline-none"
                        />
                        <button
                          onClick={() => handleCommentSubmit(post.id)}
                          className="p-1.5 bg-[#0a0a0a] hover:bg-slate-900 text-white rounded-xl transition"
                          aria-label="Send comment"
                        >
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          )
        ) : (
          <div className="p-8 text-center border border-dashed border-slate-200 rounded-2xl bg-slate-50">
            <Trophy className="h-8 w-8 text-slate-300 mx-auto mb-2" />
            <h4 className="text-xs font-bold text-slate-600">
              No premium items in {tabs.find((t) => t.id === activeTab)?.label}
            </h4>
            <p className="text-[10px] text-slate-500 mt-1 max-w-xs mx-auto">
              Scouting lists are dynamically matched using your verified Sports Passport credentials. Check back soon
              for synchronized feeds.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
