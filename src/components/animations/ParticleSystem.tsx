'use client';

import { useEffect, useRef } from 'react';

export function ParticleSystem() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!particlesRef.current) return;

    // Create dynamic particles
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'dynamic-particle';
      
      const colors = ['#ff6b35', '#f7931e', '#ffdd00', '#48cae4', '#7209b7'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: ${randomColor};
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: particleFloat ${Math.random() * 10 + 15}s linear infinite;
        animation-delay: ${Math.random() * 5}s;
        opacity: ${Math.random() * 0.8 + 0.2};
        pointer-events: none;
      `;
      
      particlesRef.current.appendChild(particle);
    }

    // Parallax effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      if (particlesRef.current) {
        particlesRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={particlesRef} 
      className="floating-particles"
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          radial-gradient(2px 2px at 20px 30px, #ff6b35, transparent),
          radial-gradient(2px 2px at 40px 70px, #f7931e, transparent),
          radial-gradient(1px 1px at 90px 40px, #ffdd00, transparent),
          radial-gradient(1px 1px at 130px 80px, #48cae4, transparent),
          radial-gradient(2px 2px at 160px 30px, #7209b7, transparent)
        `,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 100px',
        animation: 'particleFloat 20s linear infinite'
      }}
    />
  );
}
