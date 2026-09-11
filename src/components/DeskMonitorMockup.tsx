import React from 'react';

interface DeskMonitorMockupProps {
  children: React.ReactNode;
}

export const DeskMonitorMockup: React.FC<DeskMonitorMockupProps> = ({ children }) => {
  return (
    <div className="relative w-full min-h-screen bg-[#070b14] py-8 sm:py-12 px-2 sm:px-6 flex flex-col items-center justify-center overflow-x-hidden">
      {/* Ambient background studio lighting glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-[#f97316]/10 via-[#172554]/25 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Modern Desktop Monitor Setup Frame */}
      <div className="relative w-full max-w-[1440px] flex flex-col items-center">
        {/* Monitor Frame */}
        <div className="relative w-full rounded-2xl bg-[#111827] p-2.5 sm:p-3.5 shadow-[0_35px_100px_-15px_rgba(0,0,0,0.95)] border border-[#374151]/80 ring-1 ring-white/10">
          {/* Top Bezel Webcam & Sensor */}
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
            <div className="w-2 h-2 rounded-full bg-[#030712] border border-[#374151] flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-[#1e40af]" />
            </div>
            <div className="w-1 h-1 rounded-full bg-[#10b981]/70" />
          </div>

          {/* Monitor Screen Glass (Houses the Web Interface) */}
          <div className="relative w-full rounded-xl overflow-hidden bg-[#0b1326] border border-[#1f2937] shadow-inner">
            {children}
          </div>

          {/* Monitor Bottom Bezel with UTAMU Brand Badge */}
          <div className="mt-2 flex items-center justify-between px-4 text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
              <span className="font-semibold text-slate-300">UTAMU TECH DISPLAY • PRO 4K</span>
            </span>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">144Hz HDR</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Monitor Neck / Ergonomic Stand */}
        <div className="w-24 sm:w-28 h-12 sm:h-16 bg-gradient-to-b from-[#1f2937] to-[#111827] shadow-2xl border-x border-[#374151]/40 flex items-center justify-center relative">
          <div className="w-5 h-8 rounded bg-[#030712]/70 border border-slate-700/50" />
        </div>

        {/* Monitor Base Plate (Metallic Dark Aluminum Stand) */}
        <div className="w-64 sm:w-80 h-4 bg-gradient-to-r from-[#1e293b] via-[#334155] to-[#1e293b] rounded-t-xl border-t border-white/20 shadow-[0_10px_20px_rgba(0,0,0,0.8)] relative z-10" />

        {/* Wooden Desk Surface */}
        <div className="w-[104%] -mt-1 pt-6 pb-12 px-4 sm:px-12 bg-gradient-to-b from-[#2b1810] via-[#20120b] to-[#160c07] rounded-3xl border-t-2 border-[#5c3a21] shadow-[inset_0_2px_10px_rgba(255,255,255,0.05),0_30px_60px_rgba(0,0,0,0.9)] flex flex-col items-center">
          {/* Desk Mat with Stitched Border */}
          <div className="w-full max-w-4xl p-4 sm:p-6 rounded-2xl bg-[#0d131f]/90 border border-white/5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Low Profile Developer Keyboard */}
            <div className="w-full md:w-[68%] p-3 rounded-xl bg-[#1e293b]/90 border border-[#334155] shadow-inner flex flex-col gap-1.5">
              <div className="flex justify-between items-center px-2 pb-1 border-b border-white/5 text-[9px] font-mono text-slate-400">
                <span>MECHANICAL TKL 80%</span>
                <span className="text-[#f97316]">RGB ACTIVE</span>
              </div>
              {/* Keyboard Key Rows */}
              <div className="space-y-1">
                <div className="flex gap-1">
                  {['ESC', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'].map((k) => (
                    <div key={k} className="flex-1 h-4 bg-[#0f172a] rounded text-[8px] text-slate-400 flex items-center justify-center font-mono border border-white/5 shadow-sm">
                      {k}
                    </div>
                  ))}
                </div>
                <div className="flex gap-1">
                  {['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'BACK'].map((k) => (
                    <div key={k} className="flex-1 h-5 bg-[#0f172a] rounded text-[8px] text-slate-300 flex items-center justify-center font-mono border border-white/5 shadow-sm">
                      {k}
                    </div>
                  ))}
                </div>
                <div className="flex gap-1">
                  <div className="w-8 h-5 bg-[#0f172a] rounded text-[8px] text-slate-400 flex items-center justify-center font-mono">TAB</div>
                  {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'].map((k) => (
                    <div key={k} className="flex-1 h-5 bg-[#172033] rounded text-[9px] text-slate-200 flex items-center justify-center font-mono border border-[#f97316]/20">
                      {k}
                    </div>
                  ))}
                  <div className="w-10 h-5 bg-[#0f172a] rounded text-[8px] text-slate-400 flex items-center justify-center font-mono">ENTER</div>
                </div>
                <div className="flex gap-1">
                  <div className="w-12 h-5 bg-[#0f172a] rounded text-[8px] text-slate-400 flex items-center justify-center font-mono">SHIFT</div>
                  <div className="w-10 h-5 bg-[#0f172a] rounded text-[8px] text-slate-400 flex items-center justify-center font-mono">CTRL</div>
                  <div className="flex-1 h-5 bg-[#172033] rounded text-[8px] text-slate-400 flex items-center justify-center font-mono border border-white/5">
                    SPACEBAR
                  </div>
                  <div className="w-10 h-5 bg-[#0f172a] rounded text-[8px] text-slate-400 flex items-center justify-center font-mono">ALT</div>
                  <div className="w-10 h-5 bg-[#f97316]/80 text-white rounded text-[8px] flex items-center justify-center font-mono font-bold">FN</div>
                </div>
              </div>
            </div>

            {/* Ergonomic Wireless Mouse */}
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-26 rounded-3xl bg-gradient-to-b from-[#1e293b] via-[#0f172a] to-[#020617] border border-[#334155] shadow-xl p-1 flex flex-col items-center justify-between">
                <div className="w-full flex justify-between gap-1 pt-1 px-1">
                  <div className="flex-1 h-8 rounded-tl-xl border-r border-slate-700/60" />
                  {/* Mouse scroll wheel */}
                  <div className="w-2.5 h-6 rounded-full bg-[#334155] border border-[#f97316] shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
                  <div className="flex-1 h-8 rounded-tr-xl border-l border-slate-700/60" />
                </div>
                <div className="pb-2">
                  <span className="text-[7px] font-mono text-slate-400 font-bold tracking-widest">UTAMU</span>
                </div>
              </div>

              {/* Wooden Desk Accent / Notebook */}
              <div className="hidden sm:block text-xs font-mono text-slate-400 space-y-1">
                <div className="text-[11px] text-[#ffb690] font-bold">UTAMU Desk Scene</div>
                <div className="text-[10px] text-slate-400">Part 1/2/3 Environment Mockup</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
