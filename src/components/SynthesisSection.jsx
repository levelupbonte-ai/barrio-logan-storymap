import React from 'react';
import { Compass, Layers, ShieldCheck, ArrowUp } from 'lucide-react';
import { COURSE_META, RESEARCH_SUMMARIES, SYNTHESIS_CONTENT } from '../data/storyData';

const PILLAR_ICONS = [Compass, Layers, ShieldCheck];

export default function SynthesisSection() {
  return (
    <section id="synthesis" className="bg-[#FAF7F2] pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Capstone Synthesis Banner */}
        <div className="print-break-inside-avoid overflow-hidden rounded-3xl border border-[#2B2420]/15 bg-[#2B2420] text-[#FAF7F2] shadow-md">
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
              <span className="font-mono-carto text-xs font-semibold tracking-widest text-[#D9822B] uppercase">
                {SYNTHESIS_CONTENT.label}
              </span>
              <span className="font-mono-carto text-xs text-[#FAF7F2]/65">
                {COURSE_META.studyArea}
              </span>
            </div>

            <h2 className="mt-6 max-w-3xl font-serif-editorial text-2xl leading-tight font-semibold sm:text-3xl lg:text-4xl">
              {SYNTHESIS_CONTENT.title}
            </h2>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#FAF7F2]/85">
              {SYNTHESIS_CONTENT.lead}
            </p>

            {/* 3 Synthesis Pillars */}
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {SYNTHESIS_CONTENT.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/12 bg-white/6 p-5"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#8C2D19] text-[#FAF7F2]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 font-serif-editorial text-lg font-semibold text-[#FAF7F2]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/78">
                      {pillar.body}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Closing Reflection */}
            <div className="mt-8 rounded-2xl border border-[#D9822B]/35 bg-[#8C2D19]/30 p-5 sm:p-6">
              <div className="font-mono-carto text-[11px] font-semibold tracking-wider text-[#D9822B] uppercase">
                Capstone Takeaway
              </div>
              <p className="mt-2 font-serif-editorial text-base leading-relaxed italic text-[#FAF7F2] sm:text-lg">
                “{SYNTHESIS_CONTENT.closingReflection}”
              </p>
            </div>
          </div>
        </div>

        {/* Concise Academic Bibliography Footer */}
        <footer className="mt-12 border-t border-[#2B2420]/12 pt-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <h3 className="font-mono-carto text-xs font-semibold tracking-wider text-[#8C2D19] uppercase">
                Works Cited &amp; Spatial Data Sources
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#5E524B]">
                {RESEARCH_SUMMARIES.map((item) => (
                  <li key={item.id}>
                    <span className="font-semibold text-[#2B2420]">{item.week}: </span>
                    {item.citation}
                  </li>
                ))}
                <li>
                  <span className="font-semibold text-[#2B2420]">Cartography: </span>
                  Leaflet.js with OpenStreetMap contributors.
                </li>
              </ul>
            </div>

            <div className="no-print flex shrink-0 flex-col items-start gap-2 lg:items-end">
              <div className="font-mono-carto text-xs text-[#5E524B]">
                {COURSE_META.course}
              </div>
              <a
                href="#proposal"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2B2420]/20 bg-white px-4 py-2 text-xs font-semibold text-[#2B2420] transition-colors hover:border-[#8C2D19] hover:text-[#8C2D19]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Back to Top
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
