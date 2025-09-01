'use client';

import { useEffect, useRef } from 'react';

interface StaggerTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function StaggerText({ children, className = '', delay = 0 }: StaggerTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const timer = setTimeout(() => {
        textRef.current?.classList.add('animate-in');
      }, delay * 1000);

      return () => clearTimeout(timer);
    }
  }, [delay]);

  return (
    <div 
      ref={textRef} 
      className={`stagger-text ${className}`}
      style={{ 
        transform: 'translateY(100%)',
        transition: 'transform 1s ease-out',
        overflow: 'hidden'
      }}
    >
      {children}
    </div>
  );
}
