import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EditorsPick from '../components/EditorsPick';

const PostDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([
    { id: 101, user: "SpinWizard", time: "1h ago", text: "Quality analysis! Totally agree with the point about Bumrah." },
    { id: 102, user: "CricketLover", time: "30m ago", text: "I think Rohit still has it. One bad series shouldn't define him." }
  ]);
  const [newComment, setNewComment] = useState('');
  const [userVotes, setUserVotes] = useState({});

  useEffect(() => {
    const savedVotes = localStorage.getItem('community_user_votes');
    if (savedVotes) {
      setUserVotes(JSON.parse(savedVotes));
    }

    const savedPosts = localStorage.getItem('community_posts');
    if (savedPosts) {
      const posts = JSON.parse(savedPosts);
      const foundPost = posts.find(p => p.id === parseInt(id));
      if (foundPost) {
        setPost(foundPost);
      }
    }
  }, [id]);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now(),
      user: "CricketFan_Express",
      time: "Just now",
      text: newComment
    };
    
    setComments([comment, ...comments]);
    setNewComment('');
  };

  const handleVote = (type) => {
    if (!post) return;
    const currentVote = userVotes[post.id] || 0;
    let newVote = 0;
    let voteDelta = 0;

    if (type === 'up') {
      if (currentVote === 1) {
        newVote = 0;
        voteDelta = -1;
      } else {
        newVote = 1;
        voteDelta = currentVote === -1 ? 2 : 1;
      }
    } else if (type === 'down') {
      if (currentVote === -1) {
        newVote = 0;
        voteDelta = 1;
      } else {
        newVote = -1;
        voteDelta = currentVote === 1 ? -2 : -1;
      }
    }

    const newUserVotes = { ...userVotes, [post.id]: newVote };
    setUserVotes(newUserVotes);
    localStorage.setItem('community_user_votes', JSON.stringify(newUserVotes));

    const updatedPost = { ...post, votes: post.votes + voteDelta };
    setPost(updatedPost);
    
    const savedPosts = localStorage.getItem('community_posts');
    if (savedPosts) {
      const posts = JSON.parse(savedPosts);
      const updatedPosts = posts.map(p => p.id === post.id ? updatedPost : p);
      localStorage.setItem('community_posts', JSON.stringify(updatedPosts));
    }
  };

  if (!post) return <div className="p-10 text-center">Loading post...</div>;

  return (
    <div className="bg-white min-h-screen">
      <div className="p-4">
        {/* Post Card */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user}`} alt="avatar" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-gray-900 leading-tight">u/{post.user}</span>
              <span className="text-[9px] text-gray-400 font-medium">{post.time}</span>
            </div>
          </div>

          <h3 className="text-[18px] font-extrabold text-gray-900 leading-tight mb-2">
            {post.title}
          </h3>
          
          <div className="mb-3">
            <span className="bg-blue-50 text-[#0e5088] px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border border-blue-100">
              {post.tag}
            </span>
          </div>

          <p className="text-[13px] text-gray-700 mb-4 leading-relaxed">
            {post.content}
          </p>

          {post.image && (
            <div className="mb-4 rounded-xl overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center">
              <img src={post.image} alt="Post content" className="max-h-[500px] w-full object-cover" />
            </div>
          )}

          <div className="flex items-center gap-4 pt-2">
            {/* Voting Section */}
            <div className={`flex items-center rounded-full p-0.5 transition-colors ${
              userVotes[post.id] === 1 ? 'bg-[#d93900] text-white' : 
              userVotes[post.id] === -1 ? 'bg-[#6a5cff] text-white' : 
              'bg-gray-100 text-gray-700'
            }`}>
              <button 
                onClick={() => handleVote('up')}
                className={`p-1.5 rounded-full transition-colors ${
                  (userVotes[post.id] === 1 || userVotes[post.id] === -1) ? 'text-white' : 'text-gray-500 hover:text-[#ff4500]'
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill={userVotes[post.id] === 1 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l8 8h-5v10h-6v-10h-5l8-8z" />
                </svg>
              </button>
              <span className={`text-[12px] font-bold min-w-[20px] text-center`}>
                {post.votes >= 1000 ? (post.votes/1000).toFixed(1) + 'k' : post.votes}
              </span>
              <button 
                onClick={() => handleVote('down')}
                className={`p-1.5 rounded-full transition-colors ${
                  (userVotes[post.id] === 1 || userVotes[post.id] === -1) ? 'text-white' : 'text-gray-500 hover:text-[#7193ff]'
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill={userVotes[post.id] === -1 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21l-8-8h5v-10h6v10h5l-8 8z" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-1.5 bg-gray-100 px-4 py-2 rounded-full text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="text-[12px] font-bold">{post.comments}</span>
            </div>

            <button className="flex items-center gap-1.5 bg-gray-100 px-4 py-2 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span className="text-[12px] font-bold">Share</span>
            </button>
          </div>
        </div>

        <div className="h-[1px] bg-gray-100 mb-6"></div>

        {/* Comment Section */}
        <div className="space-y-6">
          <form onSubmit={handleAddComment} className="relative mb-8">
            <input 
              type="text" 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Join the conversation" 
              className="w-full bg-gray-50 border border-gray-200 rounded-full px-5 py-3 text-[13px] outline-none focus:border-[#0e5088] transition-colors"
            />
            <button 
              type="submit"
              className="absolute right-2 top-1.5 bg-[#0e5088] text-white px-5 py-1.5 rounded-full text-[12px] font-bold uppercase tracking-wider hover:bg-[#0a3a63] transition-colors shadow-sm"
            >
              Post
            </button>
          </form>

          <div className="flex items-center justify-between mb-6 px-1">
            <div className="flex items-center gap-2">
              <span className="text-[12px] text-gray-500 font-bold">Sort by:</span>
              <button className="text-[12px] text-gray-900 font-bold flex items-center gap-1 hover:text-[#0e5088]">
                Best
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            {comments.map(comment => (
              <div key={comment.id} className="group">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.user}`} alt="avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold text-gray-900">u/{comment.user}</span>
                    <span className="text-[10px] text-gray-400 font-medium">• {comment.time}</span>
                  </div>
                </div>
                <div className="pl-9">
                  <p className="text-[13px] text-gray-700 leading-relaxed mb-3">
                    {comment.text}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <button className="text-gray-400 hover:text-[#ff4500] p-1">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 3l8 8h-5v10h-6v-10h-5l8-8z" />
                        </svg>
                      </button>
                      <span className="text-[11px] font-bold text-gray-500">24</span>
                      <button className="text-gray-400 hover:text-[#7193ff] p-1">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 21l-8-8h5v-10h6v10h5l-8 8z" />
                        </svg>
                      </button>
                    </div>
                    <button className="flex items-center gap-1 text-[11px] font-bold text-gray-500 hover:text-gray-900 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Ad Placeholder */}
      <div className="bg-[#f9f9f9] py-1 border-b border-gray-100 text-center">
        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
        <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
          Sponsored Content
        </div>
      </div>

      <EditorsPick />

      {/* Ad Placeholder */}
      <div className="bg-[#f9f9f9] py-1 border-b border-gray-100 text-center">
        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
        <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
          Sponsored Content
        </div>
      </div>
    </div>
  );
};

export default PostDetailPage;
