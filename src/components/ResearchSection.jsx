import React, { useState } from 'react';
import {
  BookOpen,
  ChevronRight,
  MapPin,
  X,
  FileText,
  Sparkles,
} from 'lucide-react';
import { RESEARCH_SUMMARIES } from '../data/storyData';

export default function ResearchSection({ onInspectPin }) {
  const [activeWeekId, setActiveWeekId] = useState(RESEARCH_SUMMARIES[0].id);
  const [drawerItem, setDrawerItem] = useState(null);

  const activeArticle =
    RESEARCH_SUMMARIES.find((item) => item.id === activeWeekId) || RESEARCH_SUMMARIES[0];

  const countWords = (text) => text.trim().split(/\s+/).length;

  return (
    <section
      id="research"
      className="border-b border-[#2B2420]/12 bg-[#FAF7F2] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="font-mono-carto text-xs font-semibold tracking-widest text-[#8C2D19] uppercase">
              Weeks 3–6 · Peer-Reviewed Literature &amp; Urban Theory
            </div>
            <h2 className="mt-2 font-serif-editorial text-2xl font-semibold text-[#2B2420] sm:text-3xl">
              Academic Foundations of Barrio Logan’s Landscape
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5E524B] sm:text-base">
              Four concise ~50-word research syntheses connecting Barrio Logan’s streetscape to
              scholarship on Chicano spatial reclamation, environmental justice, gentefication,
              and Latino vernacular landscapes.
            </p>
          </div>
        </div>

        {/* Interactive Week Tabs (Desktop + Mobile) */}
        <div className="no-print mb-6 flex flex-wrap gap-2">
          {RESEARCH_SUMMARIES.map((item) => {
            const isActive = item.id === activeWeekId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveWeekId(item.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'border-[#8C2D19] bg-[#8C2D19] text-[#FAF7F2] shadow-xs'
                    : 'border-[#2B2420]/15 bg-white text-[#2B2420] hover:border-[#8C2D19]/40 hover:text-[#8C2D19]'
                }`}
              >
                <span className="font-mono-carto mr-1.5 opacity-80">{item.week}:</span>
                {item.theme}
              </button>
            );
          })}
        </div>

        {/* Featured Active Tab Spotlight (Screen) */}
        <div className="no-print mb-8 rounded-2xl border border-[#2B2420]/15 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#D9822B]/15 px-3 py-1 font-mono-carto text-xs font-semibold text-[#8C2D19]">
                  {activeArticle.week} · {activeArticle.theme}
                </span>
                <span className="font-mono-carto text-[11px] text-[#5E524B]">
                  {countWords(activeArticle.summary)} words
                </span>
              </div>

              <h3 className="mt-3 font-serif-editorial text-xl font-semibold text-[#2B2420] sm:text-2xl">
                {activeArticle.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#2B2420]/90">
                {activeArticle.summary}
              </p>

              <div className="mt-4 rounded-xl border border-[#2B2420]/10 bg-[#FAF7F2] px-4 py-3">
                <div className="font-mono-carto text-[10px] font-semibold tracking-wider text-[#8C2D19] uppercase">
                  Peer-Reviewed Citation
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#433A34] sm:text-[13px]">
                  {activeArticle.citation}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#2B2420]/10 bg-[#F4EFE6] p-5 lg:col-span-4">
              <div>
                <div className="flex items-center gap-1.5 font-mono-carto text-[11px] font-semibold tracking-wider text-[#8C2D19] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Key Geographic Lens
                </div>
                <p className="mt-1.5 font-serif-editorial text-base font-semibold text-[#2B2420]">
                  {activeArticle.keyConcept}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5E524B]">
                  {activeArticle.fieldConnection}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDrawerItem(activeArticle)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2B2420] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#8C2D19]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Open Summary Drawer
                </button>
                <button
                  type="button"
                  onClick={() => onInspectPin(activeArticle.relatedPinId)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#2B2420]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#2B2420] transition-colors hover:border-[#8C2D19] hover:text-[#8C2D19]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#8C2D19]" />
                  View on Map
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All 4 Cards Grid (Always visible for comparison & clean PDF export) */}
        <div className="grid gap-5 md:grid-cols-2">
          {RESEARCH_SUMMARIES.map((item) => {
            const isSelected = item.id === activeWeekId;
            return (
              <article
                key={item.id}
                className={`print-break-inside-avoid flex flex-col justify-between rounded-2xl border p-5 transition-all sm:p-6 ${
                  isSelected
                    ? 'border-[#8C2D19]/50 bg-white shadow-sm'
                    : 'border-[#2B2420]/12 bg-white/85 hover:border-[#2B2420]/28 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-carto text-xs font-semibold text-[#8C2D19] uppercase">
                      {item.week} · {item.theme}
                    </span>
                    <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 font-mono-carto text-[10px] text-[#5E524B] ring-1 ring-[#2B2420]/10">
                      {countWords(item.summary)} words
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif-editorial text-lg font-semibold text-[#2B2420]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#433A34]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#2B2420]/10 pt-3.5">
                  <p className="text-xs leading-relaxed text-[#5E524B]">
                    <span className="font-semibold text-[#2B2420]">Citation: </span>
                    {item.citation}
                  </p>

                  <div className="no-print mt-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveWeekId(item.id);
                        setDrawerItem(item);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#8C2D19] hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Reading Notes Drawer
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectPin(item.relatedPinId)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#5E524B] hover:text-[#2B2420]"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      Locate Site
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Research Summary Drawer */}
      {drawerItem && (
        <div
          className="no-print fixed inset-0 z-50 flex justify-end bg-[#2B2420]/45 backdrop-blur-xs"
          onClick={() => setDrawerItem(null)}
        >
          <aside
            className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[#2B2420]/15 bg-[#FAF7F2] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
            aria-label="Research summary detail drawer"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#2B2420]/12 pb-4">
                <span className="rounded-full bg-[#8C2D19] px-3 py-1 font-mono-carto text-xs font-medium text-[#FAF7F2]">
                  {drawerItem.week} · {drawerItem.theme}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerItem(null)}
                  className="cursor-pointer rounded-full p-1.5 text-[#5E524B] transition-colors hover:bg-[#2B2420]/10 hover:text-[#2B2420]"
                  aria-label="Close drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h3 className="mt-5 font-serif-editorial text-2xl font-semibold text-[#2B2420]">
                {drawerItem.title}
              </h3>

              <div className="mt-5 rounded-xl border border-[#2B2420]/12 bg-white p-5">
                <div className="font-mono-carto text-[11px] font-semibold tracking-wider text-[#8C2D19] uppercase">
                  ~50-Word Literature Summary ({countWords(drawerItem.summary)} words)
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#2B2420]">
                  {drawerItem.summary}
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-[#2B2420]/12 bg-white p-5">
                <div className="font-mono-carto text-[11px] font-semibold tracking-wider text-[#D9822B] uppercase">
                  Urban Geography Framework
                </div>
                <p className="mt-1.5 font-serif-editorial text-base font-semibold text-[#2B2420]">
                  {drawerItem.keyConcept}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#433A34]">
                  {drawerItem.fieldConnection}
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-[#2B2420]/12 bg-[#F4EFE6] p-5">
                <div className="font-mono-carto text-[11px] font-semibold tracking-wider text-[#5E524B] uppercase">
                  Reference Citation
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2B2420]">
                  {drawerItem.citation}
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#2B2420]/12 pt-4">
              <button
                type="button"
                onClick={() => {
                  const pinId = drawerItem.relatedPinId;
                  setDrawerItem(null);
                  onInspectPin(pinId);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#8C2D19] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#732313]"
              >
                <MapPin className="h-4 w-4" />
                Fly Map to Related Site
              </button>
              <button
                type="button"
                onClick={() => setDrawerItem(null)}
                className="cursor-pointer rounded-full border border-[#2B2420]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#2B2420] hover:bg-[#2B2420]/5"
              >
                Close
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
