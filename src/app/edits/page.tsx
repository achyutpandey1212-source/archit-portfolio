'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MagneticButton } from '@/components/ui/MagneticButton';

// Enhanced video data with more details
const videosData = [
  {
    id: 'jjk-speed-edit-1',
    title: 'JJK Speed Edit - Yuji vs Sukuna',
    anime: 'Jujutsu Kaisen',
    japaneseName: '呪術廻戦',
    category: 'jjk',
    views: '2.5K',
    likes: '324',
    duration: '2:34',
    uploadDate: '2 days ago',
    featured: true,
    difficulty: 'God Tier',
    thumbnail: '/images/thumbnails/jjk-edit-1.jpg',
    description: 'Epic battle sequence with perfect beat sync',
    techniques: ['Beat Sync', 'Color Grading', 'Speed Ramping']
  },
  {
    id: 'demon-slayer-amv-1',
    title: 'Demon Slayer AMV - Tanjiro\'s Journey',
    anime: 'Demon Slayer',
    japaneseName: '鬼滅の刃',
    category: 'demon-slayer',
    views: '1.8K',
    likes: '267',
    duration: '3:21',
    uploadDate: '5 days ago',
    difficulty: 'Master',
    thumbnail: '/images/thumbnails/demon-slayer-1.jpg',
    description: 'Emotional tribute to Tanjiro\'s character development',
    techniques: ['Emotional Editing', 'Parallax Effects', 'Motion Graphics']
  },
  {
    id: 'blue-lock-highlights-1',
    title: 'Blue Lock Highlights - Best Goals',
    anime: 'Blue Lock',
    japaneseName: 'ブルーロック',
    category: 'blue-lock',
    views: '3.2K',
    likes: '412',
    duration: '4:15',
    uploadDate: '1 week ago',
    difficulty: 'Elite',
    thumbnail: '/images/thumbnails/blue-lock-1.jpg',
    description: 'High-energy football compilation with dynamic cuts',
    techniques: ['Sports Editing', 'Dynamic Cuts', 'Audio Sync']
  },
  {
    id: 'naruto-tribute-1',
    title: 'Naruto Tribute - Hokage Dreams',
    anime: 'Naruto',
    japaneseName: 'ナルト',
    category: 'naruto',
    views: '5.1K',
    likes: '689',
    duration: '5:02',
    uploadDate: '2 weeks ago',
    featured: true,
    difficulty: 'Legendary',
    thumbnail: '/images/thumbnails/naruto-1.jpg',
    description: 'Journey from outcast to Hokage',
    techniques: ['Storytelling', 'Character Arc', 'Epic Transitions']
  },
  {
    id: 'dbz-power-up-1',
    title: 'DBZ Power Up Compilation',
    anime: 'Dragon Ball Z',
    japaneseName: 'ドラゴンボールZ',
    category: 'dbz',
    views: '4.7K',
    likes: '578',
    duration: '3:45',
    uploadDate: '3 weeks ago',
    difficulty: 'Ultimate',
    thumbnail: '/images/thumbnails/dbz-1.jpg',
    description: 'Most epic power-up transformations',
    techniques: ['Power Effects', 'Screen Shake', 'Energy Auras']
  },
  {
    id: 'mha-hero-edit-1',
    title: 'My Hero Academia - Plus Ultra',
    anime: 'My Hero Academia',
    japaneseName: '僕のヒーローアカデミア',
    category: 'mha',
    views: '2.9K',
    likes: '345',
    duration: '2:58',
    uploadDate: '1 month ago',
    difficulty: 'Pro Hero',
    thumbnail: '/images/thumbnails/mha-1.jpg',
    description: 'Heroes rising to face their destiny',
    techniques: ['Hero Montage', 'Inspirational Cuts', 'Power Showcases']
  }
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(6);
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (pageRef.current) {
      observer.observe(pageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: 'all', name: 'All Masterpieces', japanese: '全作品', icon: 'fas fa-crown', count: videosData.length },
    { id: 'jjk', name: 'Jujutsu Kaisen', japanese: '呪術廻戦', icon: 'fas fa-magic', count: videosData.filter(v => v.category === 'jjk').length },
    { id: 'demon-slayer', name: 'Demon Slayer', japanese: '鬼滅の刃', icon: 'fas fa-sword', count: videosData.filter(v => v.category === 'demon-slayer').length },
    { id: 'blue-lock', name: 'Blue Lock', japanese: 'ブルーロック', icon: 'fas fa-futbol', count: videosData.filter(v => v.category === 'blue-lock').length },
    { id: 'naruto', name: 'Naruto', japanese: 'ナルト', icon: 'fas fa-leaf', count: videosData.filter(v => v.category === 'naruto').length },
    { id: 'dbz', name: 'Dragon Ball Z', japanese: 'ドラゴンボールZ', icon: 'fas fa-bolt', count: videosData.filter(v => v.category === 'dbz').length },
    { id: 'mha', name: 'My Hero Academia', japanese: '僕のヒーローアカデミア', icon: 'fas fa-fist-raised', count: videosData.filter(v => v.category === 'mha').length }
  ];

  const filteredVideos = activeCategory === 'all' 
    ? videosData 
    : videosData.filter(video => video.category === activeCategory);

  const displayedVideos = filteredVideos.slice(0, itemsToShow);
  const hasMoreVideos = filteredVideos.length > itemsToShow;

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      'God Tier': 'text-red-400 border-red-400',
      'Master': 'text-orange-400 border-orange-400',
      'Elite': 'text-yellow-400 border-yellow-400',
      'Legendary': 'text-purple-400 border-purple-400',
      'Ultimate': 'text-cyan-400 border-cyan-400',
      'Pro Hero': 'text-green-400 border-green-400',
      'default': 'text-gray-400 border-gray-400'
    };
    return colors[difficulty as keyof typeof colors] || colors.default;
  };

  const loadMore = () => {
    setItemsToShow(prev => prev + 6);
  };

  const handleVideoHover = (videoId: string | null) => {
    setHoveredVideo(videoId);
  };

  return (
    <main 
      ref={pageRef}
      className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden pt-24 pb-16"
    >
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/10 via-black to-orange-950/10"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
        <div className="floating-particles-dark opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Enhanced Header Section */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Main Title */}
          <div className="space-y-6 mb-12">
            <h1 className="text-5xl md:text-7xl font-bold font-playfair bg-gradient-to-r from-white via-red-200 to-white bg-clip-text text-transparent leading-tight">
              My <span className="text-red-400">Epic</span> Collection
            </h1>
            
            {/* Japanese Subtitle */}
            <p className="text-red-400 font-dancing text-2xl lg:text-3xl">
              私の叙事詩コレクション (Watashi no Jojishi Collection)
            </p>
            
            {/* Egoistic Description */}
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-gray-200 text-xl lg:text-2xl font-nunito leading-relaxed">
                Welcome to my <span className="text-orange-400 font-bold">legendary arsenal</span> - 
                where every edit is a <span className="text-red-400 font-bold">masterpiece</span>, 
                every frame is <span className="text-yellow-400 font-bold">perfection</span>.
              </p>
              
              <blockquote className="text-red-300 font-dancing text-lg italic border-l-4 border-red-500 pl-6 my-6">
                "I don't just edit videos. I craft cinematic legends."
              </blockquote>
            </div>

            {/* Stats */}
            <div className="flex justify-center items-center space-x-8 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500 font-playfair">{videosData.length}</div>
                <div className="text-sm text-gray-400 font-nunito">Masterpieces</div>
              </div>
              <div className="w-px h-8 bg-red-500/30"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 font-playfair">50K+</div>
                <div className="text-sm text-gray-400 font-nunito">Total Views</div>
              </div>
              <div className="w-px h-8 bg-red-500/30"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-500 font-playfair">6</div>
                <div className="text-sm text-gray-400 font-nunito">Anime Series</div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Category Filter */}
        <div className={`mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h2 className="text-2xl font-bold text-center text-white font-playfair mb-8">
            Choose Your <span className="text-red-400">Battlefield</span>
            <span className="font-dancing text-lg text-gray-400 ml-3">戦場を選ぶ</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <MagneticButton
                key={category.id}
                className={`group relative px-6 py-4 rounded-2xl font-semibold font-nunito transition-all duration-500 transform hover:scale-105 border-2 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-2xl border-transparent'
                    : 'bg-gray-900/50 text-gray-300 hover:bg-gray-800/50 border-gray-700/50 hover:border-red-500/50'
                } backdrop-blur-sm`}
                onClick={() => {
                  setActiveCategory(category.id);
                  setItemsToShow(6);
                }}
              >
                <div className="flex flex-col items-center space-y-1">
                  <div className="flex items-center space-x-2">
                    <i className={`${category.icon} text-lg`}></i>
                    <span className="hidden sm:inline">{category.name}</span>
                    <span className="sm:hidden">{category.id === 'all' ? 'All' : category.id.toUpperCase()}</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-400 font-dancing">{category.japanese}</span>
                    <span className="ml-2 px-2 py-0.5 bg-red-500/20 rounded-full text-red-400">
                      {category.count}
                    </span>
                  </div>
                </div>

                {/* Active indicator */}
                {activeCategory === category.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-orange-600/20 animate-pulse rounded-2xl pointer-events-none"></div>
                )}
              </MagneticButton>
            ))}
          </div>
        </div>

        {/* Enhanced Video Grid */}
        <div className={`transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {displayedVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {displayedVideos.map((video, index) => {
                const isHovered = hoveredVideo === video.id;
                
                return (
                  <div
                    key={video.id}
                    className="group relative rounded-3xl overflow-hidden border border-gray-700/50 bg-gray-900/30 backdrop-blur-sm shadow-2xl hover:shadow-3xl transition-all duration-700 cursor-pointer transform hover:scale-105"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      boxShadow: isHovered ? '0 25px 50px rgba(220, 38, 38, 0.3)' : '0 10px 25px rgba(0, 0, 0, 0.5)'
                    }}
                    onMouseEnter={() => handleVideoHover(video.id)}
                    onMouseLeave={() => handleVideoHover(null)}
                  >
                    {/* Video Thumbnail */}
                    <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                      
                      {/* Placeholder for now - replace with actual thumbnails */}
                      <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/20"></div>
                      
                      {/* Play Button */}
                      <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}>
                        <div className="relative">
                          <div className="absolute inset-0 bg-red-500/30 rounded-full blur-2xl animate-pulse"></div>
                          <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                            <i className="fas fa-play text-white text-lg ml-1"></i>
                          </div>
                          <div className="absolute inset-0 border-2 border-red-400 rounded-full animate-ping opacity-75"></div>
                        </div>
                      </div>

                      {/* Duration Badge */}
                      <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/80 text-white text-sm rounded-lg backdrop-blur-sm border border-red-500/30 font-nunito font-semibold">
                        {video.duration}
                      </div>

                      {/* Featured Badge */}
                      {video.featured && (
                        <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-black text-sm font-bold rounded-full uppercase tracking-wide font-nunito shadow-lg">
                          <span className="flex items-center space-x-1">
                            <i className="fas fa-crown"></i>
                            <span>Featured</span>
                          </span>
                        </div>
                      )}

                      {/* Difficulty Badge */}
                      <div className="absolute top-4 right-4">
                        <div className={`px-3 py-1 bg-black/80 text-sm font-semibold rounded-lg border backdrop-blur-sm font-nunito ${getDifficultyColor(video.difficulty)}`}>
                          {video.difficulty}
                        </div>
                      </div>

                      {/* Hover Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center text-white space-y-2">
                            <div className="text-lg font-bold font-nunito">Watch Now</div>
                            <div className="text-sm opacity-75 font-dancing">{video.japaneseName}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Video Info */}
                    <div className="p-6 space-y-4">
                      {/* Title */}
                      <h3 className="text-xl font-bold text-white line-clamp-2 group-hover:text-red-300 transition-colors duration-300 font-playfair">
                        {video.title}
                      </h3>
                      
                      {/* Japanese Title */}
                      <p className="text-gray-400 font-dancing text-base group-hover:text-red-400 transition-colors duration-300">
                        {video.japaneseName}
                      </p>

                      {/* Description */}
                      <p className="text-gray-500 text-sm font-nunito line-clamp-2">
                        {video.description}
                      </p>

                      {/* Techniques */}
                      <div className="flex flex-wrap gap-2">
                        {video.techniques?.slice(0, 3).map((technique, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-gradient-to-r from-gray-800 to-gray-700 text-gray-300 text-xs rounded-lg border border-gray-600/50 font-nunito"
                          >
                            {technique}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-gray-400 pt-2 border-t border-gray-700/50">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <i className="fas fa-eye text-red-400"></i>
                            <span>{video.views}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <i className="fas fa-heart text-pink-400"></i>
                            <span>{video.likes}</span>
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">{video.uploadDate}</span>
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 transition-transform duration-1000 ${isHovered ? 'translate-x-full' : '-translate-x-full'} pointer-events-none`}></div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl text-gray-600 mb-4">
                <i className="fas fa-search"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-400 font-playfair mb-2">No Videos Found</h3>
              <p className="text-gray-500 font-nunito">
                No masterpieces found in this category yet. More epic content coming soon!
              </p>
            </div>
          )}
          
          {/* Load More Button */}
          {hasMoreVideos && (
            <div className="text-center">
              <MagneticButton
                className="px-10 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold font-nunito text-lg rounded-full shadow-2xl hover:shadow-red-500/30 transition-all duration-500 transform hover:scale-105"
                onClick={loadMore}
              >
                <span className="flex items-center space-x-2">
                  <span>Load More Legends</span>
                  <i className="fas fa-plus"></i>
                </span>
              </MagneticButton>
            </div>
          )}
        </div>

        {/* Back to Home Section */}
        <div className="text-center mt-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold font-playfair text-white">
              Ready for <span className="text-red-400">Collaboration</span>?
            </h3>
            <p className="text-gray-300 font-nunito max-w-2xl mx-auto">
              Impressed by what you see? Let's create something <span className="text-orange-400 font-semibold">legendary</span> together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <MagneticButton className="px-10 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold font-nunito text-lg rounded-full shadow-2xl hover:shadow-red-500/30 transition-all duration-500 transform hover:scale-105">
                <Link href="/contact" className="flex items-center space-x-2">
                  <i className="fas fa-handshake"></i>
                  <span>Let's Collaborate</span>
                </Link>
              </MagneticButton>
              
              <MagneticButton className="px-10 py-4 border-2 border-red-500 text-red-400 font-bold font-nunito text-lg rounded-full hover:bg-red-500 hover:text-black transition-all duration-500">
                <Link href="/" className="flex items-center space-x-2">
                  <i className="fas fa-home"></i>
                  <span>Back to Home</span>
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
