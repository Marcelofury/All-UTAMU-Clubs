import React from 'react';
import { Home, Users, Calendar, BookOpen, MessageCircle, ExternalLink, Shield, Mail, Code } from 'lucide-react';

interface FooterProps {
  onClubsClick: () => void;
  onEventsClick: () => void;
  onWhatsAppClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onClubsClick,
  onEventsClick,
  onWhatsAppClick,
}) => {
  return (
    <footer className="w-full bg-[#060e20] border-t border-[#222a3d] pt-12 pb-24 md:pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand & Mission Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#1b253b]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f97316] to-[#ea580c] flex items-center justify-center text-white shadow-md">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <div>
              <div className="text-lg font-bold text-white tracking-tight flex items-center">
                <span>UTAMU Tech Clubs Hub</span>
                <span className="text-[#f97316]">.</span>
              </div>
              <p className="text-xs text-slate-400">
                Empowering student engineers, innovators, and creators.
              </p>
            </div>
          </div>

          {/* Quick CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={onWhatsAppClick}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all cursor-pointer shadow-md shadow-[#25D366]/20"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>Connect on WhatsApp</span>
            </button>
            <button
              onClick={onClubsClick}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#171f33] hover:bg-[#222a3d] border border-[#2d3449] transition-all cursor-pointer"
            >
              <span>Explore All 5 Clubs</span>
            </button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-xs">
          <div>
            <span className="font-mono uppercase tracking-wider text-slate-300 font-bold mb-3 block">
              Communities
            </span>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={onClubsClick} className="hover:text-white transition-colors cursor-pointer">GDG UTAMU</button></li>
              <li><button onClick={onClubsClick} className="hover:text-white transition-colors cursor-pointer">UTAMU Innovation Club</button></li>
              <li><button onClick={onClubsClick} className="hover:text-white transition-colors cursor-pointer">IndabaX UTAMU</button></li>
              <li><button onClick={onClubsClick} className="hover:text-white transition-colors cursor-pointer">Black Python Devs</button></li>
              <li><button onClick={onClubsClick} className="hover:text-white transition-colors cursor-pointer">WordPress UTAMU</button></li>
            </ul>
          </div>

          <div>
            <span className="font-mono uppercase tracking-wider text-slate-300 font-bold mb-3 block">
              Programs
            </span>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#workshops" className="hover:text-white transition-colors">Code Clinics</a></li>
              <li><a href="#hackathons" className="hover:text-white transition-colors">Solution Challenge</a></li>
              <li><a href="#mentorship" className="hover:text-white transition-colors">Peer Mentorship</a></li>
              <li><a href="#incubator" className="hover:text-white transition-colors">Venture Sandbox</a></li>
            </ul>
          </div>

          <div>
            <span className="font-mono uppercase tracking-wider text-slate-300 font-bold mb-3 block">
              Resources
            </span>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#portal" className="hover:text-white transition-colors">Mentorship Portal</a></li>
              <li><a href="#github" className="hover:text-white transition-colors">UTAMU GitHub Org</a></li>
              <li><a href="#docs" className="hover:text-white transition-colors">Club Constitution</a></li>
              <li><a href="#sandbox" className="hover:text-white transition-colors">Computer Labs Access</a></li>
            </ul>
          </div>

          <div>
            <span className="font-mono uppercase tracking-wider text-slate-300 font-bold mb-3 block">
              Governance
            </span>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#conduct" className="hover:text-white transition-colors">Code of Conduct</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#dean" className="hover:text-white transition-colors">Dean of Students</a></li>
              <li><a href="#elections" className="hover:text-white transition-colors">Executive Committee</a></li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <span className="font-mono uppercase tracking-wider text-slate-300 font-bold mb-3 block">
              Campus Location
            </span>
            <p className="text-slate-400 leading-relaxed">
              Universal Technology and Management University (UTAMU)<br />
              Plot 6 & 8, EOME Building, Bugolobi / Kiswa Campus<br />
              Kampala, Uganda
            </p>
          </div>
        </div>

        {/* Bottom Legal & Credits */}
        <div className="pt-6 border-t border-[#1b253b] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2025 UTAMU Tech Clubs Hub. Universal Technology and Management University.</p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <a href="#privacy" className="hover:text-white">Privacy Policy</a>
            <span>•</span>
            <a href="#conduct" className="hover:text-white">Code of Conduct</a>
            <span>•</span>
            <a href="#mentorship" className="hover:text-white">Mentorship Portal</a>
            <span>•</span>
            <a href="#github" className="hover:text-white">API & Git Hub</a>
            <span>•</span>
            <a href="#dean" className="hover:text-white">Contact Dean of Students</a>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar (as displayed in screenshot) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0b1326]/95 backdrop-blur-lg border-t border-[#222a3d] px-6 py-2.5 flex items-center justify-between text-[11px] font-medium text-slate-400">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-center gap-1 hover:text-[#ffb690] text-[#ffb690]"
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </button>
        <button
          onClick={onClubsClick}
          className="flex flex-col items-center gap-1 hover:text-[#ffb690]"
        >
          <Users className="w-5 h-5" />
          <span>Clubs</span>
        </button>
        <button
          onClick={onEventsClick}
          className="flex flex-col items-center gap-1 hover:text-[#ffb690]"
        >
          <Calendar className="w-5 h-5" />
          <span>Events</span>
        </button>
        <button
          onClick={onWhatsAppClick}
          className="flex flex-col items-center gap-1 hover:text-[#25D366] text-[#25D366]"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span>WhatsApp</span>
        </button>
      </div>
    </footer>
  );
};
