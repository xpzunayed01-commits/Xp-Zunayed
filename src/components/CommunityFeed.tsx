import React, { useState } from "react";
import { MessageSquare, ThumbsUp, Bookmark, Share2, MoreHorizontal, Plus, Send } from "lucide-react";
import { CommunityPost, Comment, User } from "../types";
import { getCommentsForPost, addComment, toggleLikePost, isPostLikedByUser, votePoll, toggleSavedPost, isPostSaved } from "../db";

interface CommunityFeedProps {
  currentUser: User | null;
  posts: CommunityPost[];
  onRefreshPosts: () => void;
  onDeletePost: (id: string) => void;
  onTogglePin: (id: string) => void;
  isAdmin: boolean;
  onAddPost: (post: any) => void;
}

export default function CommunityFeed({
  currentUser,
  posts,
  onRefreshPosts,
  onDeletePost,
  onTogglePin,
  isAdmin,
  onAddPost
}: CommunityFeedProps) {
  const [showPublisher, setShowPublisher] = useState(false);
  const [pubContent, setPubContent] = useState("");
  // Local state handling mockup for speed and simplicity in Opera-style

  return (
    <div className="max-w-[700px] mx-auto px-6 space-y-8 animate-fade-in pb-10">
      
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Community</h2>
          <p className="text-sm text-gray-400 mt-1">Updates, tweaks, and discussions.</p>
        </div>
        
        {currentUser && (
          <button 
            onClick={() => setShowPublisher(!showPublisher)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white"
          >
            <Plus className="w-5 h-5" />
          </button>
        )}
      </div>

      {showPublisher && currentUser && (
        <div className="glass-panel p-5 animate-slide-up bg-[#1A1A1A]">
          <textarea
            placeholder="Share an update or guide..."
            rows={4}
            value={pubContent}
            onChange={(e) => setPubContent(e.target.value)}
            className="w-full bg-[#111111] border border-white/10 rounded-lg p-4 text-white text-sm focus:outline-none focus:border-[#F43F5E] transition-colors resize-none mb-3"
          />
          <div className="flex justify-end gap-3">
            <button 
              onClick={() => setShowPublisher(false)}
              className="px-4 py-2 text-sm text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button 
              onClick={async () => {
                if (!pubContent.trim() || !currentUser) return;
                const newPost: CommunityPost = {
                  id: "post-" + Math.random().toString(36).substr(2, 9),
                  authorId: currentUser.uid,
                  authorName: currentUser.username,
                  authorAvatar: currentUser.avatarUrl,
                  title: "",
                  type: "text",
                  content: pubContent,
                  likesCount: 0,
                  commentsCount: 0,
                  createdAt: new Date().toISOString()
                };
                try {
                  const { savePost } = await import("../db");
                  await savePost(newPost);
                  onAddPost(newPost);
                  setPubContent("");
                  setShowPublisher(false);
                } catch (e) {
                  console.error("Failed to publish post:", e);
                }
              }}
              className="px-5 py-2 rounded-lg bg-[#F43F5E] text-white text-sm font-medium hover:bg-[#E11D48] transition-colors"
            >
              Publish
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {posts.length > 0 ? (
          posts.map(post => (
            <div key={post.id} className="glass-panel p-5">
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-white/10 overflow-hidden">
                      <img src={post.authorAvatar} alt="Avatar" className="w-full h-full object-cover" />
                   </div>
                   <div>
                     <div className="text-sm font-semibold text-white flex items-center gap-2">
                       {post.authorName}
                       {post.isPinned && <span className="text-[10px] uppercase font-mono tracking-wider px-1.5 py-0.5 rounded bg-[#F43F5E]/10 text-[#F43F5E] border border-[#F43F5E]/20">Pinned</span>}
                     </div>
                     <div className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString()}</div>
                   </div>
                 </div>
               </div>
               
               {post.title && <h3 className="text-lg font-bold text-white mb-2">{post.title}</h3>}
               
               <p className="text-gray-300 text-sm leading-relaxed mb-4 whitespace-pre-wrap">
                 {post.content}
               </p>
               
               {post.imageUrl && (
                 <div className="w-full h-48 bg-[#1A1A1A] border border-white/5 rounded-lg mb-4 flex items-center justify-center text-gray-600 overflow-hidden">
                    <img src={post.imageUrl} alt="Post graphic" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                 </div>
               )}
               
               <div className="flex items-center gap-6 pt-3 border-t border-white/5">
                 <button className="flex items-center gap-2 text-gray-400 hover:text-[#F43F5E] transition-colors text-sm">
                   <ThumbsUp className="w-4 h-4" /> <span>{post.likesCount}</span>
                 </button>
                 <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                   <MessageSquare className="w-4 h-4" /> <span>{post.commentsCount}</span>
                 </button>
                 <button className="ml-auto flex items-center text-gray-400 hover:text-white transition-colors">
                   <Bookmark className="w-4 h-4" />
                 </button>
               </div>
            </div>
          ))
        ) : (
          <>
            {/* Placeholder mock posts demonstrating the visual setup */}
            <div className="glass-panel p-5">
               <div className="flex items-center gap-3 mb-4">
                 <div className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-white/10 overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=AdminSiam" alt="Avatar" className="w-full h-full object-cover" />
                 </div>
                 <div>
                   <div className="text-sm font-semibold text-white">XP Zunayed Staff</div>
                   <div className="text-xs text-gray-500">2 hours ago</div>
                 </div>
               </div>
               <p className="text-gray-300 text-sm leading-relaxed mb-4">
                 New BlueStacks 5.12 lightweight patch is live! Download it from the Emulators section and apply the registry fix for maximum performance.
               </p>
               <div className="w-full h-48 bg-[#1A1A1A] border border-white/5 rounded-lg mb-4 flex items-center justify-center text-gray-600 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" alt="Post graphic" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
               </div>
               <div className="flex items-center gap-6 pt-3 border-t border-white/5">
                 <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                   <ThumbsUp className="w-4 h-4" /> <span>245</span>
                 </button>
                 <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                   <MessageSquare className="w-4 h-4" /> <span>12</span>
                 </button>
                 <button className="ml-auto flex items-center text-gray-400 hover:text-white transition-colors">
                   <Bookmark className="w-4 h-4" />
                 </button>
               </div>
            </div>
    
            <div className="glass-panel p-5">
               <div className="flex items-center gap-3 mb-4">
                 <div className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-white/10 overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=GuestGamer" alt="Avatar" className="w-full h-full object-cover" />
                 </div>
                 <div>
                   <div className="text-sm font-semibold text-white">Guest_Gamer</div>
                   <div className="text-xs text-gray-500">Yesterday</div>
                 </div>
               </div>
               <p className="text-gray-300 text-sm leading-relaxed mb-4">
                 Does anyone know the best DPI settings for pure one-tap using the MSI App Player?
               </p>
               <div className="flex items-center gap-6 pt-3 border-t border-white/5">
                 <button className="flex items-center gap-2 text-[#F43F5E] font-medium transition-colors text-sm">
                   <ThumbsUp className="w-4 h-4 fill-[#F43F5E]" /> <span>14</span>
                 </button>
                 <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                   <MessageSquare className="w-4 h-4" /> <span>5</span>
                 </button>
                 <button className="ml-auto flex items-center text-gray-400 hover:text-white transition-colors">
                   <Bookmark className="w-4 h-4" />
                 </button>
               </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
