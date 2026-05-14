import React from 'react';

const Header = () => {
  return (
    <header className="bg-[#0e5088] text-white p-2 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {/* Hamburger Menu */}
        <button className="p-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        {/* India TV Logo */}
        <div className="flex items-center">
          <img 
            src="https://static.indiatv.in/khabar-global/images/cricket-logo.png" 
            alt="India TV Cricket" 
            className="h-10 object-contain"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Search Icon */}
        <button className="p-1.5 hover:bg-white/10 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        {/* Live TV Button */}
        <button className="bg-[#e21a22] whitespace-nowrap min-w-max text-white px-2 py-1 rounded-[4px] text-[10px] font-black flex items-center gap-1 uppercase shadow-lg transform active:scale-95 transition-all">
          <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
          Live TV
        </button>
        {/* Home Icon */}
        <button className="p-1.5 hover:bg-white/10 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
