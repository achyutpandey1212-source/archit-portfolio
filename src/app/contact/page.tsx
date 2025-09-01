'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import emailjs from '@emailjs/browser';
import { MagneticButton } from '@/components/ui/MagneticButton';

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const pageRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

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

  const contactMethods = [
    {
      id: 'collaboration',
      title: 'Video Collaboration',
      japanese: 'コラボレーション',
      description: 'Epic anime edits and creative projects',
      icon: 'fas fa-video',
      gradient: 'from-red-600 to-orange-600',
      glow: 'shadow-red-500/30',
      responseTime: '24 hours',
      contact: 'archit.edits@gmail.com'
    },
    {
      id: 'football',
      title: 'Football Team',
      japanese: 'フットボールチーム',
      description: 'Training sessions and team activities',
      icon: 'fas fa-futbol',
      gradient: 'from-yellow-600 to-orange-600',
      glow: 'shadow-yellow-500/30',
      responseTime: '12 hours',
      contact: 'archit.football@gmail.com'
    },
    {
      id: 'general',
      title: 'General Inquiries',
      japanese: 'お問い合わせ',
      description: 'Questions, partnerships, and more',
      icon: 'fas fa-envelope',
      gradient: 'from-purple-600 to-pink-600',
      glow: 'shadow-purple-500/30',
      responseTime: '6 hours',
      contact: 'hello@archit.com'
    }
  ];

  const projectTypes = [
    'Video Editing Commission',
    'Anime Speed Edit',
    'Football Team Collaboration',
    'YouTube Channel Partnership',
    'Social Media Content',
    'Other'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const result = await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      console.log('Email sent successfully:', result.text);
      setSubmitStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error('Failed to send email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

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
        
        {/* Enhanced Header Section */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Main Title */}
          <div className="space-y-6 mb-12">
            <h1 className="text-5xl md:text-7xl font-bold font-playfair bg-gradient-to-r from-white via-red-200 to-white bg-clip-text text-transparent leading-tight">
              Let's Create <span className="text-red-400">Legends</span>
            </h1>
            
            {/* Japanese Subtitle */}
            <p className="text-red-400 font-dancing text-2xl lg:text-3xl">
              伝説を作りましょう (Densetsu wo tsukurimashou)
            </p>
            
            {/* Egoistic Description */}
            <div className="max-w-4xl mx-auto space-y-4">
              <p className="text-gray-200 text-xl lg:text-2xl font-nunito leading-relaxed">
                Ready to collaborate with a <span className="text-orange-400 font-bold">champion</span>? 
                Whether you need <span className="text-red-400 font-bold">epic video edits</span> or want to discuss 
                <span className="text-yellow-400 font-bold"> legendary partnerships</span>, I'm here.
              </p>
              
              <blockquote className="text-red-300 font-dancing text-lg italic border-l-4 border-red-500 pl-6 my-6">
                "Great minds collaborate. Legends dominate together."
              </blockquote>
            </div>
          </div>
        </div>

        {/* Contact Methods Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {contactMethods.map((method, index) => (
            <div
              key={method.id}
              className={`group relative bg-gray-900/50 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 shadow-2xl hover:shadow-3xl ${method.glow} transition-all duration-500 hover:scale-105 hover:bg-gray-800/50`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Method Icon */}
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${method.gradient} shadow-2xl group-hover:scale-110 transition-transform duration-300 mb-4`}>
                  <i className={`${method.icon} text-3xl text-white drop-shadow-lg`}></i>
                </div>
                
                <h3 className="text-2xl font-bold text-white font-playfair mb-2 group-hover:text-red-300 transition-colors duration-300">
                  {method.title}
                </h3>
                
                <p className="text-orange-400 font-dancing text-lg mb-1">
                  {method.japanese}
                </p>
                
                <p className="text-gray-300 font-nunito text-sm leading-relaxed">
                  {method.description}
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 font-nunito">Response Time:</span>
                  <span className="text-green-400 font-semibold font-nunito">{method.responseTime}</span>
                </div>
                
                <div className="text-center">
                  <a 
                    href={`mailto:${method.contact}`}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all duration-300 font-nunito font-semibold"
                  >
                    <i className="fas fa-envelope"></i>
                    <span>Contact Now</span>
                  </a>
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* EmailJS Contact Form Section */}
        <div className={`max-w-4xl mx-auto transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <div className="bg-gray-900/30 backdrop-blur-xl rounded-3xl p-8 lg:p-12 border border-gray-700/50 shadow-2xl">
            
            {/* Form Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold font-playfair text-white mb-4">
                Direct <span className="text-red-400">Challenge</span> Mode
              </h2>
              <p className="text-gray-300 font-nunito text-lg">
                Send me your project details and let's create something <span className="text-orange-400 font-semibold">legendary</span>
              </p>
              <p className="text-red-400 font-dancing text-base mt-2">
                直接連絡フォーム (Direct Contact Form)
              </p>
            </div>

            {/* Success Message */}
            {submitStatus === 'success' && (
              <div className="mb-8 p-6 bg-green-600/20 border border-green-500/50 rounded-2xl backdrop-blur-sm">
                <div className="flex items-center justify-center space-x-3 text-green-400">
                  <i className="fas fa-check-circle text-2xl"></i>
                  <div>
                    <p className="font-bold font-nunito">Message sent successfully!</p>
                    <p className="text-sm font-dancing">メッセージが送信されました！</p>
                  </div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="mb-8 p-6 bg-red-600/20 border border-red-500/50 rounded-2xl backdrop-blur-sm">
                <div className="flex items-center justify-center space-x-3 text-red-400">
                  <i className="fas fa-exclamation-triangle text-2xl"></i>
                  <div>
                    <p className="font-bold font-nunito">Failed to send message!</p>
                    <p className="text-sm font-dancing">メッセージの送信に失敗しました。</p>
                  </div>
                </div>
              </div>
            )}

            {/* EmailJS Contact Form */}
            <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Name Field */}
              <div className="space-y-3">
                <label htmlFor="from_name" className="block text-white font-semibold font-nunito">
                  Your Name <span className="text-red-400">*</span>
                  <span className="text-gray-400 font-dancing text-sm ml-2">お名前</span>
                </label>
                <input
                  type="text"
                  id="from_name"
                  name="from_name"
                  required
                  className="w-full p-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 font-nunito backdrop-blur-sm"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-3">
                <label htmlFor="from_email" className="block text-white font-semibold font-nunito">
                  Email Address <span className="text-red-400">*</span>
                  <span className="text-gray-400 font-dancing text-sm ml-2">メールアドレス</span>
                </label>
                <input
                  type="email"
                  id="from_email"
                  name="from_email"
                  required
                  className="w-full p-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 font-nunito backdrop-blur-sm"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Project Type Dropdown */}
              <div className="md:col-span-2 space-y-3">
                <label htmlFor="project_type" className="block text-white font-semibold font-nunito">
                  Project Type <span className="text-red-400">*</span>
                  <span className="text-gray-400 font-dancing text-sm ml-2">プロジェクトタイプ</span>
                </label>
                <select
                  id="project_type"
                  name="project_type"
                  required
                  className="w-full p-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 font-nunito backdrop-blur-sm"
                >
                  <option value="">Select your project type</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-gray-800">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message Field */}
              <div className="md:col-span-2 space-y-3">
                <label htmlFor="message" className="block text-white font-semibold font-nunito">
                  Your Message <span className="text-red-400">*</span>
                  <span className="text-gray-400 font-dancing text-sm ml-2">メッセージ</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full p-4 bg-gray-800/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 font-nunito backdrop-blur-sm resize-none"
                  placeholder="Tell me about your project, timeline, budget, and vision. The more details, the better I can help you create something legendary..."
                />
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2 text-center">
                <MagneticButton
                  type="submit"
                  disabled={isSubmitting}
                  className="group px-12 py-6 bg-gradient-to-r from-red-600 via-orange-600 to-red-600 text-white font-bold font-nunito text-lg rounded-full shadow-2xl hover:shadow-red-500/30 transition-all duration-500 transform hover:scale-105 relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 flex items-center space-x-3">
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-spinner animate-spin"></i>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane"></i>
                        <span>送信 (Send Challenge)</span>
                        <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
                      </>
                    )}
                  </span>
                </MagneticButton>

                <p className="text-gray-400 font-nunito text-sm mt-4">
                  I typically respond within <span className="text-orange-400 font-semibold">6-24 hours</span>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Social Media Section */}
        <div className={`text-center mt-20 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <h3 className="text-2xl font-bold font-playfair text-white mb-8">
            Follow the <span className="text-red-400">Legend</span>
            <span className="font-dancing text-lg text-gray-400 ml-3">伝説を追う</span>
          </h3>

          <div className="flex justify-center space-x-6">
            <a
              href="https://youtube.com/@archit_edits"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-16 h-16 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-red-500/30"
            >
              <i className="fab fa-youtube text-2xl text-white group-hover:scale-110 transition-transform duration-300"></i>
            </a>
            
            <a
              href="https://instagram.com/archit_edits"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-purple-500/30"
            >
              <i className="fab fa-instagram text-2xl text-white group-hover:scale-110 transition-transform duration-300"></i>
            </a>
            
            <a
              href="https://discord.gg/archit"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-700 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-indigo-500/30"
            >
              <i className="fab fa-discord text-2xl text-white group-hover:scale-110 transition-transform duration-300"></i>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
