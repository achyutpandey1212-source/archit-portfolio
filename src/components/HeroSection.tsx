'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MagneticButton } from './ui/MagneticButton';

export function HeroSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const statFills = entry.target.querySelectorAll('.stat-fill');
          statFills.forEach((fill: Element) => {
            const htmlFill = fill as HTMLElement;
            const width = htmlFill.dataset.width;
            setTimeout(() => {
              htmlFill.style.width = width + '%';
            }, 800);
          });
        }
      });
    });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    // Mouse tracking for parallax effect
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

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-red-950" id="home">
      
      {/* Enhanced Dark Animated Background */}
      <div className="absolute inset-0">
        {/* Primary dark gradient with red accents */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/95 to-red-950/90"></div>
        
        {/* Dynamic mouse-following spotlight */}
        <div 
          className="absolute w-96 h-96 bg-red-600/20 rounded-full blur-3xl transition-all duration-1000 pointer-events-none"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        ></div>
        
        {/* Egoistic energy waves */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-orange-600/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-2/3 left-1/2 w-64 h-64 bg-yellow-600/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '4s'}}></div>
        
        {/* Floating particles with darker theme */}
        <div className="floating-particles-dark"></div>
        
        {/* Grid overlay for cyber effect */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(220,38,38,0.3) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(220,38,38,0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-screen py-20">
          
          {/* Left Content - 7 columns */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Egoistic Greeting with handwritten font */}
            <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <p className="text-red-400 font-dancing text-2xl mb-4 italic">
                Ready to witness greatness?
              </p>
            </div>

            {/* Main Title with dramatic typography */}
            <div className={`space-y-4 transform transition-all duration-1000 delay-200 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <div className="space-y-2">
                <h2 className="text-gray-300 text-xl font-nunito">
                  They call me
                </h2>
                <h1 className="text-6xl md:text-8xl font-bold font-amatic text-red-500 tracking-wider drop-shadow-2xl">
                  ARCHIT
                </h1>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full shadow-lg shadow-red-500/50"></div>
                  <p className="text-orange-400 font-playfair text-2xl italic">
                    The Unstoppable Force
                  </p>
                </div>
              </div>
              
              <div className="space-y-2 mt-6">
                <p className="text-yellow-400 font-nunito text-lg font-semibold tracking-wide">
                  Anime Video Editor & Football Champion
                </p>
              </div>
            </div>

            {/* Egoistic Description */}
            <div className={`space-y-4 max-w-2xl transform transition-all duration-1000 delay-400 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <div className="space-y-3 text-gray-200 font-nunito text-lg leading-relaxed">
                <p>
                  <span className="text-red-400 font-bold">I don't just edit videos</span> - I craft legendary experiences.
                </p>
                <p>
                  <span className="text-orange-400 font-bold">I don't just play football</span> - I dominate the field.
                </p>
                <p>
                  When others dream, <span className="text-yellow-400 font-bold">I deliver</span>.
                </p>
              </div>
            </div>

            {/* Enhanced Stats with egoistic labels */}
            <div 
              ref={statsRef}
              className={`space-y-6 transform transition-all duration-1000 delay-600 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-red-500/20 shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-red-400 font-nunito font-bold">Video Mastery</h3>
                    <span className="text-2xl font-bold font-playfair text-red-500">95%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 mb-3 overflow-hidden">
                    <div 
                      className="stat-fill h-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-full transition-all duration-2000 ease-out shadow-lg shadow-red-500/50" 
                      data-width="95" 
                      style={{width: '0%'}}
                    ></div>
                  </div>
                  <p className="text-gray-400 text-sm font-nunito">500+ videos that broke the internet</p>
                </div>

                <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-orange-500/20 shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-orange-400 font-nunito font-bold">Football Dominance</h3>
                    <span className="text-2xl font-bold font-playfair text-orange-500">90%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 mb-3 overflow-hidden">
                    <div 
                      className="stat-fill h-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full transition-all duration-2000 ease-out shadow-lg shadow-orange-500/50" 
                      data-width="90" 
                      style={{width: '0%'}}
                    ></div>
                  </div>
                  <p className="text-gray-400 text-sm font-nunito">Championship runs in my veins</p>
                </div>

                <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/20 shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-yellow-400 font-nunito font-bold">Creative Genius</h3>
                    <span className="text-2xl font-bold font-playfair text-yellow-500">98%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 mb-3 overflow-hidden">
                    <div 
                      className="stat-fill h-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full transition-all duration-2000 ease-out shadow-lg shadow-yellow-500/50" 
                      data-width="98" 
                      style={{width: '0%'}}
                    ></div>
                  </div>
                  <p className="text-gray-400 text-sm font-nunito">Innovation is my middle name</p>
                </div>
              </div>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-6 transform transition-all duration-1000 delay-800 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <MagneticButton 
                className="group px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold font-nunito text-lg rounded-full shadow-2xl hover:shadow-red-500/50 transition-all duration-500 transform hover:scale-105 relative overflow-hidden"
                onClick={() => scrollToSection('#skills')}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 flex items-center space-x-2">
                  <i className="fas fa-fire"></i>
                  <span>Witness My Power</span>
                  <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
                </span>
              </MagneticButton>

              <MagneticButton 
                className="px-8 py-4 border-2 border-red-500 text-red-400 font-bold font-nunito text-lg rounded-full hover:bg-red-500 hover:text-white transition-all duration-500 relative overflow-hidden"
                onClick={() => scrollToSection('#contact')}
              >
                <span className="flex items-center space-x-2">
                  <i className="fas fa-bolt"></i>
                  <span>Challenge Accepted</span>
                </span>
              </MagneticButton>
            </div>

            {/* Egoistic tagline */}
            <div className={`transform transition-all duration-1000 delay-1000 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <blockquote className="text-red-300 font-dancing text-xl italic border-l-4 border-red-500 pl-6 max-w-lg">
                "Excellence isn't a goal, it's my baseline"
              </blockquote>
            </div>
          </div>

          {/* Right Character - 5 columns - CIRCULAR HERO IMAGE */}
          <div className={`lg:col-span-5 relative flex justify-center items-center ${isLoaded ? 'animate-slideInRight' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
            <div className="relative w-96 h-96">
              
              {/* Enhanced Background Effects around Image */}
              <div className="absolute inset-0 flex justify-center items-center">
                <div className="relative">
                  {/* Dominant aura with red/black theme */}
                  <div className="absolute -inset-8 bg-gradient-to-r from-red-600/30 via-orange-500/20 to-black/30 rounded-full blur-3xl animate-pulse"></div>
                  <div className="absolute -inset-6 bg-gradient-to-r from-black/40 to-red-600/40 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
                  
                  {/* Circular Hero Image */}
                  <div className="relative w-80 h-80 rounded-full overflow-hidden shadow-2xl border-4 border-red-500/50 group">
                    <Image
                      src="/images/hero.jpg"
                      alt="Archit - Legendary Video Editor & Football Champion"
                      fill
                      className="object-cover rounded-full transition-transform duration-700 group-hover:scale-110"
                      priority
                    />
                    
                    {/* Circular Image Overlay Effects */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
                    
                    {/* Floating Power Indicators - Outside the circle */}
                    <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center animate-bounce shadow-2xl border-2 border-white/20">
                      <i className="fas fa-crown text-white text-lg drop-shadow-lg"></i>
                    </div>
                    
                    <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center animate-bounce shadow-2xl border-2 border-white/20" style={{animationDelay: '0.5s'}}>
                      <i className="fas fa-fire text-white text-lg drop-shadow-lg"></i>
                    </div>

                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-bounce shadow-2xl border-2 border-white/20" style={{animationDelay: '1s'}}>
                      <i className="fas fa-star text-white text-sm drop-shadow-lg"></i>
                    </div>

                    <div className="absolute -bottom-4 -right-4 w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center animate-bounce shadow-2xl border-2 border-white/20" style={{animationDelay: '1.5s'}}>
                      <i className="fas fa-bolt text-white text-sm drop-shadow-lg"></i>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Floating Stats - Positioned around the circular image */}
              <div className="absolute -top-8 left-8 bg-gradient-to-r from-red-600/95 to-black/95 backdrop-blur-sm rounded-2xl px-4 py-3 text-white shadow-2xl border border-red-500/50 animate-float">
                <div className="text-xs font-nunito opacity-80">Status</div>
                <div className="font-bold font-playfair text-yellow-400 text-lg">Champion</div>
              </div>
              
              <div className="absolute -bottom-8 right-8 bg-gradient-to-r from-orange-600/95 to-black/95 backdrop-blur-sm rounded-2xl px-4 py-3 text-white shadow-2xl border border-orange-500/50 animate-float" style={{animationDelay: '1s'}}>
                <div className="text-xs font-nunito opacity-80">Projects</div>
                <div className="font-bold font-playfair text-orange-400 text-lg">500+</div>
              </div>
              
              <div className="absolute top-1/2 -left-12 transform -translate-y-1/2 bg-gradient-to-r from-purple-600/95 to-black/95 backdrop-blur-sm rounded-2xl px-4 py-3 text-white shadow-2xl border border-purple-500/50 animate-float" style={{animationDelay: '2s'}}>
                <div className="text-xs font-nunito opacity-80">Level</div>
                <div className="font-bold font-playfair text-purple-400 text-lg">Legendary</div>
              </div>

              <div className="absolute top-1/2 -right-12 transform -translate-y-1/2 bg-gradient-to-r from-green-600/95 to-black/95 backdrop-blur-sm rounded-2xl px-4 py-3 text-white shadow-2xl border border-green-500/50 animate-float" style={{animationDelay: '2.5s'}}>
                <div className="text-xs font-nunito opacity-80">Views</div>
                <div className="font-bold font-playfair text-green-400 text-lg">50K+</div>
              </div>

              {/* Enhanced Circular Power Rings */}
              <div className="absolute inset-0 border-2 border-red-500/40 rounded-full animate-spin-slow"></div>
              <div className="absolute -inset-2 border-2 border-orange-500/30 rounded-full animate-spin-reverse"></div>
              <div className="absolute -inset-4 border border-yellow-500/20 rounded-full animate-ping"></div>
              <div className="absolute -inset-6 border border-purple-500/10 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center transition-all duration-1000 delay-1200 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="text-gray-400 font-nunito text-sm mb-2">Prepare for the journey</div>
          <div className="w-6 h-10 border-2 border-red-500/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gradient-to-b from-red-500 to-orange-500 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
