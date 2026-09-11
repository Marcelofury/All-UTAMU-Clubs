import React, { useState } from 'react';
import { Club, ViewStateMode } from '../types';
import { ClubLogo } from './ClubLogo';
import { ExternalLink, Copy, Check, User, Clock, ArrowRight, MessageCircle } from 'lucide-react';

interface ClubCardProps {
  club: Club;
  index: number;
  viewState: ViewStateMode;
  onSelectClub: (club: Club) => void;
  isSimulatedHover?: boolean;
}

export const ClubCard: React.FC<ClubCardProps> = ({
  club,
  index,
  viewState,
  onSelectClub,
  isSimulatedHover = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  // Card is in elevated/active state if:
  // - Explicitly in State 3 (Part 3 requirement: all five cards are active/hovered with WhatsApp buttons)
  // - Mouse is hovering this card
  // - Or isSimulatedHover (State 1 GDG card hover simulation)
  const isCardActive = viewState === 'state3_whatsapp' || isHovered || isSimulatedHover;

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(club.whatsappLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(club.whatsappLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      id={`club-card-${club.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 ${
        isCardActive
          ? 'bg-[#171f33] card-shadow-active -translate-y-2 border border-[#f97316]/50'
          : 'bg-[#131b2e] card-shadow-base hover:-translate-y-1.5 border border-[#2d3449]/60'
      }`}
    >
      {/* Decorative top accent line */}
      <div
        className={`absolute top-0 left-6 right-6 h-1 rounded-t-full transition-opacity duration-300 ${
          isCardActive ? 'bg-gradient-to-r from-[#f97316] via-[#25D366] to-[#4285F4] opacity-100' : 'bg-[#2d3449] opacity-40'
        }`}
      />

      <div>
        {/* Top bar: Category Badge + Logo */}
        <div className="flex items-start justify-between gap-3 mb-4 mt-1">
          <div className="flex items-center gap-3">
            <ClubLogo type={club.logoType} size="md" />
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#222a3d] text-[#ffb690] border border-[#584237]/60">
                {club.category}
              </span>
              <h3 className="text-lg font-bold text-white tracking-tight mt-1 group-hover:text-[#ffb690] transition-colors leading-snug">
                {club.name}
              </h3>
            </div>
          </div>
          <span className="text-xs font-mono text-slate-400 bg-[#0b1326] px-2 py-1 rounded border border-[#222a3d]">
            0{index + 1}
          </span>
        </div>

        {/* Lead Details */}
        <div className="flex items-center gap-2 mb-3 text-sm text-slate-300 bg-[#0e172a]/60 px-3 py-1.5 rounded-lg border border-[#222a3d]">
          <User className="w-4 h-4 text-[#ffb690] shrink-0" />
          <div className="truncate">
            <span className="text-slate-400 text-xs">Lead: </span>
            <span className="font-semibold text-slate-100">{club.lead}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-300 leading-relaxed mb-4 min-h-[42px]">
          {club.description}
        </p>

        {/* Meeting schedule info */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
          <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span className="truncate">{club.meetingSchedule}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {club.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-[#1f293d] text-slate-300 border border-[#2e3b54]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons Section */}
      <div className="pt-3 border-t border-[#222a3d]/80">
        {!isCardActive ? (
          /* State 1 / Inactive State: Single Orange 'View Details' Button */
          <button
            id={`btn-view-details-${club.id}`}
            onClick={() => onSelectClub(club)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#f97316] hover:bg-[#ea580c] active:scale-[0.98] transition-all shadow-md shadow-[#f97316]/20 cursor-pointer"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          /* State 3 / Active Hover State: Two buttons side-by-side with WhatsApp link displayed */
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {/* Orange View Details Button */}
              <button
                id={`btn-active-view-${club.id}`}
                onClick={() => onSelectClub(club)}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#f97316] hover:bg-[#ea580c] active:scale-[0.98] transition-all shadow-sm cursor-pointer truncate"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>

              {/* Bright Green WhatsApp Button */}
              <button
                id={`btn-whatsapp-${club.id}`}
                onClick={handleWhatsAppClick}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] active:scale-[0.98] transition-all shadow-sm shadow-[#25D366]/30 cursor-pointer truncate"
                title={`Join ${club.name} WhatsApp Group`}
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0 fill-current" />
                <span className="truncate">WhatsApp</span>
                <ExternalLink className="w-3 h-3 shrink-0 opacity-80" />
              </button>
            </div>

            {/* Visible Club WhatsApp Link Display (as explicitly specified in prompt) */}
            <div className="flex items-center justify-between gap-1 px-2.5 py-1.5 rounded-lg bg-[#0b1326] border border-[#25D366]/40 text-[11px] font-mono text-[#4edea3]">
              <div className="flex items-center gap-1.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse shrink-0" />
                <span className="truncate select-all" title={club.whatsappDisplayUrl}>
                  {club.whatsappDisplayUrl}
                </span>
              </div>
              <button
                onClick={handleCopyLink}
                className="shrink-0 p-1 hover:bg-[#1e293b] rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Copy WhatsApp invite link"
              >
                {copied ? <Check className="w-3 h-3 text-[#25D366]" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
