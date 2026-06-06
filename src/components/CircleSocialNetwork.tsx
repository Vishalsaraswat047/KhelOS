import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  MessageCircle,
  Send,
  ShieldCheck,
  PenSquare,
  Award,
  Video,
  ThumbsUp as LikeIcon
} from 'lucide-react';
import { FeedPost } from '../types';

interface CircleSocialNetworkProps {
  onAddLog: (logText: string) => void;
  posts: FeedPost[];
  onSetPosts: React.Dispatch<React.SetStateAction<FeedPost[]>>;
  avatarUrl: string;
  athleteName: string;
}

type CircleTab = 'Feed' | 'Teams' | 'Coaches' | 'Academies' | 'Communities';

const COACHES = [
  { name: 'Coach Rahul Verma', role: 'Chief Sprinter Trainer', institution: 'Meerut Athletic Club', online: true },
  { name: 'Dr. Neeraj Kumar', role: 'Vitals Sport Scientist', institution: 'SAI High Performance Lab', online: false },
  { name: 'Coach Preeti Joshi', role: 'Girls Athletics Lead', institution: 'State School Reserves', online: true }
];

const TEAMS = [
  { name: 'Meerut Sprinters Cohort', members: 16, type: 'Sprint Practice Relay' },
  { name: 'Uttar Pradesh State U-17', members: 42, type: 'Official State Trials Pool' },
  { name: 'National Elite Pool (AFI)', members: 120, type: 'AFI National Selections' }
];

const ACADEMIES = [
  { name: 'Sports Authority of India (SAI)', location: 'New Delhi', rating: '★★★★★' },
  { name: 'Reliance Youth Sports Center', location: 'Navi Mumbai', rating: '★★★★★' },
  { name: 'Meerut High Performance Athletics Club', location: 'Meerut', rating: '★★★★☆' }
];

const COMMUNITIES = [
  { name: 'Indian U-17 Sprinters Lounge', members: 1280, focus: '100m training methodology' },
  { name: 'KhelOS Verified Athletes', members: 8420, focus: 'Cross-discipline announcements' },
  { name: 'Lucknow District Sprinters', members: 320, focus: 'Local meets & gate practice' }
];

const POST_TAGS = [
  { val: 'Update', label: 'Journal', icon: PenSquare },
  { val: 'Certificate', label: 'Certificate', icon: ShieldCheck },
  { val: 'Award', label: 'Medal Post', icon: Award },
  { val: 'Video', label: 'Video Clip', icon: Video }
] as const;

const SAMPLE_CERTIFICATE_IMG = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><rect width="600" height="360" fill="%23fef3c7"/><text x="300" y="180" text-anchor="middle" font-family="sans-serif" font-size="22" fill="%23b45309" font-weight="bold">U-17 District Sprint Certificate</text></svg>';
const SAMPLE_VIDEO_THUMB = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><rect width="600" height="360" fill="%23e0e7ff"/><text x="300" y="180" text-anchor="middle" font-family="sans-serif" font-size="22" fill="%23312e81" font-weight="bold">Sprint Drill Reel</text></svg>';

export default function CircleSocialNetwork({
  onAddLog,
  posts,
  onSetPosts,
  avatarUrl,
  athleteName
}: CircleSocialNetworkProps) {
  const [activeSubTab, setActiveSubTab] = useState<CircleTab>('Feed');
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  const [selectedPostTag, setSelectedPostTag] = useState<'Update' | 'Certificate' | 'Award' | 'Video'>('Update');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const handleLikePost = (postId: string) => {
    onSetPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLikedByUser;
          return {
            ...post,
            isLikedByUser: isLiked,
            likes: isLiked ? post.likes + 1 : post.likes - 1
          };
        }
        return post;
      })
    );
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    let calculatedImg = newPostImage;
    if (selectedPostTag === 'Certificate' && !calculatedImg) {
      calculatedImg = SAMPLE_CERTIFICATE_IMG;
    } else if (selectedPostTag === 'Video' && !calculatedImg) {
      calculatedImg = SAMPLE_VIDEO_THUMB;
    }

    const newPost: FeedPost = {
      id: 'post-' + Date.now(),
      authorName: athleteName,
      authorTitle: `${athleteName} - 100m Sprinter - U-17 - Athlete Profile Verified`,
      authorAvatar: avatarUrl,
      timeAgo: 'Just now',
      text: `[${selectedPostTag.toUpperCase()}] ${newPostText}`,
      imageUrl: calculatedImg || undefined,
      likes: 0,
      views: 1,
      isLikedByUser: false,
      isVerified: true,
      comments: []
    };

    onSetPosts((prev) => [newPost, ...prev]);
    onAddLog(`Social networking post published successfully in Circle feeds: "${newPostText.substring(0, 30)}..."`);

    setNewPostText('');
    setNewPostImage('');
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = commentInputs[postId];
    if (!commentText || !commentText.trim()) return;

    onSetPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [
              ...post.comments,
              {
                id: 'comm-' + Date.now(),
                author: athleteName,
                text: commentText,
                time: 'Just now'
              }
            ]
          };
        }
        return post;
      })
    );

    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
    onAddLog('Comment successfully posted in active Circle thread log.');
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-6">

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-[#f1efe9] text-[#0a0a0a] rounded-full text-[10px] font-black uppercase font-mono border border-[#e2e0db]">
              COMMUNITY CIRCLE
            </span>
            <span className="text-[10px] font-mono text-[#525252] font-bold">PROTOCOL: VERIFIED PEERS</span>
          </div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Users className="h-5 w-5 text-[#0a0a0a]" />
            <span>Athletics Social Network Engine</span>
          </h2>
          <p className="text-xs text-slate-500 max-w-xl font-semibold">
            Social networking structured like Discord + LinkedIn. Share match videos, timing certificates, and podium accomplishments to gain organic high scout visibility.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-3">
        {(['Feed', 'Teams', 'Coaches', 'Academies', 'Communities'] as CircleTab[]).map((tab) => {
          const isActive = activeSubTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveSubTab(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                isActive ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">

        {activeSubTab === 'Feed' && (
          <motion.div
            key="feed-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6"
          >
            <div className="space-y-6">

              <form
                onSubmit={handlePostSubmit}
                className="bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex gap-3">
                  <img
                    referrerPolicy="no-referrer"
                    src={avatarUrl}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 shadow-sm"
                    alt={athleteName}
                  />
                  <div className="flex-grow space-y-3 min-w-0">
                    <textarea
                      rows={2}
                      value={newPostText}
                      onChange={(e) => setNewPostText(e.target.value)}
                      placeholder="Share a new timing achievement, workout video, or athletic update..."
                      className="w-full text-xs font-sans font-medium px-3.5 py-2.5 bg-white border border-slate-200 focus:outline-none focus:border-[#0a0a0a]/30 rounded-2xl placeholder:text-slate-400 resize-none"
                    />

                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold text-slate-500 uppercase font-mono mr-1">Post Type:</span>
                        {POST_TAGS.map((t) => (
                          <button
                            key={t.val}
                            type="button"
                            onClick={() => setSelectedPostTag(t.val)}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9.5px] font-bold transition-all ${
                              selectedPostTag === t.val
                                ? 'bg-[#0a0a0a] text-white shadow-sm'
                                : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <t.icon size={11} />
                            <span>{t.label}</span>
                          </button>
                        ))}
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase rounded-lg transition border-none"
                      >
                        Publish Post
                      </button>
                    </div>
                  </div>
                </div>
              </form>

              <div className="space-y-4">
                {posts.length === 0 && (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <MessageCircle className="h-8 w-8 text-slate-300 mx-auto" />
                    <p className="text-xs font-bold text-slate-500 mt-2">No Circle posts yet. Be the first to publish.</p>
                  </div>
                )}

                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex gap-3 min-w-0">
                        <img
                          referrerPolicy="no-referrer"
                          src={post.authorAvatar}
                          className="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm"
                          alt={post.authorName}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-xs font-black text-slate-800 leading-none truncate">{post.authorName}</h4>
                            {post.isVerified && (
                              <span className="text-[8px] bg-[#f1efe9] text-[#0a0a0a] font-black px-1.5 py-0.5 rounded uppercase border border-[#e2e0db]">
                                Verified Athlete
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-500 font-semibold mt-1.5 truncate">{post.authorTitle}</p>
                        </div>
                      </div>
                      <span className="text-[9.5px] font-mono text-slate-400 font-bold shrink-0">{post.timeAgo}</span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium whitespace-pre-line">
                      {post.text}
                    </p>

                    {post.imageUrl && (
                      <div className="rounded-2xl border border-slate-200 overflow-hidden max-h-80 select-none shadow-sm">
                        <img
                          referrerPolicy="no-referrer"
                          src={post.imageUrl}
                          className="w-full h-full object-cover"
                          alt="Feed attachments"
                        />
                      </div>
                    )}

                    <div className="flex items-center gap-4 sm:gap-5 border-t border-slate-100 pt-3 text-[10.5px] font-bold text-slate-400 select-none">
                      <button
                        type="button"
                        onClick={() => handleLikePost(post.id)}
                        className={`flex items-center gap-1 hover:text-[#0a0a0a] transition ${post.isLikedByUser ? 'text-[#0a0a0a]' : ''}`}
                      >
                        <LikeIcon size={14} className={post.isLikedByUser ? 'fill-current' : ''} />
                        <span>{post.likes} Likes</span>
                      </button>

                      <div className="flex items-center gap-1">
                        <MessageCircle size={14} />
                        <span>{post.comments.length} Comments</span>
                      </div>
                    </div>

                    {post.comments.length > 0 && (
                      <div className="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                        {post.comments.map((comm) => (
                          <div key={comm.id} className="text-xs font-medium space-y-0.5 leading-snug">
                            <div className="flex justify-between gap-2">
                              <span className="font-extrabold text-slate-800 truncate">{comm.author}</span>
                              <span className="text-[9.5px] text-slate-400 font-mono shrink-0">{comm.time}</span>
                            </div>
                            <p className="text-slate-600">{comm.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <form
                      onSubmit={(e) => handleCommentSubmit(post.id, e)}
                      className="flex gap-2 text-xs font-semibold"
                    >
                      <input
                        type="text"
                        placeholder="Write a supportive comment..."
                        className="flex-grow px-3.5 py-1.5 border border-slate-200 focus:outline-none focus:border-[#0a0a0a]/30 rounded-xl bg-slate-50 font-medium min-w-0"
                        value={commentInputs[post.id] || ''}
                        onChange={(e) => setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))}
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-1.5 bg-[#0a0a0a] hover:bg-[#2a2a2a] text-white rounded-xl transition border-none shrink-0"
                      >
                        <Send size={12} className="inline -mt-0.5 mr-1" />
                        Comment
                      </button>
                    </form>

                  </div>
                ))}
              </div>

            </div>

            <div className="space-y-6">

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                <h4 className="text-[10.5px] font-black uppercase tracking-wide text-slate-500">
                  Online Peers &amp; Mentors
                </h4>

                <div className="space-y-3.5">
                  {COACHES.map((coach) => (
                    <div key={coach.name} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative shrink-0">
                          <div className="w-8 h-8 rounded-full bg-[#ecebe7] flex items-center justify-center font-bold text-[#0a0a0a] text-xs">
                            {coach.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                          </div>
                          {coach.online && (
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#0a0a0a] border border-white rounded-full" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h5 className="text-xs font-black text-slate-800 leading-none truncate">{coach.name}</h5>
                          <p className="text-[9.5px] text-slate-500 font-semibold mt-1 truncate">{coach.institution}</p>
                        </div>
                      </div>
                      <span className="text-[8.5px] text-slate-500 font-mono shrink-0">
                        {coach.online ? 'CHAT NOW' : 'OFFLINE'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        )}

        {activeSubTab === 'Teams' && (
          <motion.div
            key="teams-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {TEAMS.map((team) => (
              <div
                key={team.name}
                className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between min-h-[140px]"
              >
                <div>
                  <span className="text-[8px] bg-[#f1efe9] text-[#0a0a0a] font-black px-1.5 py-0.5 rounded border border-[#e2e0db] uppercase font-mono">
                    {team.type}
                  </span>
                  <h4 className="text-xs font-black text-slate-800 mt-2 leading-tight">{team.name}</h4>
                </div>
                <div className="text-[10.5px] font-semibold text-slate-500 flex justify-between border-t border-slate-200 pt-2 font-mono">
                  <span>{team.members} athletes verified</span>
                  <span className="text-[#0a0a0a] hover:underline cursor-pointer">ENTER CHANNEL</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeSubTab === 'Coaches' && (
          <motion.div
            key="coaches-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            {COACHES.map((coach) => (
              <div
                key={coach.name}
                className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3 flex-wrap"
              >
                <div className="flex gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-200 flex items-center justify-center font-bold text-slate-600 text-xs shrink-0 shadow-sm">
                    {coach.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-black text-slate-800 leading-none truncate">{coach.name}</h4>
                    <p className="text-[10px] text-slate-500 mt-1 font-semibold truncate">{coach.role}</p>
                    <p className="text-[10px] text-slate-400 font-bold font-mono uppercase mt-0.5 truncate">{coach.institution}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onAddLog(`Opened direct chat line to "${coach.name}"`)}
                  className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-[10.5px] font-bold uppercase hover:bg-slate-800 transition border-none shrink-0"
                >
                  Direct Message
                </button>
              </div>
            ))}
          </motion.div>
        )}

        {activeSubTab === 'Academies' && (
          <motion.div
            key="academies-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {ACADEMIES.map((ac) => (
              <div
                key={ac.name}
                className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between min-h-[140px]"
              >
                <div>
                  <h4 className="text-xs font-black text-slate-800 tracking-tight leading-snug">{ac.name}</h4>
                  <p className="text-[10px] text-slate-500 mt-1 font-bold">{ac.location}</p>
                </div>
                <div className="flex justify-between items-center text-[10.5px] border-t border-slate-200 pt-2">
                  <span className="text-[#525252] font-mono">{ac.rating}</span>
                  <span className="text-[#0a0a0a] font-bold hover:underline cursor-pointer">DETAILS</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeSubTab === 'Communities' && (
          <motion.div
            key="communities-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {COMMUNITIES.map((c) => (
              <div
                key={c.name}
                className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between min-h-[140px]"
              >
                <div>
                  <span className="text-[8px] bg-[#f1efe9] text-[#0a0a0a] font-black px-1.5 py-0.5 rounded border border-[#e2e0db] uppercase font-mono">
                    OPEN CHANNEL
                  </span>
                  <h4 className="text-xs font-black text-slate-800 mt-2 leading-tight">{c.name}</h4>
                  <p className="text-[10px] text-slate-500 mt-1 font-bold leading-snug">{c.focus}</p>
                </div>
                <div className="flex justify-between items-center text-[10.5px] border-t border-slate-200 pt-2 font-mono">
                  <span className="text-slate-500 font-bold">{c.members.toLocaleString()} members</span>
                  <span className="text-[#0a0a0a] font-bold hover:underline cursor-pointer">JOIN</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
