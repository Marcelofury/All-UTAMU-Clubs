import React from 'react';
import { Calendar, MapPin, Clock, ArrowUpRight, Sparkles } from 'lucide-react';

export const EventsSection: React.FC = () => {
  const events = [
    {
      title: 'UTAMU CodeFest 2025: Hack for Green Tech',
      club: 'UTAMU Innovation Club & GDG',
      date: 'Oct 14 - 16, 2025',
      time: '9:00 AM - 6:00 PM',
      location: 'Main Auditorium & Hybrid',
      status: 'Open for Registration',
      description: 'A 48-hour student hackathon building climate and renewable energy monitoring systems.'
    },
    {
      title: 'Deep Learning IndabaX Kampala Satellite Sprint',
      club: 'IndabaX UTAMU',
      date: 'Oct 28, 2025',
      time: '10:00 AM - 4:00 PM',
      location: 'Computer Lab 1',
      status: 'Upcoming',
      description: 'Hands-on practical training on transformer models, low-resource NLP, and PyTorch.'
    },
    {
      title: 'Building Production Microservices in Python & FastAPI',
      club: 'Black Python Devs UTAMU',
      date: 'Nov 04, 2025',
      time: '4:30 PM - 7:00 PM',
      location: 'Computer Lab 3 & Online Meet',
      status: 'Upcoming',
      description: 'Deep dive into asynchronous async/await, database connection pools, and Docker containers.'
    }
  ];

  return (
    <section id="events" className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-[#0b1326] border-t border-[#1b253b]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#171f33] border border-[#2d3449] text-xs font-mono text-[#ffb690] uppercase tracking-wider mb-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Campus Calendar</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Upcoming Tech Events & Hackathons
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            Workshops, hackathons, and technical demo days organized by UTAMU student developer communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#131b2e] border border-[#2d3449] card-shadow-base hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#f97316]/20 text-[#ffb690] border border-[#f97316]/30">
                    {event.status}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{event.club}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                  {event.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {event.description}
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#222a3d] text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#ffb690]" />
                  <span>{event.date} • {event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#ffb690]" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
