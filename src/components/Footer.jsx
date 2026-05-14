import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-gray-400 p-6 text-center text-xs">
      <div className="mb-6">
        <h3 className="text-white font-bold mb-3 uppercase text-[10px] tracking-[2px] text-[#e21a22]">India TV :</h3>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 uppercase text-[9px] font-bold">
          <a href="#contact" className="hover:text-white transition-colors">Contact Us</a>
          <a href="#about" className="hover:text-white transition-colors">About Us</a>
          <a href="#advertise" className="hover:text-white transition-colors">Advertise</a>
          <a href="#complaint" className="hover:text-white transition-colors">Complaint Redressal</a>
          <a href="#investors" className="hover:text-white transition-colors">Investors Column</a>
        </div>
      </div>

      <div className="mb-6 border-t border-gray-800 pt-6">
        <h3 className="text-white font-bold mb-3 uppercase text-[10px] tracking-[2px] text-[#e21a22]">Be connected :</h3>
        <div className="flex justify-center gap-8">
          <a href="#fb" className="text-gray-400 hover:text-white transition-all transform hover:scale-110">
             <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.324v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
          </a>
          <a href="#tw" className="text-gray-400 hover:text-white transition-all transform hover:scale-110">
             <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
          </a>
          <a href="#ig" className="text-gray-400 hover:text-white transition-all transform hover:scale-110">
             <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
        </div>
      </div>

      <div className="mb-6 border-t border-gray-800 pt-6">
        <h3 className="text-white font-bold mb-3 uppercase text-[10px] tracking-[2px] text-[#e21a22]">Other Services :</h3>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 uppercase text-[9px] font-bold">
          <a href="#livetv" className="hover:text-white">Live TV</a>
          <a href="#world" className="hover:text-white">World News</a>
          <a href="#photos" className="hover:text-white">Photos</a>
          <a href="#videos" className="hover:text-white">Videos</a>
          <a href="#sports" className="hover:text-white">Sports News</a>
          <a href="#bollywood" className="hover:text-white">Bollywood News</a>
          <a href="#business" className="hover:text-white">Business News</a>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-6 mt-6">
        <p className="mb-4 text-[10px] text-gray-500 italic">© 2009-2026 Independent News Service. All rights reserved.</p>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[9px] uppercase font-bold tracking-tight">
          <a href="#sitemap" className="hover:text-white">Site Map</a>
          <span className="text-gray-700">|</span>
          <a href="#legal" className="hover:text-white">Legal disclaimer</a>
          <span className="text-gray-700">|</span>
          <a href="#privacy" className="hover:text-white">Privacy Policy</a>
          <span className="text-gray-700">|</span>
          <a href="#csr" className="hover:text-white">CSR Policy</a>
          <span className="text-gray-700">|</span>
          <a href="#complaint" className="hover:text-white">Complaint Redressal</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
