import React, { useState } from 'react';
import { Club } from '../types';
import { ClubLogo } from './ClubLogo';
import { X, ExternalLink, Copy, Check, MessageCircle, Calendar, MapPin, Users, BookOpen, Sparkles, QrCode } from 'lucide-react';

interface ClubDetailModalProps {
  club: Club | null;
  onClose: () => void;
}

export const ClubDetailModal: React.FC<ClubDetailModalProps> = ({ club, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  if (!club) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(club.whatsappLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      id="club-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#131b2e] border border-[#2d3449] card-shadow-active overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-br from-[#171f33] via-[#131b2e] to-[#0b1326] border-b border-[#222a3d]">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-[#0b1326]/60 hover:bg-[#222a3d] text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4 sm:gap-5 pr-8">
            <ClubLogo type={club.logoType} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#222a3d] text-[#ffb690] border border-[#584237]/60">
                  {club.category}
                </span>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Active Community
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {club.name}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Universal Technology and Management University
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              About The Club
            </h4>
            <p className="text-base text-slate-200 leading-relaxed">
              {club.description}
            </p>
          </div>

          {/* Leaders & Logistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#0b1326] border border-[#222a3d]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-1.5">
                <Users className="w-4 h-4 text-[#ffb690]" />
                <span>Leadership</span>
              </div>
              <p className="text-sm font-bold text-white">{club.lead}</p>
              {club.coLead && (
                <p className="text-xs text-slate-400 mt-0.5">Co-lead: {club.coLead}</p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[#0b1326] border border-[#222a3d]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400 mb-1.5">
                <Calendar className="w-4 h-4 text-[#ffb690]" />
                <span>Schedule & Format</span>
              </div>
              <p className="text-sm font-bold text-white">{club.meetingSchedule}</p>
              <p className="text-xs text-slate-400 mt-0.5">{club.meetingFormat}</p>
            </div>
          </div>

          {/* Curriculum Highlights */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              <BookOpen className="w-4 h-4 text-[#ffb690]" />
              <span>Key Areas & Curriculum</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {club.curriculumHighlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#0e172a] border border-[#1e293b] text-xs text-slate-200"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#f97316] shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Event */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#171f33] to-[#0e1d2c] border border-[#f97316]/30">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#ffb690]">
              Next Major Event
            </span>
            <p className="text-sm font-bold text-white mt-1">{club.upcomingEvent}</p>
          </div>

          {/* WhatsApp Group Invitation Box */}
          <div className="p-5 rounded-2xl bg-[#0e2a22]/70 border border-[#25D366]/40 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#25D366] text-white flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Join Official Club WhatsApp</h4>
                  <p className="text-xs text-emerald-300">Direct announcements, meeting links, & discussions</p>
                </div>
              </div>
              <button
                onClick={() => setShowQr(!showQr)}
                className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>{showQr ? 'Hide QR' : 'Show QR'}</span>
              </button>
            </div>

            {/* Link Container */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#061712] border border-[#25D366]/30 text-xs font-mono text-emerald-300">
              <span className="truncate select-all">{club.whatsappDisplayUrl}</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#13382c] hover:bg-[#1a4a3b] text-white transition-colors cursor-pointer text-xs ml-2 shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* QR Code view */}
            {showQr && (
              <div className="p-4 rounded-xl bg-white flex flex-col items-center justify-center text-center space-y-2 max-w-[220px] mx-auto">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(club.whatsappLink)}`}
                  alt="WhatsApp QR Code"
                  className="w-36 h-36"
                />
                <span className="text-[10px] font-sans text-slate-800 font-semibold">
                  Scan with WhatsApp Camera
                </span>
              </div>
            )}

            <a
              href={club.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all shadow-lg shadow-[#25D366]/30 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Open in WhatsApp</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
