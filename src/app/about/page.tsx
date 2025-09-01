'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { MagneticButton } from '@/components/ui/MagneticButton';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTimeline, setActiveTimeline] = useState(0);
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

  const timelineEvents = [
    {
      year: '2018',
      title: 'The Awakening',
      japanese: '目覚め',
      description: 'Discovered the world of anime editing. First encounter with CapCut changed everything.',
      achievement: 'First Edit Created',
      icon: 'fas fa-eye',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      year: '2020',
      title: 'Field Domination Begins',
      japanese: 'フィールド支配開始',
      description: 'Joined football club as a striker. Leadership qualities emerged naturally on the field.',
      achievement: 'Team Captain Appointed',
      icon: 'fas fa-futbol',
      color: 'from-green-500 to-emerald-500'
    },
    {
      year: '2022',
      title: 'Championship Glory',
      japanese: '栄光のチャンピオン',
      description: 'Led team to CBSE Football Tournament victory. Simultaneously grew YouTube presence.',
      achievement: 'CBSE Champion + 171 Subscribers',
      icon: 'fas fa-trophy',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      year: '2023',
      title: 'Viral Legend Status',
      japanese: 'バイラル伝説',
      description: 'JJK and Demon Slayer edits exploded. Reached new heights in creative mastery.',
      achievement: '50K+ Total Views',
      icon: 'fas fa-fire',
      color: 'from-red-500 to-pink-500'
    },
    {
      year: '2025',
      title: 'Digital Empire',
      japanese: 'デジタル帝国',
      description: 'Launched professional portfolio. Established legendary status in both worlds.',
      achievement: 'Complete Domination',
      icon: 'fas fa-crown',
      color: 'from-purple-500 to-red-500'
    }
  ];

  const characterStats = [
    { label: 'Video Mastery', japanese: '映像技術', value: 95, color: 'from-red-500 to-orange-500' },
    { label: 'Football Skills', japanese: 'フットボール技術', value: 90, color: 'from-blue-500 to-cyan-500' },
    { label: 'Creative Vision', japanese: '創造的ビジョン', value: 98, color: 'from-purple-500 to-pink-500' },
    { label: 'Leadership', japanese: 'リーダーシップ', value: 92, color: 'from-yellow-500 to-orange-500' },
    { label: 'Determination', japanese: '決意', value: 100, color: 'from-green-500 to-teal-500' }
  ];

  const achievements = [
    { icon: 'fas fa-video', count: '500+', label: 'Videos Created', japanese: '作成した動画' },
    { icon: 'fas fa-eye', count: '50K+', label: 'Total Views', japanese: '総再生回数' },
    { icon: 'fas fa-trophy', count: '10+', label: 'Trophies Won', japanese: '獲得トロフィー' },
    { icon: 'fas fa-users', count: '171', label: 'Subscribers', japanese: '登録者数' },
    { icon: 'fas fa-star', count: '5', label: 'Years Experience', japanese: '経験年数' },
    { icon: 'fas fa-heart', count: '∞', label: 'Passion Level', japanese: '情熱レベル' }
  ];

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
        
        {/* Enhanced Hero Section */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Character Avatar */}
          <div className="relative inline-block mb-8">
            <div className="w-48 h-48 mx-auto relative">
              {/* Avatar Placeholder - Replace with actual character art */}
              <div className="w-full h-full bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-full border-4 border-red-500/50 flex items-center justify-center relative overflow-hidden">
                {/* Character Body */}
                <div className="w-32 h-40 bg-gradient-to-br from-gray-800 via-black to-red-900 rounded-lg">
                  {/* Head */}
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-amber-200 to-yellow-600 rounded-full border-2 border-red-500">
                    {/* Eyes with red glow */}
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse"></div>
                    {/* Hair */}
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-24 h-12 bg-gradient-to-br from-black via-red-900 to-black rounded-t-full"></div>
                  </div>
                </div>
                
                {/* Power Aura */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/30 via-orange-500/20 to-red-500/30 rounded-full blur-xl animate-pulse"></div>
              </div>
              
              {/* Floating Power Indicators */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center animate-bounce">
                <i className="fas fa-crown text-white text-sm"></i>
              </div>
              
              <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center animate-bounce" style={{animationDelay: '0.5s'}}>
                <i className="fas fa-fire text-white text-sm"></i>
              </div>
            </div>
          </div>

          {/* Main Title */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold font-playfair bg-gradient-to-r from-white via-red-200 to-white bg-clip-text text-transparent leading-tight">
              Origin of a <span className="text-red-400">Legend</span>
            </h1>
            
            {/* Japanese Subtitle */}
            <p className="text-red-400 font-dancing text-2xl lg:text-3xl">
              伝説の起源 (Densetsu no Kigen)
            </p>
            
            {/* Character Quote */}
            <blockquote className="max-w-4xl mx-auto text-gray-200 text-xl lg:text-2xl font-nunito leading-relaxed">
              "I am <span className="text-orange-400 font-bold">ARCHIT</span> - 
              where <span className="text-red-400 font-bold">creativity meets championship</span>, 
              where <span className="text-yellow-400 font-bold">anime dreams become reality</span>."
            </blockquote>
            
            <p className="text-red-300 font-dancing text-lg italic mt-4">
              "Excellence is not a skill - it's my identity"
            </p>
          </div>
        </div>

        {/* Character Stats Section */}
        <div className={`mb-20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair text-white text-center mb-12">
            Power <span className="text-red-400">Level</span> Analysis
            <span className="font-dancing text-lg text-gray-400 ml-3">パワーレベル解析</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Stats Bars */}
            <div className="space-y-6">
              {characterStats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="group"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <span className="text-white font-nunito font-bold">{stat.label}</span>
                      <span className="text-gray-400 font-dancing text-sm ml-2">({stat.japanese})</span>
                    </div>
                    <span className="text-2xl font-bold font-playfair text-red-400">{stat.value}%</span>
                  </div>
                  
                  <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden shadow-inner border border-gray-700">
                    <div
                      className={`h-4 bg-gradient-to-r ${stat.color} rounded-full transition-all duration-2000 ease-out relative shadow-lg`}
                      style={{ width: isVisible ? `${stat.value}%` : '0%' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shine"></div>
                    </div>
                  </div>
                  
                  {stat.value >= 95 && (
                    <div className="text-xs text-red-400 font-dancing mt-1 italic">
                      God-tier mastery achieved
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Achievement Grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={achievement.label}
                  className="group bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 text-center"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <i className={`${achievement.icon} text-2xl text-red-400`}></i>
                  </div>
                  
                  <div className="text-3xl font-bold text-white font-playfair mb-2 group-hover:text-red-300 transition-colors duration-300">
                    {achievement.count}
                  </div>
                  
                  <div className="text-gray-300 font-nunito text-sm font-medium">
                    {achievement.label}
                  </div>
                  
                  <div className="text-gray-500 font-dancing text-xs mt-1">
                    {achievement.japanese}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Timeline Section */}
        <div className={`mb-20 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair text-white text-center mb-12">
            The <span className="text-red-400">Legendary</span> Journey
            <span className="font-dancing text-lg text-gray-400 ml-3">伝説の旅</span>
          </h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-500 via-orange-500 to-yellow-500 rounded-full shadow-lg"></div>

            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={event.year}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} group`}
                  onClick={() => setActiveTimeline(index)}
                >
                  {/* Content Card */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className={`group cursor-pointer bg-gray-900/50 backdrop-blur-xl rounded-3xl p-8 border transition-all duration-500 hover:scale-105 shadow-xl hover:shadow-2xl ${
                      activeTimeline === index 
                        ? 'border-red-500/50 bg-red-500/5' 
                        : 'border-gray-700/50 hover:border-red-500/30'
                    }`}>
                      
                      <div className={`flex items-center space-x-3 mb-4 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${event.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <i className={`${event.icon} text-white text-lg`}></i>
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold font-playfair text-white group-hover:text-red-300 transition-colors duration-300">
                            {event.title}
                          </h3>
                          <p className="text-red-400 font-dancing text-lg">
                            {event.japanese}
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 font-nunito leading-relaxed mb-4">
                        {event.description}
                      </p>
                      
                      <div className="inline-flex items-center space-x-2 px-4 py-2 bg-red-500/20 rounded-full border border-red-500/30">
                        <i className="fas fa-medal text-yellow-400"></i>
                        <span className="text-red-300 font-nunito font-semibold text-sm">
                          {event.achievement}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="w-2/12 flex justify-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${
                      activeTimeline === index
                        ? 'bg-gradient-to-br from-red-500 to-orange-500 scale-110'
                        : 'bg-gray-800 hover:bg-gray-700'
                    } cursor-pointer`}>
                      <span className="text-white font-bold font-playfair text-lg">
                        {event.year.slice(-2)}
                      </span>
                    </div>
                  </div>

                  {/* Empty Space for Alignment */}
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className={`text-center mb-20 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h2 className="text-3xl lg:text-4xl font-bold font-playfair text-white mb-8">
            The <span className="text-red-400">Champion's</span> Code
            <span className="font-dancing text-lg text-gray-400 ml-3">チャンピオンの掟</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-fire text-3xl text-red-400"></i>
                </div>
                <h3 className="text-xl font-bold text-white font-playfair mb-4">Relentless Passion</h3>
                <p className="text-gray-300 font-nunito leading-relaxed">
                  Every edit, every match - I pour my soul into everything I create. Mediocrity is not an option.
                </p>
                <p className="text-red-400 font-dancing text-sm mt-2">無慈悲な情熱</p>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-crown text-3xl text-yellow-400"></i>
                </div>
                <h3 className="text-xl font-bold text-white font-playfair mb-4">Championship Mindset</h3>
                <p className="text-gray-300 font-nunito leading-relaxed">
                  Second place is first loser. I play to win, create to dominate, and lead by example.
                </p>
                <p className="text-yellow-400 font-dancing text-sm mt-2">勝利者の心</p>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-infinity text-3xl text-purple-400"></i>
                </div>
                <h3 className="text-xl font-bold text-white font-playfair mb-4">Limitless Growth</h3>
                <p className="text-gray-300 font-nunito leading-relaxed">
                  Today's impossible is tomorrow's warm-up. I constantly push boundaries and redefine limits.
                </p>
                <p className="text-purple-400 font-dancing text-sm mt-2">無限の成長</p>
              </div>
            </div>

            {/* Final Quote */}
            <div className="mt-16 p-8 bg-gradient-to-r from-red-500/10 via-black to-orange-500/10 rounded-3xl border border-red-500/30">
              <blockquote className="text-2xl lg:text-3xl text-white font-playfair italic mb-4 leading-relaxed">
                "I don't chase dreams. I <span className="text-red-400 font-bold">conquer realities</span>."
              </blockquote>
              <cite className="text-red-300 font-dancing text-lg">
                - ARCHIT, 伝説の編集者 & フットボールチャンピオン
              </cite>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold font-playfair text-white">
              Ready to Witness <span className="text-red-400">Greatness</span>?
            </h3>
            
            <p className="text-gray-300 font-nunito max-w-2xl mx-auto text-lg">
              Explore my legendary collection of anime edits or challenge me to create something <span className="text-orange-400 font-semibold">epic</span> together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <MagneticButton className="group px-12 py-6 bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white font-bold font-nunito text-lg rounded-full shadow-2xl hover:shadow-red-500/30 transition-all duration-500 transform hover:scale-105 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Link href="/edits" className="relative z-10 flex items-center space-x-3">
                  <i className="fas fa-crown"></i>
                  <span>作品を見る (View My Work)</span>
                  <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
                </Link>
              </MagneticButton>

              <MagneticButton className="px-12 py-6 border-2 border-red-500 text-red-400 font-bold font-nunito text-lg rounded-full hover:bg-red-500 hover:text-black transition-all duration-500 relative overflow-hidden">
                <Link href="/contact" className="flex items-center space-x-3">
                  <i className="fas fa-handshake"></i>
                  <span>挑戦を受ける (Accept Challenge)</span>
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
