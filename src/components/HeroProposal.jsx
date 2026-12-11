import React from 'react';
import { ArrowDownRight, Map, BookOpen, Camera } from 'lucide-react';
import { COURSE_META, HERO_CONTENT } from '../data/storyData';

export default function HeroProposal() {
  return (
    <section
      id="proposal"
      className="topo-grid-bg relative overflow-hidden border-b border-[#2B2420]/12 pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#2B2420]/12 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full bg-[#8C2D19] px-3 py-1 font-mono-carto text-[11px] font-medium tracking-wide text-[#FAF7F2]">
              {COURSE_META.course}
            </span>
            <span className="text-xs font-medium text-[#5E524B]">
              {COURSE_META.project}
            </span>
          </div>
          <div className="font-mono-carto text-xs text-[#5E524B]">
            {COURSE_META.studyArea} · {COURSE_META.coordinates}
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono-carto text-xs font-medium tracking-widest text-[#D9822B] uppercase">
              {COURSE_META.option}
            </p>
            <h1 className="font-serif-editorial text-3xl leading-[1.12] font-semibold tracking-tight text-[#2B2420] sm:text-4xl lg:text-[2.85rem]">
              {HERO_CONTENT.title}
            </h1>
            <p className="mt-4 font-serif-editorial text-lg italic text-[#8C2D19] sm:text-xl">
              {HERO_CONTENT.subtitle}
            </p>

            {/* Quick Navigation Pills */}
            <div className="no-print mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#map-section"
                className="inline-flex items-center gap-2 rounded-full bg-[#8C2D19] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] shadow-sm transition-all hover:bg-[#732313]"
              >
                <Map className="h-4 w-4" />
                Explore Interactive Map
              </a>
              <a
                href="#research"
                className="inline-flex items-center gap-2 rounded-full border border-[#2B2420]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#2B2420] transition-colors hover:border-[#8C2D19]/40 hover:text-[#8C2D19]"
              >
                <BookOpen className="h-4 w-4" />
                Research Summaries
              </a>
              <a
                href="#field-cues"
                className="inline-flex items-center gap-2 rounded-full border border-[#2B2420]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#2B2420] transition-colors hover:border-[#D9822B]/60 hover:text-[#8C2D19]"
              >
                <Camera className="h-4 w-4" />
                Street-Level Cues
              </a>
            </div>
          </div>

          {/* Week 2 Project Proposal Card */}
          <div className="lg:col-span-5">
            <article className="print-break-inside-avoid rounded-2xl border border-[#2B2420]/15 bg-white p-6 shadow-sm sm:p-7">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-carto text-xs font-semibold tracking-wider text-[#8C2D19] uppercase">
                  {HERO_CONTENT.proposalLabel}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#D9822B]" />
              </div>

              <h2 className="font-serif-editorial text-xl font-semibold text-[#2B2420]">
                Project Focus &amp; Spatial Thesis
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#433A34] sm:text-[15px]">
                {HERO_CONTENT.proposalStatement}
              </p>

              <div className="mt-5 border-t border-[#2B2420]/10 pt-4">
                <h3 className="font-mono-carto text-[11px] font-semibold tracking-wider text-[#5E524B] uppercase">
                  Core Field Inquiry Questions
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {HERO_CONTENT.researchQuestions.map((question, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#433A34] sm:text-[13px]"
                    >
                      <ArrowDownRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9822B]" />
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
