import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Live Scores', path: '/#live-scores' },
  { name: 'Community', path: '/community' },
  { name: 'Series', path: '#series' },
  { name: 'Fixtures', path: '#fixtures' },
  { name: 'Results', path: '#results' },
  { name: 'Photos', path: '#photos' },
  { name: 'Videos', path: '#videos' },
  { name: 'Teams', path: '#teams' }
];

const Navigation = () => {
  return (
    <nav className="bg-[#0b416e] text-white overflow-x-auto whitespace-nowrap scrollbar-hide sticky top-[56px] z-40">
      <ul className="flex items-center px-4 py-2 gap-6 text-[11px] font-bold uppercase tracking-tight">
        {categories.map((category) => (
          <li key={category.name} className="cursor-pointer">
            {category.path.startsWith('/') ? (
              <Link to={category.path} className="hover:text-gray-300">
                {category.name}
              </Link>
            ) : (
              <a href={category.path} className="hover:text-gray-300">
                {category.name}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
