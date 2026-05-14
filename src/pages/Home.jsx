import React from 'react'
import Scorecard from '../components/Scorecard'
import CricketNews from '../components/CricketNews'
import Rankings from '../components/Rankings'
import Videos from '../components/Videos'
import EditorsPick from '../components/EditorsPick'
import WebStories from '../components/WebStories'

function Home() {
  return (
    <>
      <Scorecard />
      
      {/* Ad Placeholder */}
      <div className="bg-[#f9f9f9] py-1 border-b border-gray-100 text-center">
        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
        <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
          Sponsored Content
        </div>
      </div>
      
      <CricketNews />
      
      {/* Ad Placeholder */}
      <div className="bg-[#f9f9f9] py-1 border-b border-gray-100 text-center">
        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
        <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
          Sponsored Content
        </div>
      </div>

      <Rankings />

      {/* Ad Placeholder */}
      <div className="bg-[#f9f9f9] py-1 border-b border-gray-100 text-center">
        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
        <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
          Sponsored Content
        </div>
      </div>

      <Videos />
      
      <EditorsPick />

      {/* Ad Placeholder */}
      <div className="bg-[#f9f9f9] py-1 border-b border-gray-100 text-center">
        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
        <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
          Sponsored Content
        </div>
      </div>

      <WebStories />

      {/* Ad Placeholder */}
      <div className="bg-[#f9f9f9] py-1 border-b border-gray-100 text-center">
        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
        <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
          Sponsored Content
        </div>
      </div>
    </>
  )
}

export default Home
