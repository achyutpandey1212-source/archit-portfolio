'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { MagneticButton } from './ui/MagneticButton';

export function AchievementBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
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
      id: 'champion',
      icon: 'fas fa-crown',
      title: 'Champion',
      subtitle: 'CBSE Tournament',
      japanese: 'チャンピオン',
      description: 'Dominated the field',
      gradient: 'from-yellow-500 to-orange-500',
      glow: 'shadow-yellow-500/30'
    },
    {
      id: 'captain',
      icon: 'fas fa-shield-alt',
      title: 'Captain',
      subtitle: 'Team Leader',
      japanese: 'キャプテン',
      description: 'Led by example',
      gradient: 'from-blue-500 to-cyan-500',
      glow: 'shadow-blue-500/30'
    },
    {
      id: 'striker',
      icon: 'fas fa-bullseye',
      title: 'Striker',
      subtitle: 'Goal Scorer',
      japanese: 'ストライカー',
      description: 'Precision perfected',
      gradient: 'from-red-500 to-pink-500',
      glow: 'shadow-red-500/30'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-br from-orange-600 via-red-600 to-yellow-600 overflow-hidden"
    >
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        {/* Dynamic mouse-following spotlight */}
        <div 
          className="absolute w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl transition-all duration-1000"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        ></div>
        
        {/* Layered gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/30 via-red-900/40 to-yellow-900/30"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-400/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-orange-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-red-400/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>

        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header Section */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Trophy Icon with Animation */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full mb-8 shadow-2xl border border-white/20 group">
            <div className="relative">
              <i className="fas fa-trophy text-5xl text-yellow-400 group-hover:scale-110 transition-transform duration-300"></i>
              <div className="absolute inset-0 bg-yellow-400/20 rounded-full blur-xl animate-pulse"></div>
            </div>
          </div>

          {/* Main Title with Japanese Elements */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-7xl font-bold font-playfair text-white drop-shadow-2xl leading-tight">
                <span className="block">CBSE Football</span>
                <span className="block bg-gradient-to-r from-yellow-300 via-white to-yellow-300 bg-clip-text text-transparent">
                  CHAMPION
                </span>
              </h1>
              
              {/* Japanese Title */}
              <p className="text-yellow-300 font-dancing text-2xl lg:text-3xl drop-shadow-lg">
                フットボールチャンピオン
              </p>
            </div>

            {/* Egoistic Description */}
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-white text-xl lg:text-2xl font-nunito leading-relaxed drop-shadow-lg">
                I didn't just lead my team to victory - I <span className="text-yellow-300 font-bold">dominated the entire tournament</span> while 
                simultaneously crafting <span className="text-orange-300 font-bold">legendary video content</span>.
              </p>
              
              <blockquote className="text-white/90 font-dancing text-lg italic border-l-4 border-yellow-400 pl-6 my-6">
                "Champions aren't made in comfort zones. They're forged in fire."
              </blockquote>
              
              <p className="text-white/80 font-nunito text-lg">
                While others choose between sports and creativity, I <span className="text-yellow-300 font-semibold">conquered both worlds</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Achievement Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className="group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:bg-white/15"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Achievement Icon */}
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${achievement.gradient} shadow-2xl ${achievement.glow} group-hover:scale-110 transition-transform duration-300 mb-4`}>
                  <i className={`${achievement.icon} text-3xl text-white drop-shadow-lg`}></i>
                </div>
                
                <h3 className="text-2xl font-bold text-white font-playfair mb-2 group-hover:text-yellow-200 transition-colors duration-300">
                  {achievement.title}
                </h3>
                
                <p className="text-yellow-300 font-dancing text-lg mb-1">
                  {achievement.japanese}
                </p>
                
                <p className="text-white/80 font-nunito text-lg font-semibold">
                  {achievement.subtitle}
                </p>
              </div>

              {/* Achievement Description */}
              <div className="text-center">
                <p className="text-white/70 font-nunito text-sm italic group-hover:text-white/90 transition-colors duration-300">
                  {achievement.description}
                </p>
              </div>

              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>
              
              {/* Achievement Badge */}
              <div className="absolute -top-3 -right-3">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                  <i className="fas fa-star text-orange-800 text-sm"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced CTA Section */}
        <div className={`text-center transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Motivational Quote */}
          <div className="max-w-3xl mx-auto mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold font-playfair text-white mb-6 drop-shadow-lg">
              The Journey to <span className="text-yellow-300">Greatness</span>
            </h3>
            
            <p className="text-white/90 font-nunito text-lg lg:text-xl leading-relaxed">
              Every goal scored, every match won, every trophy lifted - witness the complete story of how 
              <span className="text-yellow-300 font-bold"> dedication meets destiny</span> on the football field.
            </p>
            
            <p className="text-yellow-300 font-dancing text-lg mt-4 italic">
              勝利への道 (Shōri e no michi) - The Path to Victory
            </p>
          </div>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <MagneticButton className="group px-12 py-6 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 text-black font-bold font-nunito text-lg rounded-full shadow-2xl hover:shadow-yellow-500/30 transition-all duration-500 transform hover:scale-105 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Link href="/football" className="relative z-10 flex items-center space-x-3">
                <i className="fas fa-futbol"></i>
                <span>フットボールの旅 (Football Journey)</span>
                <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
              </Link>
            </MagneticButton>

            <MagneticButton className="px-12 py-6 border-2 border-white text-white font-bold font-nunito text-lg rounded-full hover:bg-white hover:text-orange-600 transition-all duration-500 backdrop-blur-sm relative overflow-hidden">
              <Link href="/about" className="flex items-center space-x-3">
                <i className="fas fa-user-crown"></i>
                <span>Meet the Champion</span>
              </Link>
            </MagneticButton>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16 pt-12 border-t border-white/20">
            <div className="text-center group cursor-pointer">
              <div className="text-3xl font-bold text-yellow-300 font-playfair group-hover:scale-110 transition-transform duration-300">1st</div>
              <div className="text-sm text-white/70 font-nunito">Tournament Position</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl font-bold text-orange-300 font-playfair group-hover:scale-110 transition-transform duration-300">15+</div>
              <div className="text-sm text-white/70 font-nunito">Goals Scored</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl font-bold text-red-300 font-playfair group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className="text-sm text-white/70 font-nunito">Win Rate</div>
            </div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl font-bold text-yellow-300 font-playfair group-hover:scale-110 transition-transform duration-300">∞</div>
              <div className="text-sm text-white/70 font-nunito">Legacy Impact</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 opacity-30">
        <i className="fas fa-futbol text-6xl text-white/20 animate-spin-slow"></i>
      </div>
      
      <div className="absolute bottom-10 left-10 opacity-30">
        <i className="fas fa-trophy text-5xl text-yellow-400/20 animate-pulse"></i>
      </div>
    </section>
  );
}
