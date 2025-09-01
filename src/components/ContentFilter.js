'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContentFilter({ items, onFilter, categories, type = 'videos' }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    onFilter(filter, searchQuery);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    onFilter(activeFilter, query);
  };

  const getFilterOptions = () => {
    switch (type) {
      case 'videos':
        return [
          { key: 'all', label: 'All Edits', count: items.length },
          { key: 'jjk', label: 'JJK', count: items.filter(i => i.anime === 'jjk').length },
          { key: 'demon-slayer', label: 'Demon Slayer', count: items.filter(i => i.anime === 'demon-slayer').length },
          { key: 'blue-lock', label: 'Blue Lock', count: items.filter(i => i.anime === 'blue-lock').length },
          { key: 'naruto', label: 'Naruto', count: items.filter(i => i.anime === 'naruto').length },
          { key: 'dbz', label: 'DBZ', count: items.filter(i => i.anime === 'dbz').length }
        ];
      case 'skills':
        return [
          { key: 'all', label: 'All Skills', count: items.length },
          ...categories.map(cat => ({
            key: cat.name,
            label: cat.displayName,
            count: items.filter(i => i.category === cat.name).length
          }))
        ];
      case 'achievements':
        return [
          { key: 'all', label: 'All Achievements', count: items.length },
          { key: 'football', label: 'Football', count: items.filter(i => i.category === 'football').length },
          { key: 'youtube', label: 'YouTube', count: items.filter(i => i.category === 'youtube').length },
          { key: 'editing', label: 'Editing', count: items.filter(i => i.category === 'editing').length }
        ];
      default:
        return [{ key: 'all', label: 'All', count: items.length }];
    }
  };

  return (
    <div className="w-full mb-8">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md mx-auto">
          <input
            type="text"
            placeholder={`Search ${type}...`}
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full px-4 py-3 bg-[#1a0b2e]/50 border border-[#00d4ff]/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00d4ff]/50 focus:border-transparent"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2">
        {getFilterOptions().map((option) => (
          <motion.button
            key={option.key}
            onClick={() => handleFilterChange(option.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeFilter === option.key
                ? 'bg-gradient-to-r from-[#00d4ff] to-[#16537e] text-white shadow-lg shadow-[#00d4ff]/25'
                : 'bg-[#1a0b2e]/50 text-gray-300 hover:bg-[#00d4ff]/10 hover:text-[#00d4ff]'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {option.label}
            <span className={`ml-2 text-xs ${
              activeFilter === option.key ? 'text-white/80' : 'text-gray-500'
            }`}>
              ({option.count})
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
