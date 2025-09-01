'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ContentManager } from '@/lib/dataManager';

export default function AchievementShowcase() {
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const achievements = ContentManager.getFeaturedAchievements();
  const stats = ContentManager.getAchievementStats();

  const getMedalIcon = (medal) => {
    const colors = {
      gold: '#ffd23f',
      silver: '#c0c0c0',
      bronze: '#cd7f32'
    };
    
    return (
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm`}
        style={{ backgroundColor: colors[medal] }}
      >
        {medal === 'gold' ? '🥇' : medal === 'silver' ? '🥈' : '🥉'}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Achievement Stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        <motion.div
          className="bg-gradient-to-br from-[#ffd23f]/20 to-[#ffd23f]/5 border border-[#ffd23f]/30 rounded-lg p-3 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-xl font-bold text-[#ffd23f]">{stats.goldMedals}</div>
          <div className="text-xs text-gray-400">Gold</div>
        </motion.div>
        
        <motion.div
          className="bg-gradient-to-br from-gray-300/20 to-gray-300/5 border border-gray-300/30 rounded-lg p-3 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="text-xl font-bold text-gray-300">{stats.silverMedals}</div>
          <div className="text-xs text-gray-400">Silver</div>
        </motion.div>
        
        <motion.div
          className="bg-gradient-to-br from-orange-400/20 to-orange-400/5 border border-orange-400/30 rounded-lg p-3 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="text-xl font-bold text-orange-400">{stats.bronzeMedals}</div>
          <div className="text-xs text-gray-400">Bronze</div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-[#00d4ff]/20 to-[#00d4ff]/5 border border-[#00d4ff]/30 rounded-lg p-3 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="text-xl font-bold text-[#00d4ff]">{stats.footballTournaments}</div>
          <div className="text-xs text-gray-400">Football</div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-[#ff6b35]/20 to-[#ff6b35]/5 border border-[#ff6b35]/30 rounded-lg p-3 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="text-xl font-bold text-[#ff6b35]">{stats.editingAwards}</div>
          <div className="text-xs text-gray-400">Editing</div>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-[#16537e]/20 to-[#16537e]/5 border border-[#16537e]/30 rounded-lg p-3 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="text-xl font-bold text-[#16537e]">{stats.youtubeMillestones}</div>
          <div className="text-xs text-gray-400">YouTube</div>
        </motion.div>
      </div>

      {/* Featured Achievements */}
      <div className="grid md:grid-cols-2 gap-6">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            className="bg-gradient-to-br from-[#1a0b2e]/80 to-[#0a0a0a]/80 border border-[#00d4ff]/20 rounded-xl p-6 cursor-pointer hover:border-[#00d4ff]/40 transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => setSelectedAchievement(achievement)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                {getMedalIcon(achievement.medal)}
              </div>
              
              <div className="flex-grow">
                <h3 className="text-lg font-bold text-white mb-2 font-orbitron">
                  {achievement.title}
                </h3>
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                  {achievement.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#00d4ff]">
                    {new Date(achievement.date).toLocaleDateString()}
                  </span>
                  <span className="text-xs text-gray-500 px-2 py-1 bg-[#1a0b2e]/50 rounded">
                    {achievement.category.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Achievement Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAchievement(null)}
          >
            <motion.div
              className="bg-gradient-to-br from-[#1a0b2e] to-[#0a0a0a] border border-[#00d4ff]/30 rounded-xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  {getMedalIcon(selectedAchievement.medal)}
                  <h2 className="text-xl font-bold text-white font-orbitron">
                    {selectedAchievement.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedAchievement(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              
              <p className="text-gray-300 mb-4">{selectedAchievement.description}</p>
              
              {selectedAchievement.stats && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  {Object.entries(selectedAchievement.stats).map(([key, value]) => (
                    <div key={key} className="bg-[#1a0b2e]/50 rounded-lg p-3 text-center">
                      <div className="text-[#00d4ff] font-bold">{value}</div>
                      <div className="text-xs text-gray-400 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="text-sm text-gray-400">
                <span className="font-semibold">Date:</span> {new Date(selectedAchievement.date).toLocaleDateString()}
                {selectedAchievement.venue && (
                  <>
                    <br />
                    <span className="font-semibold">Venue:</span> {selectedAchievement.venue}
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
