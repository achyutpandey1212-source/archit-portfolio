'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsLoaded(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Updated navigation links with proper page routing
  const navLinks = [
    { 
      href: '/', 
      label: 'Home', 
      japanese: 'ホーム',
      icon: 'fas fa-home',
      description: 'Beginning'
    },
    { 
      href: '/skills', 
      label: 'Skills', 
      japanese: 'スキル',
      icon: 'fas fa-magic',
      description: 'Abilities'
    },
    { 
      href: '/edits', 
      label: 'Portfolio', 
      japanese: 'ポートフォリオ',
      icon: 'fas fa-play-circle',
      description: 'Masterpieces'
    },
    { 
      href: '/about', 
      label: 'About', 
      japanese: 'アバウト',
      icon: 'fas fa-user',
      description: 'Legend'
    },
    { 
      href: '/football', 
      label: 'Football', 
      japanese: 'フットボール',
      icon: 'fas fa-futbol',
      description: 'Champion'
    },
    { 
      href: '/contact', 
      label: 'Contact', 
      japanese: 'コンタクト',
      icon: 'fas fa-envelope',
      description: 'Connect'
    }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-xl backdrop-saturate-150 ${
        isScrolled 
          ? 'bg-black/90 border-b border-red-500/30 shadow-2xl shadow-red-500/10' 
          : 'bg-black/20 border-b border-transparent'
      } ${isLoaded ? 'translate-y-0' : '-translate-y-full'}`}
      aria-label="Primary Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Enhanced Logo with Japanese Elements */}
          <Link href="/" className="relative group flex items-center space-x-3">
            <div className="relative">
              {/* Main Logo */}
              <span className="font-amatic text-4xl lg:text-5xl font-bold tracking-widest text-red-500 group-hover:text-orange-400 transition-colors duration-300">
                ARCHIT
              </span>
              
              {/* Japanese "Strongest" overlay */}
              <span className="absolute -top-3 -right-2 font-dancing text-sm text-red-400 group-hover:text-orange-300 transition-colors duration-300">
                最強
              </span>
              
              {/* Subtitle */}
              <div className="absolute -bottom-2 left-0 right-0 text-center">
                <span className="font-dancing text-xs text-gray-400 group-hover:text-red-300 transition-colors duration-300">
                  伝説の編集者
                </span>
              </div>
            </div>

            {/* Logo Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <div key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className={`relative flex flex-col items-center px-4 py-3 rounded-xl transition-all duration-300 hover:bg-red-500/10 group ${
                    pathname === link.href ? 'bg-red-500/10 text-red-400' : ''
                  }`}
                >
                  {/* Icon */}
                  <i className={`${link.icon} text-lg text-gray-300 group-hover:text-red-400 transition-colors duration-300 mb-1 ${
                    pathname === link.href ? 'text-red-400' : ''
                  }`}></i>
                  
                  {/* English Label */}
                  <span className={`font-nunito text-sm font-semibold text-gray-300 group-hover:text-white transition-colors duration-300 ${
                    pathname === link.href ? 'text-white' : ''
                  }`}>
                    {link.label}
                  </span>
                  
                  {/* Japanese Label */}
                  <span className={`font-dancing text-xs text-gray-500 group-hover:text-red-300 transition-colors duration-300 ${
                    pathname === link.href ? 'text-red-300' : ''
                  }`}>
                    {link.japanese}
                  </span>

                  {/* Hover Underline */}
                  <div className={`absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 group-hover:w-3/4 group-hover:-translate-x-1/2 transition-all duration-300 rounded-full ${
                    pathname === link.href ? 'w-3/4 -translate-x-1/2' : 'w-0'
                  }`}></div>

                  {/* Power Indicator */}
                  <div className={`absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full transition-opacity duration-300 animate-pulse ${
                    pathname === link.href ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}></div>
                </Link>

                {/* Tooltip */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-black/90 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-red-500/30">
                  <span className="font-nunito">{link.description}</span>
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black/90 border-l border-t border-red-500/30 rotate-45"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Mobile Menu Button */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative w-10 h-10 flex flex-col justify-center items-center space-y-1 text-red-500 hover:text-orange-400 transition-colors duration-300 group"
          >
            {/* Hamburger Lines with Animation */}
            <span
              className={`block w-6 h-0.5 bg-current rounded transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-current rounded transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 bg-current rounded transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}
            ></span>

            {/* Button Glow */}
            <div className="absolute inset-0 bg-red-500/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
          </button>
        </div>
      </div>

      {/* Enhanced Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-black/95 backdrop-blur-xl border-t border-red-500/30 px-4 py-6">
          {/* Mobile Menu Header */}
          <div className="text-center mb-6">
            <div className="font-dancing text-red-400 text-lg mb-2">
              メニュー (Menu)
            </div>
            <div className="w-16 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
          </div>

          {/* Mobile Navigation Links */}
          <div className="space-y-3">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`group flex items-center space-x-4 px-4 py-4 rounded-xl transition-all duration-300 border border-gray-800 hover:border-red-500/30 ${
                  pathname === link.href 
                    ? 'bg-red-500/10 border-red-500/30' 
                    : 'bg-gray-900/50 hover:bg-red-500/10'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className={`w-10 h-10 flex items-center justify-center bg-red-500/20 rounded-lg group-hover:bg-red-500/30 transition-colors duration-300 ${
                  pathname === link.href ? 'bg-red-500/30' : ''
                }`}>
                  <i className={`${link.icon} text-lg text-red-400 group-hover:text-orange-400 transition-colors duration-300`}></i>
                </div>

                {/* Text Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className={`font-nunito text-lg font-semibold group-hover:text-red-300 transition-colors duration-300 ${
                      pathname === link.href ? 'text-red-300' : 'text-white'
                    }`}>
                      {link.label}
                    </span>
                    <span className={`font-dancing text-sm group-hover:text-red-400 transition-colors duration-300 ${
                      pathname === link.href ? 'text-red-400' : 'text-gray-400'
                    }`}>
                      {link.japanese}
                    </span>
                  </div>
                  <div className={`font-nunito text-xs group-hover:text-gray-400 transition-colors duration-300 mt-1 ${
                    pathname === link.href ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {link.description}
                  </div>
                </div>

                {/* Arrow */}
                <i className={`fas fa-chevron-right text-gray-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all duration-300 ${
                  pathname === link.href ? 'text-red-400 translate-x-1' : ''
                }`}></i>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Footer */}
          <div className="text-center mt-8 pt-6 border-t border-gray-800">
            <div className="font-dancing text-gray-400 text-sm">
              頂点を目指して (Aiming for the top)
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm -z-10"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </nav>
  );
}
