import React, { useState } from 'react';

const Rankings = () => {
  const [activeTab, setActiveTab] = useState('Test');
  const [activeCategory, setActiveCategory] = useState('Team');

  const teamData = [
    { rank: 1, team: 'Australia', rating: 131, point: 3138, logo: "https://static.indiatvnews.com/ins-web/images/cricket/flags/australia.png" },
    { rank: 2, team: 'South Africa', rating: 119, point: 2256, logo: "https://static.indiatvnews.com/ins-web/images/cricket/flags/south-africa.png" },
    { rank: 3, team: 'India', rating: 104, point: 2600, logo: "https://static.indiatvnews.com/ins-web/images/cricket/flags/india.png" },
    { rank: 4, team: 'England', rating: 102, point: 2850, logo: "https://static.indiatvnews.com/ins-web/images/cricket/flags/england.png" },
    { rank: 5, team: 'New Zealand', rating: 101, point: 1717, logo: "https://static.indiatvnews.com/ins-web/images/cricket/flags/new-zealand.png" },
  ];

  return (
    <section className="bg-white p-4 border-b border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-lg font-bold uppercase tracking-tighter text-[#0e5088]">ICC Ranking | WTC Rankings</h2>
      </div>

      {/* Main Tabs */}
      <div className="flex border-b mb-4 overflow-x-auto">
        {['Test Ranking', 'ODI Ranking', 'T20 Ranking'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.split(' ')[0])}
            className={`px-4 py-2 text-xs font-bold whitespace-nowrap ${
              activeTab === tab.split(' ')[0]
                ? 'border-b-2 border-[#0e5088] text-[#0e5088]'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Sub Tabs */}
      <div className="flex bg-gray-50 rounded p-1 mb-4">
        {['Team', 'Batting', 'Bowling', 'All Rounder'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-1 py-1.5 text-[10px] font-bold rounded ${
              activeCategory === cat ? 'bg-[#0e5088] text-white shadow-sm' : 'text-[#0e5088]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Table */}
      <table className="w-full text-xs text-left border-collapse">
        <thead className="bg-gray-50 text-gray-500 font-bold">
          <tr>
            <th className="p-2 border-b">Rank</th>
            <th className="p-2 border-b">Team</th>
            <th className="p-2 border-b">Rating</th>
            <th className="p-2 border-b">Point</th>
          </tr>
        </thead>
        <tbody>
          {teamData.map((item) => (
            <tr key={item.rank} className="hover:bg-gray-50 border-b last:border-0">
              <td className="p-2">{item.rank}</td>
              <td className="p-2 flex items-center gap-2">
                {/* Country logo */}
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden border border-gray-100">
                   <img src={item.logo} alt={item.team} className="w-full h-full object-cover" />
                </div>
                {item.team}
              </td>
              <td className="p-2">{item.rating}</td>
              <td className="p-2 font-semibold">{item.point}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="w-full mt-4 py-2 text-blue-600 text-[11px] font-bold hover:underline">
        View Full »
      </button>
      <p className="text-center text-[9px] text-gray-400 mt-2">
        Last updated on 24 Mar 2026
      </p>
    </section>
  );
};

export default Rankings;
