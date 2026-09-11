import React from 'react';
import { ViewStateMode, DisplayFrameMode } from '../types';
import { Layers, Monitor, Globe, Sparkles, Sliders, MessageCircle, Play } from 'lucide-react';

interface StateSelectorProps {
  viewState: ViewStateMode;
  onSelectState: (state: ViewStateMode) => void;
  frameMode: DisplayFrameMode;
  onToggleFrameMode: () => void;
}

export const StateSelector: React.FC<StateSelectorProps> = ({
  viewState,
  onSelectState,
  frameMode,
  onToggleFrameMode,
}) => {
  return (
    <aside
      aria-label="Scene Mode and Layout Controls"
      className="sticky top-0 sm:top-2 z-50 max-w-5xl mx-auto px-3 py-2 my-2 rounded-2xl bg-[#0b1326]/95 backdrop-blur-md border border-[#2d3449] card-shadow-base flex flex-wrap items-center justify-between gap-3"
    >
      {/* State Switcher Buttons */}
      <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
        <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-400 mr-1">
          <Layers className="w-3.5 h-3.5 text-[#f97316]" />
          <span>Prompt State:</span>
        </span>

        {/* State 1: Base Web Interface */}
        <button
          id="btn-state1"
          onClick={() => onSelectState('state1_base')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            viewState === 'state1_base'
              ? 'bg-[#f97316] text-white shadow-md shadow-[#f97316]/30 font-bold'
              : 'bg-[#171f33] text-slate-300 hover:text-white hover:bg-[#222a3d]'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span>Part 1: Base State</span>
        </button>

        {/* State 2: Mid-Motion Transition */}
        <button
          id="btn-state2"
          onClick={() => onSelectState('state2_transition')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            viewState === 'state2_transition'
              ? 'bg-[#f97316] text-white shadow-md shadow-[#f97316]/30 font-bold'
              : 'bg-[#171f33] text-slate-300 hover:text-white hover:bg-[#222a3d]'
          }`}
        >
          <Sliders className="w-3 h-3" />
          <span>Part 2: Slide Transition</span>
        </button>

        {/* State 3: WhatsApp Active Hover State */}
        <button
          id="btn-state3"
          onClick={() => onSelectState('state3_whatsapp')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            viewState === 'state3_whatsapp'
              ? 'bg-[#25D366] text-white shadow-md shadow-[#25D366]/30 font-bold'
              : 'bg-[#171f33] text-slate-300 hover:text-white hover:bg-[#222a3d]'
          }`}
        >
          <MessageCircle className="w-3 h-3 fill-current" />
          <span>Part 3: WhatsApp Hover</span>
        </button>

        {/* Live Interactive Mode */}
        <button
          id="btn-state-live"
          onClick={() => onSelectState('live_interactive')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            viewState === 'live_interactive'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-bold'
              : 'bg-[#171f33] text-slate-300 hover:text-white hover:bg-[#222a3d]'
          }`}
        >
          <Play className="w-3 h-3 fill-current" />
          <span>Live Interactive</span>
        </button>
      </div>

      {/* Frame Mode Toggle (Monitor on Desk vs Full Web View) */}
      <div className="flex items-center gap-2">
        <button
          id="btn-toggle-frame"
          onClick={onToggleFrameMode}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#131b2e] border border-[#2d3449] hover:border-[#f97316]/50 text-slate-200 hover:text-white transition-all cursor-pointer"
          title="Toggle between Desk Monitor Mockup and Full-Screen Web View"
        >
          {frameMode === 'monitor_desk' ? (
            <>
              <Globe className="w-3.5 h-3.5 text-[#ffb690]" />
              <span className="hidden sm:inline">Switch to</span> Full Web View
            </>
          ) : (
            <>
              <Monitor className="w-3.5 h-3.5 text-[#ffb690]" />
              <span className="hidden sm:inline">Switch to</span> Desk Monitor Mockup
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
