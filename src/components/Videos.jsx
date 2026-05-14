import React from 'react';

const videoItems = [
  {
    id: 1,
    title: "Sports Wrap: New Zealand End Series on a High, England Walk Away With a 2-1 Win",
    duration: "01:30",
    image: "https://i.ytimg.com/vi/GAlVrCb0B4g/maxresdefault.jpg",
  },
  {
    id: 2,
    title: "Sports Wrap: Australia Take Control of Gabba Test but Rain Continues to Have a Say",
    duration: "01:50",
    image: "https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2024/12/sports-stories-79-1734324922.webp",
  },
  {
    id: 3,
    title: "Sports Wrap: South Africa inch closer to WTC final; ICC Reprimands Head & Siraj  ",
    duration: "01:22",
    image: "https://resize.indiatvnews.com/resize/290_160/2024/12/13uv6uvt.jpg",
  }
];

const Videos = () => {
  return (
    <section className="bg-white border-b border-gray-200">
      <div className="px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1">
          <h2 className="text-xl font-extrabold uppercase tracking-tighter text-[#0e5088]">Videos</h2>
        </div>
        <a href="#view-all" className="text-sm font-bold text-[#0e5088] hover:underline flex items-center gap-1 ml-4">
          View All <span className="text-[12px] font-bold">»</span>
        </a>
      </div>

      <div className="bg-[#0e5088] p-2 flex gap-2 overflow-x-auto scrollbar-hide">
        {videoItems.map((item) => (
          <div key={item.id} className="min-w-[200px] max-w-[160px] flex-shrink-0 bg-white rounded overflow-hidden shadow-md group cursor-pointer">
            <div className="relative aspect-video overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute bottom-0 left-0 flex items-center">
                <div className="bg-[#e21a22] px-1 py-0.5 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-2 w-2 fill-white" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M4.516 3.548c0-.966.524-1.85 1.372-2.316.848-.465 1.884-.438 2.706.07l7.24 4.452c.767.471 1.236 1.3 1.236 2.193s-.469 1.722-1.236 2.193L8.594 14.592c-.822.508-1.858.535-2.706.07-.848-.466-1.372-1.35-1.372-2.316V3.548z" />
                  </svg>
                </div>
                <div className="bg-black text-white px-1 py-0.5 text-[9px] font-bold">
                  {item.duration}
                </div>
              </div>
            </div>
            <div className="p-1.5">
              <h3 className="text-[11px] font-bold leading-tight text-gray-900 line-clamp-3 group-hover:text-[#0e5088] transition-colors">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Videos;
