'use client';

import { useRef, useEffect, useState } from 'react';
import skillsData from '@/data/skills.json';
import { MagneticButton } from './ui/MagneticButton';

interface Skill {
  id: string;
  name: string;
  description: string;
  level: number;
  icon: string;
  tools: string[];
  anime?: string;
  category: string;
}

export function SkillsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Enhanced intersection observer for smooth animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2, rootMargin: '50px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Enhanced auto-scroll with performance optimization
  useEffect(() => {
    const skillsScroll = scrollRef.current;
    if (!skillsScroll || !isVisible) return;

    let autoScrollDirection = 1;
    let autoScrollInterval: NodeJS.Timeout;
    let isUserInteracting = false;

    const startAutoScroll = () => {
      if (isUserInteracting) return;
      
      autoScrollInterval = setInterval(() => {
        const maxScroll = skillsScroll.scrollWidth - skillsScroll.clientWidth;
        
        if (skillsScroll.scrollLeft >= maxScroll - 10) {
          autoScrollDirection = -1;
        } else if (skillsScroll.scrollLeft <= 10) {
          autoScrollDirection = 1;
        }
        
        skillsScroll.scrollBy({
          left: autoScrollDirection * 0.8,
          behavior: 'smooth'
        });
      }, 50);
    };

    const stopAutoScroll = () => {
      clearInterval(autoScrollInterval);
    };

    const handleMouseEnter = () => {
      isUserInteracting = true;
      stopAutoScroll();
    };

    const handleMouseLeave = () => {
      isUserInteracting = false;
      setTimeout(startAutoScroll, 3000);
    };

    const handleTouchStart = () => {
      isUserInteracting = true;
      stopAutoScroll();
    };

    const handleTouchEnd = () => {
      isUserInteracting = false;
      setTimeout(startAutoScroll, 5000);
    };

    // Start auto-scroll after component is visible
    const timer = setTimeout(startAutoScroll, 2000);

    skillsScroll.addEventListener('mouseenter', handleMouseEnter);
    skillsScroll.addEventListener('mouseleave', handleMouseLeave);
    skillsScroll.addEventListener('touchstart', handleTouchStart);
    skillsScroll.addEventListener('touchend', handleTouchEnd);

    return () => {
      clearTimeout(timer);
      stopAutoScroll();
      skillsScroll?.removeEventListener('mouseenter', handleMouseEnter);
      skillsScroll?.removeEventListener('mouseleave', handleMouseLeave);
      skillsScroll?.removeEventListener('touchstart', handleTouchStart);
      skillsScroll?.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isVisible]);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -400, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 400, behavior: 'smooth' });
  };

  return (
    <section 
      ref={sectionRef}
      id="skills" 
      className="py-20 lg:py-28 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden"
    >
      {/* Dark Egoistic Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/10 via-black to-orange-950/10"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="floating-particles-dark"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center justify-center space-x-6 mb-8">
            <span className="text-red-500 text-3xl font-bold font-amatic">02</span>
            <div className="w-16 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded-full shadow-lg shadow-red-500/50"></div>
            <h2 className="text-5xl md:text-7xl font-bold font-playfair bg-gradient-to-r from-white via-red-200 to-white bg-clip-text text-transparent">
              My Arsenal
            </h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-gray-200 text-xl lg:text-2xl font-nunito leading-relaxed max-w-4xl mx-auto">
              These aren't just skills - they're <span className="text-red-400 font-bold">weapons of mass creation</span>
            </p>
            <p className="text-gray-400 font-dancing text-lg italic">
              "When talent meets obsession, legends are born"
            </p>
          </div>

          {/* Egoistic Stats */}
          <div className="flex justify-center items-center space-x-8 mt-8">
            <div className="text-center group cursor-pointer">
              <div className="text-3xl font-bold text-red-500 font-playfair group-hover:scale-110 transition-transform duration-300">95%</div>
              <div className="text-sm text-gray-400 font-nunito">Perfection Rate</div>
            </div>
            <div className="w-px h-12 bg-red-500/30"></div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl font-bold text-orange-500 font-playfair group-hover:scale-110 transition-transform duration-300">5+</div>
              <div className="text-sm text-gray-400 font-nunito">Years Dominating</div>
            </div>
            <div className="w-px h-12 bg-red-500/30"></div>
            <div className="text-center group cursor-pointer">
              <div className="text-3xl font-bold text-yellow-500 font-playfair group-hover:scale-110 transition-transform duration-300">∞</div>
              <div className="text-sm text-gray-400 font-nunito">Potential Unlocked</div>
            </div>
          </div>
        </div>

        {/* Enhanced Skills Carousel Container */}
        <div className="relative">
          {/* Main Carousel */}
          <div
            ref={scrollRef}
            className="flex space-x-8 overflow-x-auto scrollbar-hide py-8 px-4 cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {skillsData.map((skill: Skill, index) => (
              <SkillCard 
                key={skill.id} 
                skill={skill} 
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>

          {/* Enhanced Scroll Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-6 z-20">
            <MagneticButton
              className="group w-14 h-14 bg-gradient-to-r from-red-600 to-orange-600 backdrop-blur-sm rounded-full shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 text-white transition-all duration-500 flex items-center justify-center border border-red-500/30"
              onClick={scrollLeft}
            >
              <i className="fas fa-chevron-left group-hover:-translate-x-1 transition-transform duration-300"></i>
            </MagneticButton>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-6 z-20">
            <MagneticButton
              className="group w-14 h-14 bg-gradient-to-r from-red-600 to-orange-600 backdrop-blur-sm rounded-full shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 text-white transition-all duration-500 flex items-center justify-center border border-red-500/30"
              onClick={scrollRight}
            >
              <i className="fas fa-chevron-right group-hover:translate-x-1 transition-transform duration-300"></i>
            </MagneticButton>
          </div>

          {/* Enhanced Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none z-10"></div>
        </div>

        {/* Enhanced CTA Section */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-2xl mx-auto mb-8">
            <p className="text-gray-300 font-nunito text-lg mb-6">
              Want to see the full extent of my dominance? Explore my complete skill portfolio.
            </p>
            <p className="text-red-400 font-dancing text-base italic">
              "Excellence is not a destination, it's my journey"
            </p>
          </div>

          <MagneticButton className="group px-10 py-5 bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white font-bold font-nunito text-lg rounded-full shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-500 transform hover:scale-105 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 flex items-center space-x-2">
              <span>Explore My Mastery</span>
              <i className="fas fa-crown group-hover:rotate-12 transition-transform duration-300"></i>
            </span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

// Enhanced Skill Card Component
function SkillCard({ skill, index, isVisible }: { skill: Skill; index: number; isVisible: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isCardVisible, setIsCardVisible] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Staggered animation delay
    const timer = setTimeout(() => {
      setIsCardVisible(true);
    }, index * 150);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const progressFill = card.querySelector('.progress-fill') as HTMLElement;
            if (progressFill) {
              setTimeout(() => {
                progressFill.style.width = skill.level + '%';
              }, 500);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(card);

    const handleMouseEnter = () => {
      card.style.transform = 'translateY(-20px) scale(1.05)';
      card.style.boxShadow = '0 30px 60px rgba(220, 38, 38, 0.4)';
    };

    const handleMouseLeave = () => {
      card.style.transform = 'translateY(0px) scale(1)';
      card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.5)';
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [skill.level, index]);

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

  const getEgoMessages = (level: number) => {
    if (level >= 95) return "Absolute Mastery";
    if (level >= 90) return "Elite Tier";
    if (level >= 85) return "Expert Level";
    return "Advanced";
  };

  return (
    <div
      ref={cardRef}
      className={`flex-shrink-0 w-96 h-[28rem] bg-gradient-to-br from-gray-900/90 via-black/90 to-gray-900/90 backdrop-blur-sm rounded-3xl p-8 border border-red-500/20 relative overflow-hidden group transition-all duration-700 ${
        isVisible && isCardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{
        boxShadow: '0 15px 30px rgba(0, 0, 0, 0.5)',
        transitionDelay: `${index * 100}ms`
      }}
    >
      {/* Enhanced Card Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
      
      {/* Animated Border */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-500/20 via-orange-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
      
      {/* Skill Icon with Enhanced Animation */}
      <div className="relative z-10 mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/30 to-orange-500/30 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <i className={`${skill.icon} text-4xl text-red-400 relative z-10 group-hover:text-orange-400 transition-colors duration-500`}></i>
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-2 font-playfair group-hover:text-red-300 transition-colors duration-300">
          {skill.name}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed font-nunito group-hover:text-gray-300 transition-colors duration-300">
          {skill.description}
        </p>
      </div>

      {/* Enhanced Progress Section */}
      <div className="relative z-10 mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-red-400 text-sm font-bold font-nunito tracking-widest uppercase">
            {getEgoMessages(skill.level)}
          </span>
          <span className="text-white font-bold text-lg font-playfair">{skill.level}%</span>
        </div>
        
        <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden shadow-inner border border-gray-700">
          <div
            className={`progress-fill h-4 bg-gradient-to-r ${getCategoryColor(skill.category)} rounded-full transition-all duration-3000 ease-out relative shadow-lg`}
            style={{ width: '0%' }}
          >
            {/* Enhanced Progress Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-shine"></div>
          </div>
        </div>
        
        <div className="text-xs text-gray-500 font-dancing mt-2 italic">
          "Perfection is my starting point"
        </div>
      </div>

      {/* Enhanced Tools Section */}
      <div className="relative z-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {skill.tools.slice(0, 3).map((tool, toolIndex) => (
            <span
              key={toolIndex}
              className="px-3 py-2 bg-gradient-to-r from-gray-800 to-gray-700 text-gray-300 text-xs rounded-full border border-gray-600/50 hover:border-red-500/50 transition-all duration-300 font-nunito font-medium"
            >
              {tool}
            </span>
          ))}
          {skill.tools.length > 3 && (
            <span className="px-3 py-2 bg-gradient-to-r from-red-500/20 to-orange-500/20 text-red-400 text-xs rounded-full border border-red-500/30 font-nunito font-medium">
              +{skill.tools.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Enhanced Category Badge */}
      <div className="absolute top-6 right-6 z-20">
        <div className={`px-4 py-2 bg-gradient-to-r ${getCategoryColor(skill.category)} rounded-full text-white text-xs font-bold uppercase tracking-wide font-nunito shadow-lg`}>
          {skill.category}
        </div>
      </div>

      {/* Mastery Level Indicator */}
      <div className="absolute bottom-6 right-6 z-20">
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <i 
              key={i}
              className={`fas fa-star text-sm ${i < Math.floor(skill.level / 20) ? 'text-yellow-500' : 'text-gray-600'} drop-shadow-sm`}
            ></i>
          ))}
        </div>
      </div>

      {/* Shine Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 transition-transform duration-1000 -translate-x-full group-hover:translate-x-full pointer-events-none"></div>
    </div>
  );
}
