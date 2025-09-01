'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useBreakpoint } from '@/hooks/useBreakpoint';

interface ResponsiveContainerProps {
  children: ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export default function ResponsiveContainer({ 
  children, 
  className = '',
  maxWidth = 'xl'
}: ResponsiveContainerProps) {
  const breakpoint = useBreakpoint();

  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-7xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-full',
  };

  const paddingClasses = {
    mobile: 'px-4',
    tablet: 'px-6',
    desktop: 'px-8',
  };

  return (
    <div
      className={cn(
        'mx-auto w-full',
        maxWidthClasses[maxWidth],
        paddingClasses[breakpoint],
        className
      )}
    >
      {children}
    </div>
  );
}
