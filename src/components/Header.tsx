import React, { useState } from 'react';
import { Menu, X, Users, Calendar, Sparkles, MessageCircle, ExternalLink } from 'lucide-react';

interface HeaderProps {
  onClubsClick: () => void;
  onEventsClick: () => void;
  onWhatsAppHubClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onClubsClick,
  onEventsClick,
  onWhatsAppHubClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b1326]/95 backdrop-blur-md border-b border-[#222a3d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f97316] to-[#ea580c] flex items-center justify-center p-2 text-white shadow-lg shadow-[#f97316]/20">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center text-lg md:text-xl font-bold tracking-tight text-white">
                  <span>UTAMU Clubs Hub</span>
                  <span className="text-[#f97316] text-xl leading-none">.</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 -mt-0.5">
                  Universal Tech & Mgmt Univ
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={onClubsClick}
              className="text-sm font-medium text-slate-200 hover:text-[#ffb690] transition-colors cursor-pointer"
            >
              Clubs Directory
            </button>
            <button
              onClick={onEventsClick}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Events & Hackathons
            </button>
            <a
              href="#about"
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              About Campus
            </a>
            <a
              href="#guidelines"
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              Code of Conduct
            </a>
          </nav>

          {/* Right Action: WhatsApp Directory & Contact */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onWhatsAppHubClick}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all shadow-md shadow-[#25D366]/20 cursor-pointer active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Directory</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#171f33]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e172a] border-b border-[#222a3d] px-4 pt-3 pb-5 space-y-3">
          <button
            onClick={() => {
              onClubsClick();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-[#171f33]"
          >
            Clubs Directory
          </button>
          <button
            onClick={() => {
              onEventsClick();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-[#171f33]"
          >
            Events & Hackathons
          </button>
          <button
            onClick={() => {
              onWhatsAppHubClick();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-[#25D366]"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Join WhatsApp Groups</span>
          </button>
        </div>
      )}
    </header>
  );
};
