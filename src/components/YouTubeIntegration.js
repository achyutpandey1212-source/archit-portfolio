'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ContentManager } from '@/lib/dataManager';

export default function YouTubeIntegration({ showLive = true }) {
  const [stats, setStats] = useState(ContentManager.getVideoStats());
  const [isLoading, setIsLoading] = useState(false);

  // Simulated real-time data fetching (replace with actual YouTube API)
  const fetchLiveStats = async () => {
    if (!showLive) return;
    
    setIsLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate slight fluctuations in real stats
      const baseStats = ContentManager.getVideoStats();
      const fluctuation = () => Math.floor(Math.random() * 5) - 2;
      
      setStats({
        ...baseStats,
        totalSubscribers: baseStats.totalSubscribers + fluctuation(),
        channelViews: `${(parseInt(baseStats.channelViews.replace('K', '')) * 1000 + Math.floor(Math.random() * 100))}`,
        lastUpdated: new Date().toISOString().split('T')[0]
      });
    } catch (error) {
      console.error('Failed to fetch live stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (showLive) {
      fetchLiveStats();
      const interval = setInterval(fetchLiveStats, 30000); // Update every 30 seconds
      return () => clearInterval(interval);
    }
  }, [showLive]);

  const formatChannelViews = (views) => {
    if (typeof views === 'string' && views.includes('K')) {
      return views;
    }
    const numViews = parseInt(views);
    if (numViews >= 1000) {
      return `${(numViews / 1000).toFixed(1)}K`;
    }
    return numViews.toString();
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <motion.div
        className="bg-gradient-to-br from-[#ff6b35]/20 to-[#ff6b35]/5 border border-[#ff6b35]/30 rounded-lg p-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-2xl font-bold text-[#ff6b35] font-mono">
          {isLoading ? (
            <div className="animate-pulse">...</div>
          ) : (
            stats.totalSubscribers
          )}
        </div>
        <div className="text-sm text-gray-400">Subscribers</div>
        {showLive && (
          <div className="flex items-center justify-center mt-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1"></div>
            <span className="text-xs text-green-400">Live</span>
          </div>
        )}
      </motion.div>

      <motion.div
        className="bg-gradient-to-br from-[#00d4ff]/20 to-[#00d4ff]/5 border border-[#00d4ff]/30 rounded-lg p-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="text-2xl font-bold text-[#00d4ff] font-mono">
          {isLoading ? (
            <div className="animate-pulse">...</div>
          ) : (
            formatChannelViews(stats.channelViews)
          )}
        </div>
        <div className="text-sm text-gray-400">Total Views</div>
        {showLive && (
          <div className="flex items-center justify-center mt-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1"></div>
            <span className="text-xs text-green-400">Live</span>
          </div>
        )}
      </motion.div>

      <motion.div
        className="bg-gradient-to-br from-[#ffd23f]/20 to-[#ffd23f]/5 border border-[#ffd23f]/30 rounded-lg p-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="text-2xl font-bold text-[#ffd23f] font-mono">
          {stats.totalVideos}
        </div>
        <div className="text-sm text-gray-400">Videos</div>
      </motion.div>

      <motion.div
        className="bg-gradient-to-br from-[#16537e]/20 to-[#16537e]/5 border border-[#16537e]/30 rounded-lg p-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="text-2xl font-bold text-[#16537e] font-mono">
          {stats.totalViews}
        </div>
        <div className="text-sm text-gray-400">Edit Views</div>
      </motion.div>
    </div>
  );
}
