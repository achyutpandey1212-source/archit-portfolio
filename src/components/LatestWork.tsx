'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { MagneticButton } from './ui/MagneticButton';

interface VideoData {
  id: string;
  title: string;
  views: string;
  anime: string;
  japaneseName?: string;
  featured?: boolean;
  duration?: string;
  uploadDate?: string;
  category?: string;
  difficulty?: string;
  thumbnail?: string;
}

const videosData: VideoData[] = [
  {
    id: 'jjk-speed-edit',
    title: 'JJK Speed Edit - Yuji vs Sukuna',
    views: '2.5K',
    anime: 'Jujutsu Kaisen',
    japaneseName: '呪術廻戦',
    featured: true,
    duration: '2:34',
    uploadDate: '2 days ago',
    category: 'Speed Edit',
    difficulty: 'God Tier',
    thumbnail: '/images/thumbnails/jjk-edit.jpg'
  },
  {
    id: 'demon-slayer-amv',
    title: 'Demon Slayer AMV - Tanjiro\'s Journey',
    views: '1.8K',
    anime: 'Demon Slayer',
    japaneseName: '鬼滅の刃',
    duration: '3:21',
    uploadDate: '5 days ago',
    category: 'AMV',
    difficulty: 'Master',
    thumbnail: '/images/thumbnails/demon-slayer.jpg'
  },
  {
    id: 'blue-lock-highlights',
    title: 'Blue Lock Highlights - Best Goals',
    views: '3.2K',
    anime: 'Blue Lock',
    japaneseName: 'ブルーロック',
    duration: '4:15',
    uploadDate: '1 week ago',
    category: 'Highlights',
    difficulty: 'Elite',
    thumbnail: '/images/thumbnails/blue-lock.jpg'
  },
  {
    id: 'naruto-tribute',
    title: 'Naruto Tribute - Hokage Dreams',
    views: '5.1K',
    anime: 'Naruto',
    japaneseName: 'ナルト',
    duration: '5:02',
    uploadDate: '2 weeks ago',
    category: 'Tribute',
    difficulty: 'Legendary',
    thumbnail: '/images/thumbnails/naruto.jpg'
  },
  {
    id: 'dbz-power-up',
    title: 'DBZ Power Up Compilation',
    views: '4.7K',
    anime: 'Dragon Ball Z',
    japaneseName: 'ドラゴンボールZ',
    duration: '3:45',
    uploadDate: '3 weeks ago',
    category: 'Compilation',
    difficulty: 'Ultimate',
    thumbnail: '/images/thumbnails/dbz.jpg'
  },
  {
    id: 'mha-hero-edit',
    title: 'My Hero Academia - Plus Ultra',
    views: '2.9K',
    anime: 'My Hero Academia',
    japaneseName: '僕のヒーローアカデミア',
    duration: '2:58',
    uploadDate: '1 month ago',
    category: 'Speed Edit',
    difficulty: 'Pro Hero',
    thumbnail: '/images/thumbnails/mha.jpg'
  }
];

// Fixed star rendering to prevent hydration errors
const renderStarRating = (videoId: string): React.ReactElement[] => {
  // Generate deterministic rating based on video ID hash
  const hash = videoId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const rating = Math.min(5, Math.max(3, Math.floor((hash % 3) + 3)));
  
  return Array.from({ length: 5 }, (_, i) => (
    <i 
      key={i}
      className={`fas fa-star text-xs drop-shadow-sm ${
        i < rating ? 'text-yellow-500' : 'text-gray-600'
      }`}
    />
  ));
};

export function LatestWork() {
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleVideoHover = (videoId: string | null) => {
    setHoveredVideo(videoId);
  };

  const getCategoryColor = (category?: string) => {
    const colors = {
      'Speed Edit': 'from-red-500 to-orange-500',
      'AMV': 'from-purple-500 to-pink-500',
      'Highlights': 'from-blue-500 to-cyan-500',
      'Tribute': 'from-yellow-500 to-orange-500',
      'Compilation': 'from-green-500 to-teal-500',
      'default': 'from-gray-500 to-gray-600'
    };
    return colors[category as keyof typeof colors] || colors.default;
  };

  const getDifficultyColor = (difficulty?: string) => {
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

  return (
    <section 
      ref={sectionRef}
      id="portfolio" 
      className="py-20 lg:py-32 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden"
    >
      {/* Enhanced Dark Background with Manga Panel Integration */}
      <div className="absolute inset-0">
        {/* Manga panel image as background */}
        <div 
          className="absolute inset-0 opacity-5 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/manga-panels-bg.jpg')`,
            backgroundBlendMode: 'multiply'
          }}
        ></div>
        
        {/* Dark overlays and effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/10 via-black to-orange-950/10"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
        <div className="floating-particles-dark"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Section Header with Egoistic Japanese Elements */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Section Number and Title */}
          <div className="inline-flex items-center justify-center space-x-6 mb-8">
            <span className="text-red-500 text-4xl font-bold font-amatic">03</span>
            <div className="w-20 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded-full shadow-lg shadow-red-500/50"></div>
            <h2 className="text-5xl md:text-7xl font-bold font-playfair bg-gradient-to-r from-white via-red-200 to-white bg-clip-text text-transparent">
              My Masterpieces
            </h2>
          </div>

          {/* Japanese Subtitle */}
          <div className="mb-6">
            <p className="text-red-400 font-dancing text-2xl mb-2">
              私の傑作 (Watashi no Kessaku)
            </p>
            <div className="w-32 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
          </div>
          
          {/* Egoistic Description */}
          <div className="max-w-4xl mx-auto space-y-6">
            <p className="text-gray-200 text-xl lg:text-2xl font-nunito leading-relaxed">
              These aren't just edits - they're <span className="text-red-400 font-bold">cinematic experiences</span> that 
              redefine what's possible in anime video editing.
            </p>
            
            <blockquote className="text-red-300 font-dancing text-xl italic border-l-4 border-red-500 pl-6 my-8 max-w-2xl mx-auto">
              "I don't create content. I craft legends."
            </blockquote>
          </div>

          {/* Enhanced Stats with Japanese Elements */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12">
            <div className="text-center group cursor-pointer">
              <div className="text-4xl font-bold text-red-500 font-playfair group-hover:scale-110 transition-transform duration-300">500+</div>
              <div className="text-sm text-gray-400 font-nunito">動画作品 (Videos)</div>
              <div className="text-xs text-red-400 font-dancing">Masterpieces</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-4xl font-bold text-orange-500 font-playfair group-hover:scale-110 transition-transform duration-300">50K+</div>
              <div className="text-sm text-gray-400 font-nunito">総再生回数 (Views)</div>
              <div className="text-xs text-orange-400 font-dancing">Conquered</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-4xl font-bold text-yellow-500 font-playfair group-hover:scale-110 transition-transform duration-300">171</div>
              <div className="text-sm text-gray-400 font-nunito">登録者 (Subscribers)</div>
              <div className="text-xs text-yellow-400 font-dancing">Growing Army</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-4xl font-bold text-purple-500 font-playfair group-hover:scale-110 transition-transform duration-300">∞</div>
              <div className="text-sm text-gray-400 font-nunito">可能性 (Potential)</div>
              <div className="text-xs text-purple-400 font-dancing">Unlimited</div>
            </div>
          </div>
        </div>

        {/* Enhanced Video Grid with Manga-Style Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {videosData.map((video, index) => {
            const isFeatured = video.featured;
            const isHovered = hoveredVideo === video.id;
            
            return (
              <div
                key={video.id}
                className={`group relative rounded-3xl overflow-hidden border transition-all duration-700 cursor-pointer transform hover:scale-105 ${
                  isFeatured 
                    ? 'md:col-span-2 lg:col-span-2 border-red-500/40 bg-gradient-to-br from-red-500/5 to-orange-500/5' 
                    : 'border-gray-700/50 bg-gray-900/30'
                } ${isHovered ? 'shadow-2xl shadow-red-500/30' : 'hover:shadow-xl hover:shadow-orange-500/20'} backdrop-blur-sm ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  animationDelay: `${index * 150}ms`,
                  transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: isHovered ? '0 25px 50px rgba(220, 38, 38, 0.3)' : '0 10px 25px rgba(0, 0, 0, 0.5)'
                }}
                onMouseEnter={() => handleVideoHover(video.id)}
                onMouseLeave={() => handleVideoHover(null)}
              >
                {/* Enhanced Video Thumbnail */}
                <div className={`relative ${isFeatured ? 'aspect-video' : 'aspect-video'} bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden`}>
                  
                  {/* Dynamic Thumbnail Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(video.category)} opacity-20 transition-opacity duration-500 ${isHovered ? 'opacity-40' : ''}`}></div>
                    
                    {/* Enhanced Play Button */}
                    <div className={`relative z-10 transition-all duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}>
                      <div className="relative group">
                        {/* Outer Glow */}
                        <div className="absolute inset-0 bg-red-500/30 rounded-full blur-2xl animate-pulse group-hover:bg-orange-500/40 transition-colors duration-500"></div>
                        
                        {/* Play Icon */}
                        <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                          <i className={`fas fa-play text-white text-xl ${isFeatured ? 'text-2xl' : 'text-xl'} ml-1`}></i>
                        </div>
                        
                        {/* Inner Pulse Ring */}
                        <div className="absolute inset-0 border-2 border-red-400 rounded-full animate-ping opacity-75"></div>
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/80 text-white text-sm rounded-lg backdrop-blur-sm border border-red-500/30 font-nunito font-semibold">
                      {video.duration}
                    </div>

                    {/* Featured Badge */}
                    {isFeatured && (
                      <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white text-sm font-bold rounded-full uppercase tracking-wide font-nunito shadow-lg">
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

                    {/* Category Badge */}
                    <div className="absolute bottom-4 left-4">
                      <div className={`px-3 py-1 bg-gradient-to-r ${getCategoryColor(video.category)} text-white text-sm font-bold rounded-lg shadow-lg font-nunito`}>
                        {video.category}
                      </div>
                    </div>
                  </div>

                  {/* Hover Overlay with Japanese Text */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white space-y-2">
                        <div className="text-lg font-bold font-nunito">再生する (Play Now)</div>
                        <div className="text-sm opacity-75 font-dancing">{video.japaneseName}</div>
                        <div className="text-xs text-red-400 font-nunito">{video.anime}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Video Info */}
                <div className="p-6 lg:p-8 space-y-4">
                  {/* Title */}
                  <h3 className={`font-bold text-white line-clamp-2 group-hover:text-red-300 transition-colors duration-300 ${isFeatured ? 'text-2xl lg:text-3xl font-playfair' : 'text-xl font-playfair'}`}>
                    {video.title}
                  </h3>
                  
                  {/* Japanese Title */}
                  <p className="text-gray-400 font-dancing text-lg group-hover:text-red-400 transition-colors duration-300">
                    {video.japaneseName}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-400 font-nunito">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center space-x-1">
                        <i className="fas fa-eye text-red-400"></i>
                        <span>{video.views} views</span>
                      </span>
                      <span>•</span>
                      <span>{video.uploadDate}</span>
                    </div>
                  </div>

                  {/* Bottom Info */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-300 font-medium font-nunito">{video.anime}</span>
                    </div>
                    
                    {/* FIXED: Deterministic Star Rating */}
                    <div className="flex items-center space-x-1">
                      {renderStarRating(video.id)}
                    </div>
                  </div>
                </div>

                {/* Manga-Style Shine Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 transition-transform duration-1000 ${isHovered ? 'translate-x-full' : '-translate-x-full'} pointer-events-none`}></div>
                
                {/* Manga Panel Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-500/30 rounded-3xl transition-colors duration-500 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Enhanced CTA Section with Japanese Elements */}
        <div className={`text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Egoistic Statement */}
          <div className="max-w-4xl mx-auto mb-12 space-y-6">
            <h3 className="text-3xl lg:text-4xl font-bold font-playfair text-white mb-6">
              The <span className="text-red-400">Legend</span> Continues
            </h3>
            
            <p className="text-gray-200 font-nunito text-lg lg:text-xl leading-relaxed">
              Want to witness more <span className="text-orange-400 font-bold">epic transformations</span> of your favorite anime? 
              My complete arsenal contains over 500 videos that have <span className="text-red-400 font-bold">redefined the genre</span>.
            </p>
            
            <p className="text-gray-400 font-dancing text-lg italic">
              伝説はここから始まる (The legend starts here)
            </p>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <MagneticButton className="group px-12 py-6 bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white font-bold font-nunito text-lg rounded-full shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-500 transform hover:scale-105 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Link href="/edits" className="relative z-10 flex items-center space-x-3">
                <i className="fas fa-crown"></i>
                <span>全作品を見る (View All Masterpieces)</span>
                <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
              </Link>
            </MagneticButton>

            <MagneticButton className="px-12 py-6 border-2 border-red-500 text-red-400 font-bold font-nunito text-lg rounded-full hover:bg-red-500 hover:text-black transition-all duration-500 relative overflow-hidden">
              <Link href="/contact" className="flex items-center space-x-3">
                <i className="fas fa-handshake"></i>
                <span>コラボレーション (Collaborate)</span>
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
