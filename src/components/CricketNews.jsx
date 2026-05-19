import React from 'react';
import { Link } from 'react-router-dom';

const newsItems = [
  {
    id: 1,
    title: "Ben Stokes opens up on 'hardest period of his captaincy', entrusts McCullum-Key to take England forward",
    image: "https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2026/03/untitled-design-2026-03-24t114433-1774332946.jpg",
  },
  {
    id: 2,
    title: "India women's squad for South Africa T20I series announced, uncapped star gets maiden call-up",
    image: "https://media.assettype.com/outlookindia/2026-02-19/7m7d9nuy/India-Women.jpg?w=640&h=360&fit=crop&crop=smart",
  },
  {
    id: 3,
    title: "'Not even close to Andre Russell': Mohammad Kaif makes massive statement on Cameron Green ahead of IPL 2026",
    image: "https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2026/03/untitled-design-2026-03-24t102209-1774328268.webp",
  },
  {
    id: 4,
    title: "Georgia Voll's stellar ton helps Australia women whitewash West Indies women in Kingston",
    image: "https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2026/03/untitled-design-2026-03-24t092705-1774324661.webp",
  }
];

const CricketNews = () => {
  return (
    <section className="bg-white p-4 border-b border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold uppercase tracking-tighter text-[#0e5088]">Cricket News</h2>
      </div>

      {/* Featured News */}
      <Link to="/news/featured" className="block mb-6 group cursor-pointer">
        <div className="relative overflow-hidden rounded-sm shadow-sm">
          <img 
            src="https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2026/03/untitled-design-2026-03-24t125354-1774337046.webp" 
            alt="Featured" 
            className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 left-2 bg-[#e21a22] text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-wider rounded-sm">
            Top Story
          </div>
        </div>
        <h3 className="mt-3 text-[17px] font-bold leading-[1.3] text-gray-900 group-hover:text-[#0e5088] transition-colors">
          RCB share major update on Yash Dayal's availability ahead of IPL 2026; Check details
        </h3>
      </Link>

      {/* News List */}
      <div className="space-y-5">
        {newsItems.map((item) => (
          <Link to={`/news/${item.id}`} key={item.id} className="flex gap-3 group cursor-pointer border-b border-gray-50 pb-4 last:border-0 last:pb-0">
            <div className="w-[110px] h-[62px] flex-shrink-0 relative overflow-hidden rounded-sm shadow-sm">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex-1">
              <h4 className="text-[13px] font-bold leading-tight text-gray-800 group-hover:text-[#0e5088] transition-colors line-clamp-3">
                {item.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CricketNews;
