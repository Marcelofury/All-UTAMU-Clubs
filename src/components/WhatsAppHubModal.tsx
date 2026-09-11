import React, { useState } from 'react';
import { Club } from '../types';
import { ClubLogo } from './ClubLogo';
import { X, MessageCircle, Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react';

interface WhatsAppHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  clubs: Club[];
}

export const WhatsAppHubModal: React.FC<WhatsAppHubModalProps> = ({ isOpen, onClose, clubs }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (club: Club) => {
    navigator.clipboard.writeText(club.whatsappLink);
    setCopiedId(club.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#131b2e] border border-[#2d3449] card-shadow-active overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#0e2a22] to-[#131b2e] border-b border-[#222a3d] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/30">
              <MessageCircle className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                UTAMU Tech Clubs WhatsApp Directory
              </h3>
              <p className="text-xs text-emerald-300">
                Official verified community communication channels
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#0b1326]/60 hover:bg-[#222a3d] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Clubs */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="flex items-center gap-2 p-3 rounded-xl bg-[#0b1326] border border-[#222a3d] text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              All groups are moderated by official club leads under the UTAMU Student Code of Conduct.
            </span>
          </div>

          <div className="space-y-3">
            {clubs.map((club) => (
              <div
                key={club.id}
                className="p-4 rounded-xl bg-[#0e172a] border border-[#222a3d] hover:border-[#25D366]/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <ClubLogo type={club.logoType} size="sm" />
                  <div>
                    <h4 className="text-sm font-bold text-white">{club.name}</h4>
                    <p className="text-xs text-slate-400">Lead: {club.lead}</p>
                    <span className="text-[11px] font-mono text-emerald-400 select-all block mt-0.5">
                      {club.whatsappDisplayUrl}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => handleCopy(club)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1e293b] hover:bg-[#2d3a4f] text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                  >
                    {copiedId === club.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  <a
                    href={club.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-xs font-bold text-white transition-colors shadow-sm cursor-pointer"
                  >
                    <span>Join Group</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
