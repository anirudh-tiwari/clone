import React from 'react';

const stories = [
  { id: 1, title: "Active players with most wickets in T20 World Cup history", image: "https://m.media-amazon.com/images/I/41yAWKA0ruL._SY300_SX300_QL70_FMwebp_.jpg" },
  { id: 2, title: "Ishan Kishan vs Sanju Samson - T20I stats comparison", image: "https://static.asianetnews.com/images/w-1280,h-720,imgid-01kg2eh22ksk5aeskd8hk03k2q,imgname-2-1769608874067.jpg" },
  { id: 3, title: "Most runs in T20 World Cup history", image: "https://pbs.twimg.com/media/G_-Tco9akAAE_H0.jpg" },
  { id: 4, title: "List of players injured ahead of T20 World Cup 2026", image: "https://c.ndtvimg.com/2026-02/pcceo8es_t20-players-ruled-out_625x300_13_February_26.jpg?im=FitAndFill,algorithm=dnn,width=1080,height=607" },
];

const WebStories = () => {
  return (
    <section className="bg-white p-4 border-b border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-2 flex-1">
          <h2 className="text-lg font-bold uppercase tracking-tighter text-[#0e5088]">Web Stories</h2>
        </div>
        <a href="#view-all" className="text-[10px] font-bold uppercase text-blue-600 hover:underline">View All »</a>
      </div>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {stories.map((story) => (
          <div key={story.id} className="min-w-[100px] flex-shrink-0 text-center group cursor-pointer">
            <div className="w-[84px] h-[84px] mx-auto rounded-full border-[3px] border-[#e21a22] p-[2px] mb-2 overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
              <img src={story.image} alt={story.title} className="w-full h-full object-cover rounded-full" />
            </div>
            {/* <h3 className="text-[11px] font-bold leading-[1.2] text-gray-800 group-hover:text-[#0e5088] line-clamp-2">
              {story.title}
            </h3> */}
          </div>
        ))}
      </div>
    </section>
  );
};

export default WebStories;
