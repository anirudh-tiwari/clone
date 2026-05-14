import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const tags = [
  "All", "Match Thread", "Post Match Thread", "News", "Ask", "Discussion", 
  "Highlights", "Stats", "Image", "Video", "Match Result", "Wicket Updates", "Squad", "Ranking"
];

const CommunityPage = () => {
  const [posts, setPosts] = useState([]);
  const [activeTag, setActiveTag] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('Discussion');
  const [file, setFile] = useState(null);
  const [userVotes, setUserVotes] = useState({});

  useEffect(() => {
    const savedVotes = localStorage.getItem('community_user_votes');
    if (savedVotes) {
      setUserVotes(JSON.parse(savedVotes));
    }
    const savedPosts = localStorage.getItem('community_posts');
      const initialPosts = [
        {
          id: 1,
          user: "CricketFan99",
          time: "2h ago",
          tag: "Discussion",
          title: "Is Rohit Sharma still the best T20 opener for India?",
          content: "Given the recent form of Abhishek Sharma and Ishan Kishan, do you think Rohit should still open in the next World Cup?",
          votes: 125,
          comments: 48,
          image: "https://images.indianexpress.com/2024/06/Rohit-Sharma-4.jpg?w=1200"
        },
        {
          id: 2,
          user: "StatMaster",
          time: "4h ago",
          tag: "Stats",
          title: "Jasprit Bumrah's economy in death overs is unbelievable",
          content: "In the last 10 IPL matches, his economy in overs 16-20 is just 6.2. No other bowler is even under 8.",
          votes: 210,
          comments: 15,
          image: "https://wcstatic.abplive.in/en/prod/wp-content/uploads/2019/05/IIT-Kanpur-professor-decodes-Jasprit-Bumrahs-unconventional-bowling-action.jpg"
        },
        {
          id: 3,
          user: "IPL_Insider",
          time: "6h ago",
          tag: "News",
          title: "IPL 2026: Mega Auction dates likely to be announced next week",
          content: "Sources suggest the BCCI is looking at a two-day event in Dubai. Expect some big names to go under the hammer.",
          votes: 85,
          comments: 32,
          image: "https://img.ipl.com/upload/20250621/855127fda04cc33b43028f74970bdfac.jpg"
        },
        {
          id: 4,
          user: "LegendWatcher",
          time: "10h ago",
          tag: "Highlights",
          title: "Virat Kohli's cover drive today was pure art",
          content: "The way he leaned into that shot against Starc... absolutely clinical. Still the king of white-ball cricket.",
          votes: 540,
          comments: 112,
          image: "https://images.news18.com/ibnlive/uploads/2025/02/virat-kohli-shot-AP-1-2025-02-9e28043ad4ef3e00a00b1a2093fa13c9-3x2.jpg"
        },
        {
          id: 5,
          user: "PitchReport",
          time: "12h ago",
          tag: "Discussion",
          title: "Why are sub-continent pitches becoming so batting-friendly?",
          content: "Another 200+ score in a T20I. Are we losing the balance between bat and ball in modern cricket?",
          votes: 42,
          comments: 89,
          image: "https://www.khelspace.com/cdn/shop/articles/Gemini_Generated_Image_y31r8gy31r8gy31r_1100x.png?v=1764304813"
        },
        {
          id: 6,
          user: "BGT_Updates",
          time: "14h ago",
          tag: "News",
          title: "Border-Gavaskar Trophy: Perth Pitch to have plenty of pace and bounce",
          content: "The curator has confirmed that the Optus Stadium track will be a traditional fast-bowler's paradise. India's batting unit will be tested.",
          votes: 156,
          comments: 67,
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4R0UUffwn-FfyR0Vn_jBtLQFmhdUtl_4QzA&s"
        },
        {
          id: 7,
          user: "SpinWizard",
          time: "16h ago",
          tag: "Stats",
          title: "Ravichandran Ashwin nears 550 Test wickets milestone",
          content: "He needs just 14 more wickets to surpass Glenn McGrath. Where does he rank among the greatest spinners of all time?",
          votes: 289,
          comments: 45,
          image: "https://c.ndtvimg.com/2024-02/i8jf399_ashwin_625x300_05_February_24.jpg?im=FeatureCrop,algorithm=dnn,width=1200,height=675"
        },
        {
          id: 8,
          user: "CricketHistory",
          time: "1d ago",
          tag: "Discussion",
          title: "On this day in 2011: Dhoni's iconic six won the World Cup",
          content: "A moment etched in every Indian cricket fan's memory. Where were you when Ravi Shastri said, 'Dhoni finishes off in style'?",
          votes: 1205,
          comments: 432,
          image: "https://mxp-media.ilnmedia.com/media/content/2022/Apr/header-credit-Twitter---BCCI_62483cf19da99.jpeg"
        }
      ];

    if (savedPosts) {
      const parsedSaved = JSON.parse(savedPosts);
      // Merge initial posts that are missing in localStorage
      const mergedPosts = [...parsedSaved];
      initialPosts.forEach(initPost => {
        if (!parsedSaved.find(p => p.id === initPost.id)) {
          mergedPosts.push(initPost);
        }
      });
      
      // Sort to keep newest (by ID) descending
      const finalPosts = mergedPosts.sort((a, b) => b.id + a.id);
      setPosts(finalPosts);
      localStorage.setItem('community_posts', JSON.stringify(finalPosts));
    } else {
      const finalInitial = [...initialPosts].sort((a, b) => b.id + a.id);
      setPosts(finalInitial);
      localStorage.setItem('community_posts', JSON.stringify(finalInitial));
    }
  }, []);

  const saveToLocalStorage = (updatedPosts) => {
    setPosts(updatedPosts);
    localStorage.setItem('community_posts', JSON.stringify(updatedPosts));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const handleSave = (imageData = null) => {
      if (editingPost) {
        const updatedPosts = posts.map(p => p.id === editingPost.id ? {
          ...p,
          title,
          content,
          tag,
          image: imageData || p.image
        } : p);
        saveToLocalStorage(updatedPosts);
      } else {
        const newPost = {
          id: Date.now(),
          user: "CricketFan_Express",
          time: "Just now",
          tag,
          title,
          content,
          votes: 0,
          comments: 0,
          image: imageData
        };
        saveToLocalStorage([newPost, ...posts]);
      }
      closeModal();
    };

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleSave(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      handleSave();
    }
  };

  const handleVote = (id, type) => {
    const currentVote = userVotes[id] || 0;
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

    const newUserVotes = { ...userVotes, [id]: newVote };
    setUserVotes(newUserVotes);
    localStorage.setItem('community_user_votes', JSON.stringify(newUserVotes));

    const updatedPosts = posts.map(p => 
      p.id === id ? { ...p, votes: p.votes + voteDelta } : p
    );
    saveToLocalStorage(updatedPosts);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updatedPosts = posts.filter(p => p.id !== id);
      saveToLocalStorage(updatedPosts);
    }
  };

  const openModal = (post = null) => {
    if (post) {
      setEditingPost(post);
      setTitle(post.title);
      setContent(post.content);
      setTag(post.tag);
    } else {
      setEditingPost(null);
      setTitle('');
      setContent('');
      setTag('Discussion');
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPost(null);
    setTitle('');
    setContent('');
    setTag('Discussion');
    setFile(null);
  };

  const filteredPosts = activeTag === "All" 
    ? posts 
    : posts.filter(post => post.tag === activeTag);

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="p-4 border border-gray-300 sticky top-[88px] z-30 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold uppercase tracking-tight text-[#0e5088]">Community</h2>
          </div>
          <button 
            onClick={() => openModal()}
            className="bg-[#0b416e] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#0b416e] transition-colors"
          >
            Create Post
          </button>
        </div>

        {/* Tags Filter Bar */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap border transition-all ${
                activeTag === tag 
                  ? 'bg-[#0e5088] text-white border-[#0e5088]' 
                  : 'bg-white text-gray-500 border-gray-200 hover:border-[#0e5088]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Community Posts */}
      <div className="p-4 space-y-4">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-10 text-gray-500 text-sm italic">
            No posts found in this category. Be the first to post!
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="border border-gray-300 rounded-lg p-3 bg-white hover:bg-gray-50/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user}`} alt="avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-900 leading-tight">u/{post.user}</span>
                    <span className="text-[9px] text-gray-400 font-medium">{post.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                   <button onClick={() => openModal(post)} className="text-gray-400 hover:text-blue-600 p-1.5 rounded-full hover:bg-blue-50 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                      </svg>
                    </button>
                </div>
              </div>

              <h3 className="text-[15px] font-extrabold text-gray-900 leading-tight mb-1">
                {post.title}
              </h3>
              
              <div className="mb-2">
                <span className="bg-blue-50 text-[#0e5088] px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border border-blue-100">
                  {post.tag}
                </span>
              </div>

              {post.image && (
                <div className="mb-3 rounded-xl overflow-hidden border border-gray-300 bg-gray-50 flex items-center justify-center">
                  <img src={post.image} alt="Post content" className="max-h-[350px] w-full object-cover" />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* Voting Section */}
                  <div className={`flex items-center rounded-full p-0.5 transition-colors ${
                    userVotes[post.id] === 1 ? 'bg-[#d93900] text-white' : 
                    userVotes[post.id] === -1 ? 'bg-[#6a5cff] text-white' : 
                    'bg-gray-100 text-gray-700'
                  }`}>
                    <button 
                      onClick={() => handleVote(post.id, 'up')}
                      className={`p-1 rounded-full transition-colors ${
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
                      onClick={() => handleVote(post.id, 'down')}
                      className={`p-1 rounded-full transition-colors ${
                        (userVotes[post.id] === 1 || userVotes[post.id] === -1) ? 'text-white' : 'text-gray-500 hover:text-[#7193ff]'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={userVotes[post.id] === -1 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 21l-8-8h5v-10h6v10h5l-8 8z" />
                      </svg>
                    </button>
                  </div>

                  {/* Comment Section */}
                  <Link 
                    to={`/community/post/${post.id}`}
                    className="flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="text-[12px] font-bold">{post.comments}</span>
                  </Link>

                  {/* Share Section */}
                  <button className="flex items-center gap-1.5 bg-gray-100 px-3 py-1.5 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    <span className="text-[12px] font-bold hidden xs:inline">Share</span>
                  </button>
                </div>

                <button onClick={() => handleDelete(post.id)} className="text-gray-300 hover:text-red-500 p-1 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl w-full max-w-sm overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-gray-300 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-[#0e5088] uppercase tracking-wide">
                {editingPost ? 'Edit Post' : 'Create New Post'}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Flair / Tag</label>
                <select 
                  value={tag} 
                  onChange={(e) => setTag(e.target.value)}
                  className="w-full border border-gray-300 rounded p-2 text-xs bg-white outline-none focus:border-[#0e5088]"
                >
                  {tags.filter(t => t !== "All").map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a catchy title"
                  className="w-full border border-gray-300 rounded p-2 text-xs outline-none focus:border-[#0e5088]"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Content</label>
                <textarea 
                  rows="4"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What's on your mind?"
                  className="w-full border border-gray-300 rounded p-2 text-xs outline-none focus:border-[#0e5088] resize-none"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Media (Image/Video)</label>
                <input 
                  type="file" 
                  onChange={(e) => setFile(e.target.files[0])}
                  className="text-xs text-gray-500 file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-blue-50 file:text-[#0e5088] hover:file:bg-blue-100 cursor-pointer w-full"
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-[#0e5088] text-white py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-[#0a3a63] transition-colors shadow-lg"
                >
                  {editingPost ? 'Update Post' : 'Post to Community'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
