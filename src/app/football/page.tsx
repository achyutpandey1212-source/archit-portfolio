'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MagneticButton } from '@/components/ui/MagneticButton';

export default function FootballPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeAchievement, setActiveAchievement] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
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

    // Mouse tracking for dynamic effects
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const achievements = [
    {
      id: 'cbse-champion',
      title: 'CBSE Football Champion',
      japanese: 'CBSEフットボールチャンピオン',
      description: 'Led the team to absolute victory in the inter-school tournament. Dominated every match with strategic leadership and unstoppable performance.',
      date: 'March 2024',
      icon: 'fas fa-trophy',
      color: 'from-yellow-500 to-orange-500',
      stats: { goals: 8, assists: 6, matches: 7 },
      highlight: 'Tournament MVP'
    },
    {
      id: 'team-captain',
      title: 'Team Captain & Leader',
      japanese: 'チームキャプテン',
      description: 'Appointed as team captain for exceptional leadership qualities. Transformed a group of players into an unstoppable championship squad.',
      date: '2023-2024',
      icon: 'fas fa-crown',
      color: 'from-blue-500 to-cyan-500',
      stats: { seasons: 2, victories: 15, leadership: 100 },
      highlight: 'Natural Born Leader'
    },
    {
      id: 'top-striker',
      title: 'Elite Striker',
      japanese: 'エリートストライカー',
      description: 'Top goal scorer with precision finishing and game-changing moments. Every shot is calculated, every goal is legendary.',
      date: '2023-2024',
      icon: 'fas fa-bullseye',
      color: 'from-red-500 to-pink-500',
      stats: { goals: 23, accuracy: 89, gameWinners: 12 },
      highlight: 'Deadly Precision'
    }
  ];

  const teamGallery = [
    { id: 1, name: 'Championship Victory', description: 'The moment we claimed our destiny', category: 'victory' },
    { id: 2, name: 'Team Strategy', description: 'Planning the perfect attack', category: 'training' },
    { id: 3, name: 'Goal Celebration', description: 'Pure euphoria after scoring', category: 'highlights' },
    { id: 4, name: 'Team Unity', description: 'Strength in brotherhood', category: 'team' },
    { id: 5, name: 'Tournament Trophy', description: 'The golden prize of champions', category: 'victory' },
    { id: 6, name: 'Field Domination', description: 'Controlling every play', category: 'highlights' }
  ];

  const playerStats = [
    { label: 'Goals Scored', japanese: '得点数', value: 23, icon: 'fas fa-futbol' },
    { label: 'Assists', japanese: 'アシスト', value: 15, icon: 'fas fa-hands-helping' },
    { label: 'Matches Won', japanese: '勝利試合', value: 18, icon: 'fas fa-medal' },
    { label: 'Tournament MVPs', japanese: 'トーナメントMVP', value: 3, icon: 'fas fa-star' },
    { label: 'Leadership Score', japanese: 'リーダーシップ', value: 100, icon: 'fas fa-crown' },
    { label: 'Win Rate', japanese: '勝率', value: 94, icon: 'fas fa-chart-line' }
  ];

  return (
    <main 
      ref={pageRef}
      className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden pt-24 pb-16"
    >
      {/* Enhanced Background with Golden Championship Theme */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-950/10 via-black to-orange-950/10"></div>
        
        {/* Dynamic mouse-following spotlight */}
        <div 
          className="absolute w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl transition-all duration-1000"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        ></div>
        
        {/* Championship energy particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="floating-particles-dark opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Championship Hero Section */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Floating Championship Trophy */}
          <div className="relative inline-block mb-8">
            <div className="w-32 h-32 mx-auto relative">
              <div className="w-full h-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-2xl animate-trophy-float">
                <i className="fas fa-trophy text-6xl text-yellow-100 drop-shadow-lg"></i>
              </div>
              
              {/* Rotating championship rings */}
              <div className="absolute inset-0 border-2 border-yellow-400/30 rounded-full animate-spin-slow"></div>
              <div className="absolute -inset-4 border border-orange-400/20 rounded-full animate-spin-reverse"></div>
              <div className="absolute -inset-8 border border-red-400/10 rounded-full animate-ping"></div>
            </div>
          </div>

          {/* Main Championship Title */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold font-playfair bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400 bg-clip-text text-transparent leading-tight">
              Football <span className="text-yellow-400">Domination</span>
            </h1>
            
            {/* Japanese Subtitle */}
            <p className="text-yellow-400 font-dancing text-2xl lg:text-3xl">
              フットボール支配 (Football Shihai)
            </p>
            
            {/* Championship Declaration */}
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-white text-xl lg:text-2xl font-nunito leading-relaxed">
                From the first whistle to the final victory - I didn't just play football, 
                I <span className="text-yellow-400 font-bold">conquered the field</span> and 
                <span className="text-orange-400 font-bold"> redefined championship</span>.
              </p>
              
              <blockquote className="text-yellow-300 font-dancing text-lg italic border-l-4 border-yellow-500 pl-6 my-6">
                "Champions aren't made in comfort zones - they're forged in victory."
              </blockquote>
            </div>
          </div>
        </div>

        {/* Championship Achievement Cards */}
        <div className={`mb-20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair text-white text-center mb-12">
            Championship <span className="text-yellow-400">Legacy</span>
            <span className="font-dancing text-lg text-gray-400 ml-3">チャンピオンの遺産</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.id}
                className={`group relative bg-gray-900/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-2xl hover:shadow-3xl transition-all duration-700 cursor-pointer transform hover:scale-105 ${
                  activeAchievement === index ? 'ring-2 ring-yellow-400/50 bg-yellow-500/5' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
                onClick={() => setActiveAchievement(index)}
                onMouseEnter={() => setActiveAchievement(index)}
              >
                {/* Achievement Icon */}
                <div className="text-center mb-6">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${achievement.color} shadow-2xl group-hover:scale-110 transition-transform duration-300 mb-4`}>
                    <i className={`${achievement.icon} text-3xl text-white drop-shadow-lg`}></i>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white font-playfair mb-2 group-hover:text-yellow-300 transition-colors duration-300">
                    {achievement.title}
                  </h3>
                  
                  <p className="text-yellow-400 font-dancing text-lg mb-2">
                    {achievement.japanese}
                  </p>
                  
                  <div className="inline-flex items-center space-x-2 px-4 py-2 bg-yellow-500/20 rounded-full border border-yellow-500/30">
                    <i className="fas fa-star text-yellow-400"></i>
                    <span className="text-yellow-300 font-nunito font-semibold text-sm">
                      {achievement.highlight}
                    </span>
                  </div>
                </div>

                {/* Achievement Description */}
                <p className="text-gray-300 font-nunito leading-relaxed mb-6 text-center">
                  {achievement.description}
                </p>

                {/* Achievement Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {Object.entries(achievement.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold text-yellow-400 font-playfair">{value}%</div>
                      <div className="text-xs text-gray-400 font-nunito capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Achievement Date */}
                <div className="text-center text-gray-500 font-nunito text-sm">
                  {achievement.date}
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Championship Statistics */}
        <div className={`mb-20 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair text-white text-center mb-12">
            Legendary <span className="text-yellow-400">Statistics</span>
            <span className="font-dancing text-lg text-gray-400 ml-3">伝説の統計</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {playerStats.map((stat, index) => (
              <div
                key={stat.label}
                className="group bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <i className={`${stat.icon} text-2xl text-yellow-400`}></i>
                </div>
                
                <div className="text-3xl font-bold text-white font-playfair mb-2 group-hover:text-yellow-300 transition-colors duration-300">
                  {stat.value}{stat.label.includes('Rate') || stat.label.includes('Score') ? '%' : ''}
                </div>
                
                <div className="text-gray-300 font-nunito text-sm font-medium mb-1">
                  {stat.label}
                </div>
                
                <div className="text-gray-500 font-dancing text-xs">
                  {stat.japanese}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Gallery Section */}
        <div className={`mb-20 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair text-white text-center mb-12">
            Victory <span className="text-yellow-400">Gallery</span>
            <span className="font-dancing text-lg text-gray-400 ml-3">勝利のギャラリー</span>
          </h2>

          {/* Masonry-style Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {teamGallery.map((photo, index) => (
              <div
                key={photo.id}
                className="break-inside-avoid group cursor-pointer"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
                  
                  {/* Photo Placeholder */}
                  <div className="aspect-[4/5] bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center relative">
                    
                    {/* Category-based background */}
                    <div className={`absolute inset-0 ${
                      photo.category === 'victory' ? 'bg-gradient-to-br from-yellow-500/30 to-orange-500/30' :
                      photo.category === 'training' ? 'bg-gradient-to-br from-blue-500/30 to-cyan-500/30' :
                      photo.category === 'highlights' ? 'bg-gradient-to-br from-red-500/30 to-pink-500/30' :
                      'bg-gradient-to-br from-purple-500/30 to-indigo-500/30'
                    }`}></div>
                    
                    {/* Photo Icon */}
                    <div className="relative z-10">
                      <i className={`${
                        photo.category === 'victory' ? 'fas fa-trophy' :
                        photo.category === 'training' ? 'fas fa-dumbbell' :
                        photo.category === 'highlights' ? 'fas fa-fire' :
                        'fas fa-users'
                      } text-6xl text-white/50`}></i>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                      <div className="p-6 text-white w-full">
                        <h3 className="text-xl font-bold font-playfair mb-2">{photo.name}</h3>
                        <p className="text-gray-200 font-nunito text-sm">{photo.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Championship Philosophy */}
        <div className={`mb-20 transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <div className="text-center bg-gradient-to-r from-yellow-500/5 via-orange-500/10 to-red-500/5 rounded-3xl p-12 border border-yellow-500/20">
            
            <h2 className="text-3xl lg:text-4xl font-bold font-playfair text-white mb-8">
              The Champion's <span className="text-yellow-400">Mindset</span>
            </h2>

            <div className="max-w-4xl mx-auto space-y-8">
              <blockquote className="text-2xl lg:text-3xl text-white font-playfair italic leading-relaxed">
                "Football taught me that <span className="text-yellow-400 font-bold">leadership isn't about being the loudest</span> - 
                it's about <span className="text-orange-400 font-bold">inspiring others to be legendary</span>."
              </blockquote>
              
              <cite className="text-yellow-300 font-dancing text-xl">
                - ARCHIT, CBSE Football Champion & Team Captain
              </cite>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-fist-raised text-3xl text-yellow-400"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white font-playfair mb-2">Determination</h3>
                  <p className="text-gray-300 font-nunito">Every setback is a setup for a greater comeback.</p>
                  <p className="text-yellow-400 font-dancing text-sm mt-1">決意 (Ketsui)</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-users text-3xl text-orange-400"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white font-playfair mb-2">Teamwork</h3>
                  <p className="text-gray-300 font-nunito">Individual talent wins games, but teamwork wins championships.</p>
                  <p className="text-orange-400 font-dancing text-sm mt-1">チームワーク (Teamwork)</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-bolt text-3xl text-red-400"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white font-playfair mb-2">Excellence</h3>
                  <p className="text-gray-300 font-nunito">Perfection is not attainable, but excellence is a daily choice.</p>
                  <p className="text-red-400 font-dancing text-sm mt-1">優秀さ (Yūshū-sa)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold font-playfair text-white">
              Ready to <span className="text-yellow-400">Join the Victory</span>?
            </h3>
            
            <p className="text-gray-300 font-nunito max-w-2xl mx-auto text-lg">
              Looking for a <span className="text-yellow-400 font-semibold">championship-level teammate</span> or want to 
              <span className="text-orange-400 font-semibold"> collaborate on epic projects</span>? Let's create legendary moments together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <MagneticButton className="group px-12 py-6 bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 text-black font-bold font-nunito text-lg rounded-full shadow-2xl hover:shadow-yellow-500/30 transition-all duration-500 transform hover:scale-105 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Link href="/contact" className="relative z-10 flex items-center space-x-3">
                  <i className="fas fa-futbol"></i>
                  <span>チームに参加 (Join the Team)</span>
                  <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
                </Link>
              </MagneticButton>

              <MagneticButton className="px-12 py-6 border-2 border-yellow-500 text-yellow-400 font-bold font-nunito text-lg rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-500 relative overflow-hidden">
                <Link href="/edits" className="flex items-center space-x-3">
                  <i className="fas fa-video"></i>
                  <span>Watch My Edits</span>
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
