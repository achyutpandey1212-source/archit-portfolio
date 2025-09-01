'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { MagneticButton } from './ui/MagneticButton';

export function Footer() {
  const [currentYear] = useState(new Date().getFullYear());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footerElement = document.querySelector('#footer');
    if (footerElement) {
      observer.observe(footerElement);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  const navigationLinks = [
    { href: '#home', label: 'Home', japanese: 'ホーム', icon: 'fas fa-home' },
    { href: '#skills', label: 'Skills', japanese: 'スキル', icon: 'fas fa-magic' },
    { href: '/edits', label: 'Portfolio', japanese: 'ポートフォリオ', icon: 'fas fa-play-circle' },
    { href: '/about', label: 'About', japanese: 'アバウト', icon: 'fas fa-user' },
    { href: '/football', label: 'Football', japanese: 'フットボール', icon: 'fas fa-futbol' },
    { href: '/contact', label: 'Contact', japanese: 'コンタクト', icon: 'fas fa-envelope' }
  ];

  const socialLinks = [
    {
      platform: 'YouTube',
      icon: 'fab fa-youtube',
      url: 'https://youtube.com/@archit_edits',
      color: 'hover:text-red-500',
      japanese: 'ユーチューブ',
      stats: '171 Subs'
    },
    {
      platform: 'Instagram',
      icon: 'fab fa-instagram',
      url: 'https://instagram.com/archit_edits',
      color: 'hover:text-pink-500',
      japanese: 'インスタグラム',
      stats: '@archit_edits'
    },
    {
      platform: 'Discord',
      icon: 'fab fa-discord',
      url: 'https://discord.gg/archit',
      color: 'hover:text-purple-500',
      japanese: 'ディスコード',
      stats: 'Join Server'
    }
  ];

  return (
    <footer 
      id="footer"
      className="relative bg-gradient-to-t from-black via-gray-900 to-gray-800 border-t border-red-500/30 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/10 via-black to-orange-950/10"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="floating-particles-dark opacity-30"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Content */}
        <div className={`py-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Enhanced Logo */}
              <div className="relative group">
                <div className="relative">
                  <span className="font-amatic text-6xl font-bold tracking-widest text-red-500 group-hover:text-orange-400 transition-colors duration-300">
                    ARCHIT
                  </span>
                  
                  {/* Japanese "Strongest" */}
                  <span className="absolute -top-4 -right-4 font-dancing text-lg text-red-400 group-hover:text-orange-300 transition-colors duration-300">
                    最強
                  </span>
                  
                  {/* Subtitle */}
                  <div className="absolute -bottom-3 left-0 right-0">
                    <span className="font-dancing text-sm text-gray-400 group-hover:text-red-300 transition-colors duration-300">
                      伝説の編集者 & フットボールチャンピオン
                    </span>
                  </div>
                </div>

                {/* Logo Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              </div>

              {/* Egoistic Bio */}
              <div className="space-y-4 max-w-lg">
                <p className="text-gray-300 font-nunito text-lg leading-relaxed">
                  Creating <span className="text-orange-400 font-semibold">legendary anime edits</span> while 
                  dominating football fields. Excellence isn't a goal - it's my <span className="text-red-400 font-semibold">baseline</span>.
                </p>
                
                <blockquote className="text-red-300 font-dancing text-base italic border-l-2 border-red-500 pl-4">
                  "頂点で会おう (Let's meet at the top)"
                </blockquote>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400 font-playfair">500+</div>
                  <div className="text-xs text-gray-400 font-nunito">Videos</div>
                </div>
                <div className="w-px h-8 bg-gray-600"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400 font-playfair">50K+</div>
                  <div className="text-xs text-gray-400 font-nunito">Views</div>
                </div>
                <div className="w-px h-8 bg-gray-600"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400 font-playfair">1st</div>
                  <div className="text-xs text-gray-400 font-nunito">Place</div>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h3 className="text-xl font-bold text-white font-playfair mb-6 flex items-center">
                <i className="fas fa-compass text-red-400 mr-2"></i>
                Navigation
                <span className="font-dancing text-sm text-gray-400 ml-2">ナビ</span>
              </h3>
              
              <nav className="space-y-3">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center space-x-3 text-gray-300 hover:text-red-400 transition-colors duration-300 py-2"
                  >
                    <i className={`${link.icon} text-sm`}></i>
                    <div className="flex flex-col">
                      <span className="font-nunito font-medium">{link.label}</span>
                      <span className="font-dancing text-xs text-gray-500 group-hover:text-red-400 transition-colors duration-300">
                        {link.japanese}
                      </span>
                    </div>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl font-bold text-white font-playfair mb-6 flex items-center">
                <i className="fas fa-share-alt text-orange-400 mr-2"></i>
                Connect
                <span className="font-dancing text-sm text-gray-400 ml-2">繋がり</span>
              </h3>
              
              <div className="space-y-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center space-x-4 text-gray-300 ${social.color} transition-all duration-300 p-3 rounded-xl hover:bg-white/5 backdrop-blur-sm`}
                  >
                    <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <i className={`${social.icon} text-lg`}></i>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-nunito font-semibold">{social.platform}</span>
                      <span className="font-dancing text-xs text-gray-500">{social.japanese}</span>
                      <span className="font-nunito text-xs text-gray-400">{social.stats}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent mb-8"></div>

          {/* Bottom Section with Developer Credit */}
          <div className="flex flex-col space-y-6">
            
            {/* Developer Credit Section - Strategic Placement */}
            <div className="text-center border border-gray-700/50 rounded-2xl p-6 bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <img src="/images/achyut.jpg" alt="" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-nunito text-sm">
                      <span className="text-gray-400">Crafted by</span> 
                      <span className="text-blue-400 font-semibold mx-1">Achyut Pandey</span>
                      <span className="text-gray-400">|</span>
                      <span className="text-purple-400 font-semibold ml-1">AI-Powered Web Developer</span>
                    </p>
                    <p className="text-gray-500 font-dancing text-xs">
                      AIパワード開発者による制作 (Created by AI-Powered Developer)
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-sm font-bold text-blue-400 font-playfair">2025</div>
                    <div className="text-xs text-gray-400 font-nunito">Latest Tech</div>
                  </div>
                  
                  <a 
                    href="https://achyut-portfolio-2025.vercel.app/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full text-sm hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105"
                  >
                    <span className="flex items-center space-x-2">
                      <i className="fas fa-external-link-alt group-hover:rotate-12 transition-transform duration-300"></i>
                      <span>Want Similar Portfolio?</span>
                    </span>
                  </a>
                </div>
              </div>

              {/* Subtle Value Proposition */}
              <div className="mt-4 text-center">
                <p className="text-gray-400 font-nunito text-xs max-w-2xl mx-auto">
                  <span className="text-blue-400">AI-powered</span> portfolio development • 
                  <span className="text-purple-400"> Modern animations</span> • 
                  <span className="text-green-400"> Mobile-optimized</span> • 
                  <span className="text-orange-400"> Custom themes</span>
                </p>
              </div>
            </div>

            {/* Copyright & Back to Top */}
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              
              {/* Copyright */}
              <div className="text-center md:text-left">
                <p className="text-gray-400 font-nunito text-sm">
                  © {currentYear} <span className="text-red-400 font-semibold">ARCHIT</span>. All rights reserved.
                </p>
                <p className="text-gray-500 font-dancing text-xs mt-1">
                  すべての権利は保護されています
                </p>
              </div>

              {/* Back to Top Button */}
              <MagneticButton 
                className="group px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold font-nunito rounded-full shadow-lg hover:shadow-red-500/30 transition-all duration-300 transform hover:scale-105"
                onClick={scrollToTop}
              >
                <span className="flex items-center space-x-2">
                  <i className="fas fa-rocket group-hover:-translate-y-1 transition-transform duration-300"></i>
                  <span>頂点へ (To the Top)</span>
                </span>
              </MagneticButton>

              {/* Made with Love */}
              <div className="text-center md:text-right">
                <p className="text-gray-400 font-nunito text-sm flex items-center justify-center md:justify-end space-x-2">
                  <span>Made with</span>
                  <i className="fas fa-heart text-red-500 animate-pulse"></i>
                  <span>& anime power</span>
                </p>
                <p className="text-gray-500 font-dancing text-xs mt-1">
                  愛とアニメの力で作られました
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 opacity-20">
        <i className="fas fa-crown text-4xl text-yellow-400/30 animate-pulse"></i>
      </div>
      
      <div className="absolute bottom-10 left-10 opacity-20">
        <i className="fas fa-star text-3xl text-orange-400/30 animate-spin-slow"></i>
      </div>
    </footer>
  );
}
