import React from 'react';

const Scorecard = () => {
  return (
    <section className="bg-white p-3 border-b border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 flex-1">
          <h2 className="text-[14px] font-bold uppercase tracking-tighter text-[#0e5088]">Live Scorecard</h2>
          <div className="flex-1 h-[2px] bg-gray-100 relative max-w-[50px]">
          </div>
        </div>
        <div className="flex gap-1 text-[9px] font-bold">
          <button className="text-gray-400 px-2 py-0.5 border border-gray-200 rounded">CURRENT</button>
          <button className="text-white bg-[#0e5088] px-2 py-0.5 rounded border border-[#0e5088]">UPCOMING</button>
          <button className="text-gray-400 px-2 py-0.5 border border-gray-200 rounded">RECENT</button>
        </div>
      </div>

      <div className="border border-gray-100 rounded p-3 bg-[#fdfdfd] shadow-sm">
        <div className="flex justify-between items-center mb-2 border-b border-gray-50 pb-1">
          <span className="text-[9px] text-gray-500 font-bold uppercase tracking-tight">Indian Premier League, 2026</span>
          <span className="text-[8px] bg-red-50 text-[#e21a22] px-1 rounded border border-red-100 uppercase font-bold">Upcoming</span>
        </div>
        
        <div className="space-y-3 mt-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex-shrink-0">
                <img 
                  src="https://gcdnimages.entitysport.com/assets/uploads/2023/06/Rectangle-3348-2023-06-07T112223.720.png" 
                  alt="RCB" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-sm font-bold text-gray-800">Royal Challengers Bengaluru</span>
            </div>
            <span className="text-[10px] font-bold text-gray-400 italic">YET TO BAT</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex-shrink-0">
                <img 
                  src="https://gcdnimages.entitysport.com/assets/uploads/2021/03/SRH-Logo.png" 
                  alt="SRH" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-sm font-bold text-gray-800">Sunrisers Hyderabad</span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100 text-[10px] text-gray-500 font-medium text-center">
          Match Starts <span className="text-gray-800 font-bold">28 March, 2026 19:30 IST</span>
        </div>
      </div>
    </section>
  );
};

export default Scorecard;
