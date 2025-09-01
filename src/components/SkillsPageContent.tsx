'use client';

import { useState, useEffect } from 'react';
import skillsData from '@/data/skills.json';
import { MagneticButton } from './ui/MagneticButton';

export function SkillsPageContent() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);
  
  const categories = [
    { id: 'all', name: 'Complete Arsenal', color: 'from-red-500 to-orange-500', icon: 'fas fa-crown' },
    { id: 'video', name: 'Video Mastery', color: 'from-red-500 to-orange-500', icon: 'fas fa-video' },
    { id: 'design', name: 'Design Excellence', color: 'from-purple-500 to-pink-500', icon: 'fas fa-palette' },
    { id: 'audio', name: 'Audio Wizardry', color: 'from-blue-500 to-cyan-500', icon: 'fas fa-music' },
    { id: 'sports', name: 'Athletic Dominance', color: 'from-yellow-500 to-orange-500', icon: 'fas fa-trophy' }
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeCategory);

  const getEgoTitle = (category: string) => {
    const titles = {
      'all': 'The Complete Package',
      'video': 'Visual Storytelling God',
      'design': 'Creative Overlord',
      'audio': 'Sound Design Emperor',
      'sports': 'Athletic Legend'
    };
    return titles[category as keyof typeof titles] || 'Master of All';
  };

  return (
    <div className="pt-24 pb-16 bg-gradient-to-b from-black via-gray-900 to-black min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Dark Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-red-950/10 via-black to-orange-950/10"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="floating-particles-dark"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className={`space-y-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Main Title */}
            <h1 className="leading-tight">
              <div className="text-gray-400 text-2xl lg:text-3xl font-nunito font-light mb-4">
                Behold the legendary
              </div>
              <div className="font-amatic text-6xl lg:text-8xl font-bold bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent drop-shadow-2xl mb-6">
                SKILL ARSENAL
              </div>
              <div className="font-playfair text-xl lg:text-2xl text-red-400 font-bold tracking-wide">
                {getEgoTitle(activeCategory)}
              </div>
            </h1>

            {/* Egoistic Description */}
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-gray-200 text-lg lg:text-xl font-nunito leading-relaxed">
                From <span className="text-red-400 font-bold">epic anime video edits</span> that break the internet 
                to <span className="text-orange-400 font-bold">championship football plays</span> that define legends - 
                witness the complete spectrum of my dominance.
              </p>
              <p className="text-gray-400 font-dancing text-lg italic">
                "When you're this good, modesty becomes a disadvantage"
              </p>
            </div>

            {/* Enhanced Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-12">
              <div className="text-center group cursor-pointer">
                <div className="text-3xl font-bold text-red-500 font-playfair group-hover:scale-110 transition-transform duration-300">500+</div>
                <div className="text-sm text-gray-400 font-nunito">Masterpieces</div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-3xl font-bold text-orange-500 font-playfair group-hover:scale-110 transition-transform duration-300">10+</div>
                <div className="text-sm text-gray-400 font-nunito">Trophies</div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-3xl font-bold text-yellow-500 font-playfair group-hover:scale-110 transition-transform duration-300">50K+</div>
                <div className="text-sm text-gray-400 font-nunito">Total Views</div>
              </div>
              <div className="text-center group cursor-pointer">
                <div className="text-3xl font-bold text-purple-500 font-playfair group-hover:scale-110 transition-transform duration-300">∞</div>
                <div className="text-sm text-gray-400 font-nunito">Potential</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Category Filter */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-2xl font-bold text-center text-white mb-8 font-playfair">
              Choose Your <span className="text-red-400">Battlefield</span>
            </h2>
            
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <MagneticButton
                  key={category.id}
                  className={`group px-6 py-4 rounded-full font-semibold font-nunito transition-all duration-500 transform hover:scale-105 relative overflow-hidden ${
                    activeCategory === category.id
                      ? `bg-gradient-to-r ${category.color} text-white shadow-2xl border border-white/20`
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700/50'
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <div className="flex items-center space-x-2 relative z-10">
                    <i className={`${category.icon} text-sm`}></i>
                    <span>{category.name}</span>
                  </div>
                  {activeCategory === category.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-orange-600/20 animate-pulse rounded-full"></div>
                  )}
                </MagneticButton>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Skills Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSkills.map((skill, index) => (
              <SkillDetailCard 
                key={skill.id} 
                skill={skill} 
                index={index}
                isLoaded={isLoaded}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Dominance Declaration Section */}
      <section className="py-20 bg-gradient-to-r from-red-500/5 via-black to-orange-500/5 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair text-white mb-6">
              The <span className="text-red-400">Verdict</span> is Clear
            </h2>
            
            <div className="max-w-3xl mx-auto space-y-6">
              <p className="text-xl text-gray-200 font-nunito leading-relaxed">
                These aren't just numbers on a screen. They represent countless hours of 
                <span className="text-orange-400 font-bold"> relentless pursuit of excellence</span>, 
                the kind of dedication that separates legends from the ordinary.
              </p>
              
              <blockquote className="text-2xl text-red-300 font-dancing italic border-l-4 border-red-500 pl-6 my-8">
                "I don't compete with others. I compete with perfection."
              </blockquote>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
              <MagneticButton className="group px-10 py-5 bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white font-bold font-nunito text-lg rounded-full shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-500 transform hover:scale-105 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Challenge My Abilities</span>
                  <i className="fas fa-sword group-hover:rotate-12 transition-transform duration-300"></i>
                </span>
              </MagneticButton>

              <MagneticButton className="px-10 py-5 border-2 border-red-500 text-red-400 font-bold font-nunito text-lg rounded-full hover:bg-red-500 hover:text-black transition-all duration-500 relative overflow-hidden">
                <span className="flex items-center space-x-2">
                  <span>Witness the Portfolio</span>
                  <i className="fas fa-eye"></i>
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SkillDetailCard({ skill, index, isLoaded }: { skill: any; index: number; isLoaded: boolean }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 100);

    return () => clearTimeout(timer);
  }, [index]);

  const getCategoryColor = (category: string) => {
    const colors = {
      'video': 'from-red-500 to-orange-500',
      'design': 'from-purple-500 to-pink-500',
      'audio': 'from-blue-500 to-cyan-500',
      'sports': 'from-yellow-500 to-orange-500',
      'default': 'from-gray-500 to-gray-600'
    };
    return colors[category as keyof typeof colors] || colors.default;
  };

  return (
    <div className={`group bg-gradient-to-br from-gray-900/90 via-black/90 to-gray-900/90 backdrop-blur-sm rounded-3xl p-8 border border-red-500/20 hover:border-red-500/50 transition-all duration-700 hover:scale-105 relative overflow-hidden ${
      isLoaded && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
    }`} style={{
      transitionDelay: `${index * 100}ms`,
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.5)'
    }}>
      {/* Enhanced Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/30 to-orange-500/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <i className={`${skill.icon} text-2xl text-red-400 relative z-10 group-hover:text-orange-400 transition-colors duration-500`}></i>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-white font-playfair group-hover:text-red-300 transition-colors duration-300">{skill.level}%</div>
          <div className="text-xs text-gray-400 uppercase tracking-wide font-nunito">{skill.category}</div>
        </div>
      </div>
      
      {/* Content */}
      <h3 className="text-2xl font-bold text-white mb-3 font-playfair group-hover:text-red-300 transition-colors duration-300">{skill.name}</h3>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed font-nunito group-hover:text-gray-300 transition-colors duration-300">{skill.description}</p>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-800 rounded-full h-3 mb-6 overflow-hidden shadow-inner border border-gray-700">
        <div 
          className={`h-3 bg-gradient-to-r ${getCategoryColor(skill.category)} rounded-full transition-all duration-2000 shadow-lg relative`}
          style={{ width: `${skill.level}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-shine"></div>
        </div>
      </div>
      
      {/* Tools */}
      <div className="flex flex-wrap gap-2">
        {skill.tools.map((tool: string, toolIndex: number) => (
          <span 
            key={toolIndex}
            className="px-3 py-1 bg-gradient-to-r from-gray-800 to-gray-700 text-gray-300 text-xs rounded-full border border-gray-600/50 hover:border-red-500/50 transition-all duration-300 font-nunito"
          >
            {tool}
          </span>
        ))}
      </div>

      {/* Mastery Indicator */}
      <div className="absolute top-6 right-6">
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <i 
              key={i}
              className={`fas fa-star text-xs ${i < Math.floor(skill.level / 20) ? 'text-yellow-500' : 'text-gray-600'} drop-shadow-sm`}
            ></i>
          ))}
        </div>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/3 to-transparent -skew-x-12 transition-transform duration-1000 -translate-x-full group-hover:translate-x-full pointer-events-none"></div>
    </div>
  );
}
