/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { CLUBS_DATA } from './data/clubs';
import { HERO_SLIDES } from './data/slides';
import { Club, ViewStateMode, DisplayFrameMode } from './types';
import { Header } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import { ClubCard } from './components/ClubCard';
import { ClubDetailModal } from './components/ClubDetailModal';
import { WhatsAppHubModal } from './components/WhatsAppHubModal';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { StateSelector } from './components/StateSelector';
import { DeskMonitorMockup } from './components/DeskMonitorMockup';
import { Search, Sparkles, Network, MousePointer2 } from 'lucide-react';

export default function App() {
  const [viewState, setViewState] = useState<ViewStateMode>('state1_base');
  const [frameMode, setFrameMode] = useState<DisplayFrameMode>('web');
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const [isWhatsAppHubOpen, setIsWhatsAppHubOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'SOFTWARE DEV', 'INNOVATION', 'AI & DATA', 'WEB DEV'];

  // Filter clubs by category and search query
  const filteredClubs = useMemo(() => {
    return CLUBS_DATA.filter((club) => {
      const matchesCategory =
        selectedCategory === 'ALL' || club.category === selectedCategory;
      const matchesSearch =
        club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        club.lead.toLowerCase().includes(searchQuery.toLowerCase()) ||
        club.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        club.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const scrollToCommunities = () => {
    const el = document.getElementById('communities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToEvents = () => {
    const el = document.getElementById('events');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Main Web Application Content
  const WebAppContent = (
    <div className="w-full min-h-screen bg-[#0b1326] text-[#dae2fd] flex flex-col font-sans selection:bg-[#f97316] selection:text-white">
      {/* Top Header */}
      <Header
        onClubsClick={scrollToCommunities}
        onEventsClick={scrollToEvents}
        onWhatsAppHubClick={() => setIsWhatsAppHubOpen(true)}
      />

      {/* Hero Section Slideshow (Supports State 1, State 2 Transition, State 3, and Live mode) */}
      <HeroSlideshow
        slides={HERO_SLIDES}
        viewState={viewState}
        onDiscoverClick={scrollToCommunities}
      />

      {/* Clubs Directory Section */}
      <main id="communities" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131b2e] border border-[#2d3449] text-xs font-mono text-[#ffb690] uppercase tracking-wider mb-3">
            <Network className="w-3.5 h-3.5 text-[#f97316]" />
            <span>ECOSYSTEM DIRECTORY</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Our Tech Communities
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Join a student-led organization to build projects, compete in hackathons, and accelerate your career.
          </p>

          {/* Prompt State 1 & State 3 context visual callouts */}
          {viewState === 'state1_base' && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#171f33]/80 border border-[#2d3449] text-xs text-slate-300">
              <MousePointer2 className="w-3.5 h-3.5 text-[#f97316]" />
              <span>
                <strong>Part 1 (State 1) Active:</strong> Base cards with soft box shadow. Hover any card (or inspect GDG card) to elevate.
              </span>
            </div>
          )}

          {viewState === 'state3_whatsapp' && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#0e2a22] border border-[#25D366]/40 text-xs text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>
                <strong>Part 3 (State 3) Active:</strong> All 5 club cards elevated with deeper shadows & WhatsApp direct links displayed!
              </span>
            </div>
          )}
        </div>

        {/* Search & Category Filter Pills */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clubs by name, technology, or lead..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#131b2e] border border-[#2d3449] text-white placeholder-slate-400 focus:outline-none focus:border-[#f97316] focus:ring-1 focus:ring-[#f97316] transition-all text-sm card-shadow-base"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#f97316] text-white shadow-md shadow-[#f97316]/30'
                    : 'bg-[#171f33] text-slate-300 hover:text-white hover:bg-[#222a3d] border border-[#2d3449]'
                }`}
              >
                {cat === 'ALL' ? 'ALL CLUBS' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* The 5 Club Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredClubs.map((club, idx) => (
            <ClubCard
              key={club.id}
              club={club}
              index={idx}
              viewState={viewState}
              onSelectClub={(c) => setSelectedClub(c)}
              // In state 1, simulate hover on the GDG card as requested in prompt Part 1
              isSimulatedHover={viewState === 'state1_base' && club.id === 'gdg-utamu'}
            />
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <p>No clubs match your query "{searchQuery}".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
              }}
              className="mt-3 text-xs text-[#f97316] hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </main>

      {/* Events & Hackathons Section */}
      <EventsSection />

      {/* Footer */}
      <Footer
        onClubsClick={scrollToCommunities}
        onEventsClick={scrollToEvents}
        onWhatsAppClick={() => setIsWhatsAppHubOpen(true)}
      />

      {/* Club Details Modal */}
      <ClubDetailModal
        club={selectedClub}
        onClose={() => setSelectedClub(null)}
      />

      {/* WhatsApp Hub Directory Modal */}
      <WhatsAppHubModal
        isOpen={isWhatsAppHubOpen}
        onClose={() => setIsWhatsAppHubOpen(false)}
        clubs={CLUBS_DATA}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#070b14]">
      {/* Top Floating Prompt State Selector Bar */}
      <StateSelector
        viewState={viewState}
        onSelectState={(st) => setViewState(st)}
        frameMode={frameMode}
        onToggleFrameMode={() =>
          setFrameMode(frameMode === 'web' ? 'monitor_desk' : 'web')
        }
      />

      {/* Render either in photorealistic Desktop Monitor on Desk setup OR direct Web View */}
      {frameMode === 'monitor_desk' ? (
        <DeskMonitorMockup>{WebAppContent}</DeskMonitorMockup>
      ) : (
        WebAppContent
      )}
    </div>
  );
}
