import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import EditorsPick from '../components/EditorsPick';

const NewsDetailPage = () => {
  const [showAISummary, setShowAISummary] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  
  // Speaker States
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [wordIndex, setWordIndex] = useState(-1);
  const speakerIntervalRef = useRef(null);
  const wordRefs = useRef([]);

  // Mock data for AI Summary
  const aiSummaryData = {
    summary: "BCCI has announced a balanced India women's squad for the upcoming three-match T20I series against South Africa starting April 15. The highlight of the selection is the maiden call-up for 19-year-old Shweta Sehrawat, while veteran Shikha Pandey makes a comeback to the side led by Harmanpreet Kaur.",
    faqs: [
      {
        q: "Who is the new face in the Indian squad?",
        a: "Shweta Sehrawat, the 19-year-old batting sensation who led India to the U-19 World Cup title, has received her first senior call-up."
      },
      {
        q: "When does the T20I series begin?",
        a: "The series is scheduled to start on April 15, 2026, with all matches taking place in Bengaluru."
      },
      {
        q: "Are there any major returns to the team?",
        a: "Yes, veteran pacer Shikha Pandey has returned to the squad after being omitted from previous assignments."
      }
    ]
  };

  // Mock data for the specific news item (id: 2)
  const newsItem = {
    id: 2,
    category: "CRICKET",
    title: "India women's squad for South Africa T20I series announced, uncapped star gets maiden call-up",
    author: "India TV Sports Desk",
    date: "Updated on: March 24, 2026 12:45 IST",
    image: "https://media.assettype.com/outlookindia/2026-02-19/7m7d9nuy/India-Women.jpg?w=640&h=360&fit=crop&crop=smart",
    imageCaption: "Team India will take on South Africa in a multi-format series starting next month.",
    content: [
      "The Board of Control for Cricket in India (BCCI) on Tuesday announced the India women's squad for the upcoming three-match T20I series against South Africa. The series is set to begin on April 15 in Bengaluru.",
      "In a significant move, the selectors have handed a maiden call-up to 19-year-old batting sensation Shweta Sehrawat following her consistent performances in the domestic circuit and for India A. Sehrawat, who led India to the U-19 World Cup title last year, has been rewarded for her aggressive batting style.",
      "Harmanpreet Kaur will continue to lead the side, while Smriti Mandhana remains her deputy. The squad also sees the return of veteran pacer Shikha Pandey, who was left out of the previous assignment. Richa Ghosh will handle the wicketkeeping duties, with Yastika Bhatia as the backup option.",
      "The spin department will be led by Deepti Sharma and Rajeshwari Gayakwad, supported by the young Radha Yadav. The selectors have opted for a balanced squad, keeping in mind the conditions in Bengaluru and the upcoming global events.",
      "South Africa are expected to name a strong squad for the tour, which also includes three ODIs and a one-off Test match. The detailed schedule for the ODI and Test legs will be announced in due course."
    ]
  };

  // Listen States
  const [isListening, setIsListening] = useState(false);
  const synthRef = useRef(window.speechSynthesis);
  const utteranceRef = useRef(null);
  const heartbeatRef = useRef(null);

  // Clean and prepare content
  const cleanedContent = newsItem.content.map(p => p.trim());
  const fullText = cleanedContent.join(" ");
  const allWords = fullText.split(/\s+/);

  const startSpeaking = () => {
    stopListening(); // Ensure audio is off when speaking
    setIsSpeaking(true);
    let currentIndex = -1;

    const runTeleprompter = (active) => {
      if (!active) return;

      currentIndex++;
      if (currentIndex >= allWords.length) {
        setIsSpeaking(false);
        setWordIndex(-1);
        return;
      }

      setWordIndex(currentIndex);

      const currentWord = allWords[currentIndex];
      let delay = 480; // Default speed

      // Add extra pause for punctuation
      if (currentWord.endsWith('.') || currentWord.endsWith('!') || currentWord.endsWith('?')) {
        delay = 1000; // Longer pause for sentences
      } else if (currentWord.endsWith(',')) {
        delay = 750; // Medium pause for commas
      }

      speakerIntervalRef.current = setTimeout(() => runTeleprompter(true), delay);
    };

    runTeleprompter(true);
  };

  const stopSpeaking = () => {
    setIsSpeaking(false);
    clearTimeout(speakerIntervalRef.current);
    setWordIndex(-1); // Reset index on release
  };

  const stopListening = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    clearInterval(heartbeatRef.current);
    setIsListening(false);
    setWordIndex(-1);
    window.currentUtterance = null;
  };

  const handleToggleListen = () => {
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking();
      setIsListening(true);

      const utterance = new SpeechSynthesisUtterance(fullText);
      utteranceRef.current = utterance;
      window.currentUtterance = utterance; // Prevent GC

      utterance.rate = 0.95;
      utterance.pitch = 1;
      
      utterance.onend = stopListening;
      utterance.onerror = stopListening;

      synthRef.current.cancel();
      
      // Keep-alive heartbeat (faster interval)
      heartbeatRef.current = setInterval(() => {
        if (synthRef.current.speaking) {
          synthRef.current.pause();
          synthRef.current.resume();
        }
      }, 5000);

      synthRef.current.speak(utterance);
    }
  };

  useEffect(() => {
    if (!isSpeaking) {
      clearTimeout(speakerIntervalRef.current);
    }
  }, [isSpeaking]);

  useEffect(() => {
    if (wordIndex >= 0 && wordRefs.current[wordIndex]) {
      const el = wordRefs.current[wordIndex];
      const timer = setTimeout(() => {
        el.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [wordIndex]);

  useEffect(() => {
    return () => clearTimeout(speakerIntervalRef.current);
  }, []);

  return (
    <div className="bg-white min-h-screen pb-10">
      {/* Breadcrumbs */}
      <div className="px-4 py-3 text-[11px] text-gray-500 uppercase tracking-tight flex items-center gap-1.5 border-b border-gray-50">
        <Link to="/" className="hover:text-[#0e5088]">HOME</Link>
        <span>/</span>
        <span className="hover:text-[#0e5088] cursor-pointer">SPORTS</span>
        <span>/</span>
        <span className="text-gray-900 font-medium">{newsItem.category}</span>
      </div>

      <article className="px-4 pt-4">
        {/* Category Tag */}
        <div className="inline-block bg-[#0e5088] text-white text-[10px] font-bold px-2 py-0.5 mb-3 rounded-sm uppercase">
          {newsItem.category}
        </div>

        {/* Headline */}
        <h1 className="text-[22px] font-extrabold leading-[1.2] text-gray-900 mb-4">
          {newsItem.title}
        </h1>

        {/* Author & Date */}
        <div className="flex flex-col gap-1 mb-6 pb-4 border-b border-gray-100">
          <div className="text-[13px] font-bold text-gray-800">By: {newsItem.author}</div>
          <div className="text-[12px] text-gray-500">{newsItem.date}</div>
        </div>

        {/* Social Share */}
        <div className="flex gap-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-[#3b5998] flex items-center justify-center text-white cursor-pointer hover:opacity-90">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#1da1f2] flex items-center justify-center text-white cursor-pointer hover:opacity-90">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#25d366] flex items-center justify-center text-white cursor-pointer hover:opacity-90">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          </div>
        </div>

        {/* Main Image */}
        <figure className="mb-6 -mx-4">
          <img 
            src={newsItem.image} 
            alt={newsItem.title} 
            className="w-full h-auto object-cover"
          />
          <figcaption className="px-4 mt-2 text-[11px] text-gray-500 italic leading-snug">
            {newsItem.imageCaption}
          </figcaption>
        </figure>

        {/* Article Body */}
        <div className="space-y-5 text-[16px] leading-[1.6] text-gray-800">
          {cleanedContent.map((para, pIndex) => {
            const words = para.split(/\s+/);
            let cumulativeIndex = 0;
            for (let i = 0; i < pIndex; i++) {
              cumulativeIndex += cleanedContent[i].split(/\s+/).length;
            }

            return (
              <React.Fragment key={pIndex}>
                <p>
                  {words.map((word, wIndex) => {
                    const globalIndex = cumulativeIndex + wIndex;
                    return (
                      <span 
                        key={wIndex}
                        ref={el => wordRefs.current[globalIndex] = el}
                        className={`transition-all duration-200 ${wordIndex === globalIndex ? 'bg-yellow-300 font-bold scale-110 inline-block px-1 rounded shadow-sm' : ''}`}
                      >
                        {word}{' '}
                      </span>
                    );
                  })}
                </p>
                {pIndex === 1 && (
                  <div className="bg-[#f9f9f9] py-1 border-y border-gray-100 text-center my-6 -mx-4">
                    <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
                    <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
                      Sponsored Content
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </article>

      {/* Ad Placeholder */}
      <div className="bg-[#f9f9f9] py-1 border-b border-gray-100 text-center my-6">
        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Advertisement</span>
        <div className="h-[50px] flex items-center justify-center text-[10px] text-gray-300 italic">
          Sponsored Content
        </div>
      </div>

      <EditorsPick />

      {/* Sticky Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-white border-t border-gray-200 h-[60px] flex items-center justify-around px-4 z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setShowAISummary(true)}
          className="flex flex-col items-center gap-0.5 text-[#0e5088]"
        >
          <div className="w-8 h-8 rounded-full bg-[#0e5088]/10 flex items-center justify-center">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v2h-2zm0 4h2v6h-2z"/></svg>
          </div>
          <span className="text-[10px] font-bold uppercase">AI Summary</span>
        </button>

        <button 
          onMouseDown={startSpeaking}
          onMouseUp={stopSpeaking}
          onMouseLeave={stopSpeaking}
          onTouchStart={startSpeaking}
          onTouchEnd={stopSpeaking}
          className={`flex flex-col items-center gap-0.5 transition-colors ${isSpeaking ? 'text-red-600' : 'text-[#0e5088]'}`}
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isSpeaking ? 'bg-red-100 scale-125 shadow-lg ring-2 ring-red-600' : 'bg-[#0e5088]/10'}`}>
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
          </div>
          <span className="text-[10px] font-bold uppercase">{isSpeaking ? 'Reading...' : 'Speaker'}</span>
        </button>

        <button 
          onClick={handleToggleListen}
          className={`flex flex-col items-center gap-0.5 transition-colors ${isListening ? 'text-[#0e5088]' : 'text-gray-400'}`}
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-[#0e5088] text-white scale-110 shadow-lg' : 'bg-gray-100 text-gray-400'}`}>
            {isListening ? (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            )}
          </div>
          <span className="text-[10px] font-bold uppercase">{isListening ? 'Stop' : 'Listen'}</span>
        </button>
      </div>

      {/* AI Summary Bottom Sheet */}
      {showAISummary && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowAISummary(false)}
          ></div>
          <div className="relative bg-white rounded-t-2xl max-w-[480px] mx-auto w-full max-h-[85vh] overflow-y-auto animate-slide-up shadow-2xl">
            {/* Handle */}
            <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto my-3"></div>
            
            <div className="px-6 pb-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[#0e5088] rounded-full flex items-center justify-center">
                    <span className="text-[10px] text-white font-bold">AI</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0e5088] uppercase tracking-tight">AI Smart Summary</h2>
                </div>
                <button 
                  onClick={() => setShowAISummary(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>
              </div>

              {/* Summary Text */}
              <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 mb-8">
                <p className="text-[15px] leading-relaxed text-gray-800 font-medium italic">
                  "{aiSummaryData.summary}"
                </p>
              </div>

              {/* FAQs Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest border-b-2 border-red-600 inline-block pb-1 mb-2">
                  Article FAQs
                </h3>
                
                <div className="space-y-3">
                  {aiSummaryData.faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-100 rounded-lg overflow-hidden">
                      <button 
                        onClick={() => setOpenFaqIndex(openFaqIndex === index ? -1 : index)}
                        className={`w-full text-left px-4 py-3 flex items-center justify-between transition-all duration-300 ${
                          openFaqIndex === index 
                          ? 'bg-gradient-to-r from-[#0e5088] to-[#3b82f6] text-white' 
                          : 'bg-white text-gray-900 hover:bg-gray-50'
                        }`}
                      >
                        <span className={`text-[15px] ${openFaqIndex === index ? 'font-black' : 'font-bold'}`}>
                          {faq.q}
                        </span>
                        <svg 
                          className={`w-4 h-4 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : ''}`} 
                          fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      <div className={`transition-all duration-300 ease-in-out ${
                        openFaqIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <div className={`px-4 py-4 text-[14px] leading-relaxed border-t transition-colors duration-300 ${
                          openFaqIndex === index 
                          ? 'bg-gradient-to-r from-[#0e5088] to-[#3b82f6] text-white border-white/10' 
                          : 'bg-gray-50/50 text-gray-700 border-gray-100'
                        }`}>
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  Generated by India TV AI Assistant
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsDetailPage;
