import React from 'react';

interface ClubLogoProps {
  type: 'gdg' | 'innovation' | 'indabax' | 'python' | 'wordpress';
  size?: 'sm' | 'md' | 'lg';
}

export const ClubLogo: React.FC<ClubLogoProps> = ({ type, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-xl'
  }[size];

  switch (type) {
    case 'gdg':
      return (
        <div className={`${sizeClasses} rounded-xl bg-[#131b2e] border border-[#2d3449] flex items-center justify-center p-2 relative overflow-hidden group-hover:border-[#4285F4]/60 transition-colors shadow-inner`}>
          {/* Google Dev Colors: Red, Blue, Green, Yellow */}
          <svg viewBox="0 0 40 40" fill="none" className="w-full h-full drop-shadow">
            {/* Left bracket < (Google Blue & Red) */}
            <path d="M16 10L6 20L16 30" stroke="#4285F4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 10L11 15" stroke="#EA4335" strokeWidth="4" strokeLinecap="round" />
            {/* Right bracket > (Google Green & Yellow) */}
            <path d="M24 10L34 20L24 30" stroke="#34A853" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M24 30L29 25" stroke="#FBBC05" strokeWidth="4" strokeLinecap="round" />
            {/* Center slash / */}
            <path d="M22 12L18 28" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          </svg>
        </div>
      );

    case 'innovation':
      return (
        <div className={`${sizeClasses} rounded-xl bg-[#1f1712] border border-[#584237] flex items-center justify-center p-2 relative overflow-hidden group-hover:border-[#f97316]/60 transition-colors shadow-inner`}>
          {/* Lightbulb + Gears motif */}
          <svg viewBox="0 0 40 40" fill="none" className="w-full h-full drop-shadow">
            {/* Gear 1 */}
            <circle cx="28" cy="14" r="5" stroke="#f97316" strokeWidth="2.5" strokeDasharray="3 2" />
            <circle cx="28" cy="14" r="2" fill="#f97316" />
            {/* Lightbulb */}
            <path d="M16 8C11.58 8 8 11.58 8 16C8 19.1 9.77 21.78 12.35 23.1C12.92 23.4 13.3 24 13.3 24.64V26C13.3 26.55 13.75 27 14.3 27H17.7C18.25 27 18.7 26.55 18.7 26V24.64C18.7 24 19.08 23.4 19.65 23.1C22.23 21.78 24 19.1 24 16C24 11.58 20.42 8 16 8Z" fill="#ffedd5" stroke="#f97316" strokeWidth="2" />
            <line x1="13.5" y1="30" x2="18.5" y2="30" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
            {/* Radiant rays */}
            <path d="M16 3V5M6 16H4M7 8L5.5 6.5M25 8L26.5 6.5" stroke="#ffb690" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'indabax':
      return (
        <div className={`${sizeClasses} rounded-xl bg-[#091e2f] border border-[#164e63] flex items-center justify-center p-2 relative overflow-hidden group-hover:border-[#06b6d4]/60 transition-colors shadow-inner`}>
          {/* Abstract Data Wave + Neural Network nodes */}
          <svg viewBox="0 0 40 40" fill="none" className="w-full h-full drop-shadow">
            {/* Wave 1 */}
            <path d="M4 26C10 26 12 14 18 14C24 14 26 24 32 24C35 24 37 19 38 17" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
            {/* Wave 2 */}
            <path d="M4 20C10 20 13 28 20 28C27 28 30 10 36 10" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            {/* Neural nodes */}
            <circle cx="18" cy="14" r="3" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="20" cy="28" r="2.5" fill="#a855f7" />
            <circle cx="32" cy="24" r="2.5" fill="#06b6d4" />
          </svg>
        </div>
      );

    case 'python':
      return (
        <div className={`${sizeClasses} rounded-xl bg-[#1c1d11] border border-[#423f13] flex items-center justify-center p-2 relative overflow-hidden group-hover:border-[#eab308]/60 transition-colors shadow-inner`}>
          {/* Stylized snake emblem (Python colors) */}
          <svg viewBox="0 0 40 40" fill="none" className="w-full h-full drop-shadow">
            {/* Top blue snake */}
            <path d="M19.5 6C13.5 6 13.8 8.6 13.8 8.6L13.8 11.2H19.7V12.1H11.4C11.4 12.1 7.5 11.7 7.5 17.6C7.5 23.5 11 23.2 11 23.2H13.1V20.3C13.1 20.3 13 16.8 16.5 16.8H22.4C22.4 16.8 25.8 16.9 25.8 13.5L25.8 9.3C25.8 9.3 26.2 6 19.5 6Z" fill="#38bdf8" />
            <circle cx="16.5" cy="8.5" r="1" fill="#0b1326" />
            {/* Bottom gold snake */}
            <path d="M20.5 34C26.5 34 26.2 31.4 26.2 31.4L26.2 28.8H20.3V27.9H28.6C28.6 27.9 32.5 28.3 32.5 22.4C32.5 16.5 29 16.8 29 16.8H26.9V19.7C26.9 19.7 27 23.2 23.5 23.2H17.6C17.6 23.2 14.2 23.1 14.2 26.5L14.2 30.7C14.2 30.7 13.8 34 20.5 34Z" fill="#fbbf24" />
            <circle cx="23.5" cy="31.5" r="1" fill="#0b1326" />
          </svg>
        </div>
      );

    case 'wordpress':
      return (
        <div className={`${sizeClasses} rounded-xl bg-[#0e1d2c] border border-[#1e3a5f] flex items-center justify-center p-2 relative overflow-hidden group-hover:border-[#38bdf8]/60 transition-colors shadow-inner`}>
          {/* Official WordPress 'W' circular logo */}
          <svg viewBox="0 0 40 40" fill="none" className="w-full h-full drop-shadow">
            <circle cx="20" cy="20" r="17" stroke="#38bdf8" strokeWidth="2.5" />
            <path d="M8 20C8 25.2 11.4 29.6 16.1 31.2L10.3 15.3C8.8 16.7 8 18.3 8 20Z" fill="#38bdf8" opacity="0.9" />
            <path d="M20 8C17.8 8 15.7 8.6 13.9 9.7L21.3 30.1C21.4 30.4 21.7 30.5 21.9 30.3L26.9 15.9C27.4 14.6 27.6 13.6 27.6 12.8C27.6 10.9 26.3 9.4 24.5 9.4C24.3 9.4 23.9 9.4 23.6 9.5V8.5L28.8 8C28.8 8 29.5 8 29.9 8.6C29.6 9.4 28.9 10.4 28.4 11.5L23.4 25.9L20.2 16.2C20.9 16.2 21.7 16.1 21.7 15.1C21.7 14.2 20.8 14.1 20 14.1H18.8V14.8C19.7 14.9 20.2 15.4 20.5 16.3L15.9 29.6C18.4 30.9 21.3 31.2 23.9 30.4L31.7 15.1C31.9 14.7 32 14.2 32 13.7C32 10.5 29.5 8 20 8Z" fill="#ffffff" />
            <path d="M29.7 20C29.7 23.4 28.1 26.5 25.6 28.5L30.8 13.3C31.5 15.3 31.9 17.5 31.9 20" fill="#38bdf8" opacity="0.9" />
          </svg>
        </div>
      );
  }
};
