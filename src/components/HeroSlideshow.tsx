import React, { useState, useEffect } from 'react';
import { HeroSlide, ViewStateMode } from '../types';
import { ChevronLeft, ChevronRight, Play, Pause, Sparkles, ArrowRight } from 'lucide-react';

interface HeroSlideshowProps {
  slides: HeroSlide[];
  viewState: ViewStateMode;
  onDiscoverClick: () => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  slides,
  viewState,
  onDiscoverClick,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [transitionProgress, setTransitionProgress] = useState(40); // 40% split for State 2

  // In State 1: fixed on Slide 1 (Students collaborating)
  // In State 2: mid-motion transition from Slide 1 (60%) to Slide 2 (40%)
  // In State 3 & Live: slides can rotate or stay on current
  useEffect(() => {
    if (viewState === 'state1_base') {
      setCurrentSlideIndex(0);
      setIsPlaying(false);
    } else if (viewState === 'state2_transition') {
      setCurrentSlideIndex(0);
      setIsPlaying(false);
      setTransitionProgress(40);
    } else if (viewState === 'live_interactive') {
      setIsPlaying(true);
    }
  }, [viewState]);

  // Automated slideshow timer for live mode
  useEffect(() => {
    if (viewState !== 'live_interactive' || !isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, viewState, slides.length]);

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[currentSlideIndex];
  const nextSlide = slides[(currentSlideIndex + 1) % slides.length];

  return (
    <div
      id="hero-slideshow-container"
      className="relative w-full h-[460px] sm:h-[520px] md:h-[580px] lg:h-[620px] overflow-hidden bg-[#060e20]"
    >
      {/* ------------------------------------------------------------- */}
      {/* CASE 1: State 2 Mid-Motion Horizontal Fade Transition Banner  */}
      {/* ------------------------------------------------------------- */}
      {viewState === 'state2_transition' ? (
        <div className="relative w-full h-full">
          {/* Layer A (Right 60% trailing: Slide 1 - students collaborating) */}
          <div className="absolute inset-0 z-10 overflow-hidden">
            <img
              src={slides[0].image}
              alt={slides[0].alt}
              className="w-full h-full object-cover object-center filter brightness-[0.72] contrast-[1.08]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1326] via-[#0b1326]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#060e20]/50 to-[#0b1326]/80" />
          </div>

          {/* Layer B (Left 40% incoming: Slide 2 - student presenting code on projector screen) */}
          <div
            className="absolute inset-y-0 left-0 z-20 overflow-hidden border-r-2 border-[#f97316]/80 shadow-[10px_0_30px_rgba(249,115,22,0.5)] transition-all duration-200"
            style={{ width: `${transitionProgress}%` }}
          >
            {/* Unclipped image pinned to original width so it doesn't squish */}
            <div className="w-[100vw] max-w-[1920px] h-full relative">
              <img
                src={slides[1].image}
                alt={slides[1].alt}
                className="w-full h-full object-cover object-left filter brightness-[0.78] contrast-[1.1]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1326] via-[#0b1326]/30 to-transparent" />
              <div className="absolute inset-0 bg-[#060e20]/20" />
            </div>

            {/* Visual seam indicator label */}
            <div className="absolute top-24 right-3 px-2 py-1 rounded bg-[#f97316] text-white text-[10px] font-mono font-bold tracking-widest uppercase shadow-md flex items-center gap-1">
              <span>Transition 40%</span>
            </div>
          </div>

          {/* Shifting Text Overlay during mid-motion with slight motion blur & opacity shift */}
          <div className="relative z-30 h-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131b2e]/90 backdrop-blur-md border border-[#f97316]/50 text-[#ffb690] text-xs font-semibold tracking-wider uppercase mb-5 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-[#f97316]" />
              <span>ACTIVE HORIZONTAL SLIDE TRANSITION (MID-MOTION)</span>
            </div>

            {/* Shifting Title (with slight horizontal shift & blur as requested in Part 2) */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight max-w-4xl leading-[1.15] mb-5 transform translate-x-3 opacity-90 filter blur-[0.4px] transition-all">
              Empowering Innovation & Collaboration at{' '}
              <span className="text-[#f97316] drop-shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                UTAMU
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-200/90 max-w-2xl leading-relaxed mb-8 transform translate-x-2 opacity-85">
              Welcome to the unified portal for Universal Technology and Management University's tech and development communities.
            </p>

            <div className="flex items-center gap-4">
              <button
                onClick={onDiscoverClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white bg-[#f97316] hover:bg-[#ea580c] shadow-lg shadow-[#f97316]/40 cursor-pointer transition-transform hover:scale-105"
              >
                <span>Discover Clubs</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive transition progress slider */}
            <div className="mt-8 flex items-center gap-3 bg-[#0b1326]/80 backdrop-blur px-4 py-2 rounded-full border border-white/10 text-xs text-slate-300">
              <span className="font-mono text-amber-400">Slide 1 (60%)</span>
              <input
                type="range"
                min="5"
                max="95"
                value={transitionProgress}
                onChange={(e) => setTransitionProgress(Number(e.target.value))}
                className="w-36 accent-[#f97316] cursor-pointer"
              />
              <span className="font-mono text-cyan-400">Slide 2 ({transitionProgress}%)</span>
            </div>
          </div>
        </div>
      ) : (
        /* ------------------------------------------------------------- */
        /* CASE 2: Standard Slide Image Presentation (States 1, 3 & Live)*/
        /* ------------------------------------------------------------- */
        <div className="relative w-full h-full">
          {/* Active Background Image */}
          <div className="absolute inset-0 transition-opacity duration-700">
            <img
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.alt}
              className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.06]"
              referrerPolicy="no-referrer"
            />
            {/* Smooth Vignette and Dark Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1326] via-[#0b1326]/50 to-[#060e20]/60" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b1326]/80 via-transparent to-[#0b1326]/80" />
          </div>

          {/* Centered Hero Content */}
          <div className="relative z-20 h-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#131b2e]/90 backdrop-blur-md border border-[#f97316]/50 text-[#ffb690] text-xs font-semibold tracking-wider uppercase mb-5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#f97316] animate-pulse" />
              <span>{activeSlide.badge}</span>
            </div>

            {/* Main Display Headline (Empowering Innovation & Collaboration at UTAMU) */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight max-w-4xl leading-[1.12] mb-5">
              {activeSlide.title}{' '}
              <span className="text-[#f97316] drop-shadow-[0_0_25px_rgba(249,115,22,0.5)]">
                {activeSlide.highlightText}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed mb-8">
              {activeSlide.subtitle}
            </p>

            {/* Discover Clubs Primary CTA */}
            <div className="flex items-center gap-4">
              <button
                id="btn-discover-clubs"
                onClick={onDiscoverClick}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-base text-white bg-[#f97316] hover:bg-[#ea580c] active:scale-[0.98] shadow-xl shadow-[#f97316]/35 cursor-pointer transition-all hover:-translate-y-0.5"
              >
                <span>Discover Clubs</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Carousel Left / Right Navigation Controls */}
      <div className="absolute inset-y-0 left-0 z-30 flex items-center px-4">
        <button
          id="btn-prev-slide"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="p-3 rounded-full bg-[#0b1326]/70 hover:bg-[#171f33] text-white/80 hover:text-white border border-white/10 backdrop-blur-md transition-all active:scale-95 cursor-pointer shadow-lg"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute inset-y-0 right-0 z-30 flex items-center px-4">
        <button
          id="btn-next-slide"
          onClick={handleNext}
          aria-label="Next slide"
          className="p-3 rounded-full bg-[#0b1326]/70 hover:bg-[#171f33] text-white/80 hover:text-white border border-white/10 backdrop-blur-md transition-all active:scale-95 cursor-pointer shadow-lg"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Carousel Progress Indicators and Pause/Play */}
      <div className="absolute bottom-6 inset-x-0 z-30 flex items-center justify-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0b1326]/80 backdrop-blur-md border border-white/10 shadow-lg">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlideIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                currentSlideIndex === idx
                  ? 'w-7 h-2 bg-[#f97316]'
                  : 'w-2 h-2 bg-slate-500 hover:bg-slate-300'
              }`}
            />
          ))}

          <span className="w-px h-3 bg-white/20 mx-1" />

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
