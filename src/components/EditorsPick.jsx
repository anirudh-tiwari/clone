import React from 'react';

const editorsPickItems = [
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

const EditorsPick = () => {
  return (
    <section className="bg-white p-4 border-b border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold uppercase tracking-tighter text-[#0e5088]">Editor's Pick</h2>
      </div>

      <div className="space-y-5">
        {editorsPickItems.map((item) => (
          <div key={item.id} className="flex gap-3 group cursor-pointer border-b border-gray-50 pb-4 last:border-0 last:pb-0">
            <div className="w-[110px] h-[62px] flex-shrink-0 relative overflow-hidden rounded-sm shadow-sm">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex-1">
              <h4 className="text-[13px] font-bold leading-tight text-gray-800 group-hover:text-[#0e5088] transition-colors line-clamp-3">
                {item.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EditorsPick;
