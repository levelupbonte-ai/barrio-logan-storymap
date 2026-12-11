import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Camera,
  Compass,
  Layers,
  Map,
  Sparkles,
} from 'lucide-react';
import { COURSE_META } from '../data/storyData';

const MODULES = [
  {
    id: 'proposal',
    week: '01 · Proposal',
    label: 'Spatial Thesis',
    icon: Compass,
  },
  {
    id: 'map-section',
    week: '02 · Cartography',
    label: 'Interactive Map',
    icon: Map,
  },
  {
    id: 'research',
    week: '03 · Literature',
    label: 'Peer-Reviewed Research',
    icon: BookOpen,
  },
  {
    id: 'field-cues',
    week: '04 · Fieldwork',
    label: 'Visual Landscape Cues',
    icon: Camera,
  },
  {
    id: 'synthesis',
    week: '05 · Synthesis',
    label: 'Tying It All Together',
    icon: Sparkles,
  },
];

const HIGHLIGHTS = [
  { value: '1970', label: 'Chicano Park Reclamation' },
  { value: '80+', label: 'Monumental Pillar Murals' },
  { value: '4', label: 'Interactive Field Sites' },
  { value: '3', label: 'Zoning & Barrier Overlays' },
];

export default function AssignmentCover({ isOpen, onEnter }) {
  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[100] overflow-y-auto bg-[#1E1916]/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="storymap-launch-title"
    >
      <div className="flex min-h-full items-center justify-center p-4 py-8 sm:p-6">
        <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/12 bg-[#FAF7F2] shadow-2xl">
          {/* Top Atmospheric Banner */}
          <div className="relative overflow-hidden bg-[#2B2420] px-6 pt-7 pb-8 text-[#FAF7F2] sm:px-10 sm:pt-9 sm:pb-10">
            <img
              src="./images/cue-chicano-park.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22 mix-blend-luminosity"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B2420] via-[#2B2420]/80 to-[#2B2420]/65" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 font-mono-carto text-[11px] font-medium tracking-wider text-[#F4C07A] uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#D9822B]" />
                  {COURSE_META.course}
                </div>
                <span className="font-mono-carto text-xs text-[#FAF7F2]/70">
                  {COURSE_META.coordinates}
                </span>
              </div>

              <h1
                id="storymap-launch-title"
                className="mt-5 max-w-2xl font-serif-editorial text-3xl leading-[1.08] font-semibold tracking-tight text-[#FAF7F2] sm:text-4xl lg:text-[2.75rem]"
              >
                Barrio Logan: Sense of Place StoryMap
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base">
                An interactive urban geography field study examining Chicano cultural reclamation,
                Harbor Drive’s industrial-residential divide, and gentrification pressures in
                San Diego, California.
              </p>

              {/* Key Spatial Metrics Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/12 bg-white/6 px-3.5 py-2.5 backdrop-blur-xs"
                  >
                    <div className="font-serif-editorial text-xl font-semibold text-[#F4C07A]">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-[#FAF7F2]/75">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Interactive Navigation & Launch Controls */}
          <div className="p-6 sm:px-10 sm:py-7">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-carto text-[11px] font-semibold tracking-wider text-[#8C2D19] uppercase">
                StoryMap Chapters
              </span>
              <span className="font-mono-carto text-[11px] text-[#5E524B]">
                Capstone Project · Option 1
              </span>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onEnter(mod.id)}
                    className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#2B2420]/12 bg-white p-3.5 text-left transition-all hover:border-[#8C2D19] hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#8C2D19]/10 text-[#8C2D19] transition-colors group-hover:bg-[#8C2D19] group-hover:text-[#FAF7F2]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#5E524B]/50 transition-transform group-hover:translate-x-0.5 group-hover:text-[#8C2D19]" />
                    </div>
                    <div className="mt-3">
                      <div className="font-mono-carto text-[10px] font-semibold text-[#D9822B] uppercase">
                        {mod.week}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-[#2B2420]">
                        {mod.label}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#2B2420]/12 pt-5">
              <div className="text-xs text-[#5E524B]">
                Built with interactive Leaflet cartography, spatial overlays, and street-level cues.
              </div>
              <button
                type="button"
                onClick={() => onEnter('proposal')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8C2D19] px-6 py-3 text-sm font-semibold text-[#FAF7F2] shadow-md transition-all hover:bg-[#732313]"
              >
                <span>Launch StoryMap</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
