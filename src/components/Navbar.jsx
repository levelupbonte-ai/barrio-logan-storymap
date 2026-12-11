import React, { useEffect, useState } from 'react';
import { Compass, Printer, MapPin, FileBadge2 } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'proposal', label: 'Proposal' },
  { id: 'map-section', label: 'Interactive Map' },
  { id: 'research', label: 'Research (Wks 3–6)' },
  { id: 'field-cues', label: 'Field Cues (Wks 9–10)' },
  { id: 'synthesis', label: 'Synthesis (Wk 11)' },
];

export default function Navbar({ onOpenCover }) {
  const [activeId, setActiveId] = useState('proposal');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#2B2420]/12 bg-[#FAF7F2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#proposal"
          className="flex shrink-0 items-center gap-2.5 text-[#2B2420] transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8C2D19] text-[#FAF7F2] shadow-xs">
            <Compass className="h-4 w-4" />
          </span>
          <div className="leading-tight whitespace-nowrap">
            <div className="font-mono-carto text-[11px] font-medium tracking-wider text-[#8C2D19] uppercase">
              CITY GEOG 154 · StoryMap
            </div>
            <div className="font-serif-editorial text-sm font-semibold text-[#2B2420] sm:text-base">
              Barrio Logan, San Diego
            </div>
          </div>
        </a>

        <nav aria-label="StoryMap sections" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#2B2420] text-[#FAF7F2] shadow-xs'
                    : 'text-[#5E524B] hover:bg-[#2B2420]/6 hover:text-[#2B2420]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCover}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D9822B]/40 bg-[#D9822B]/12 px-3 py-1.5 text-xs font-semibold text-[#8C2D19] transition-colors hover:bg-[#D9822B]/25"
            title="Open StoryMap Intro Overview"
          >
            <FileBadge2 className="h-3.5 w-3.5" />
            <span>Intro</span>
          </button>
          <a
            href="#map-section"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#8C2D19]/30 bg-[#8C2D19]/8 px-3 py-1.5 text-xs font-semibold text-[#8C2D19] transition-colors hover:bg-[#8C2D19] hover:text-[#FAF7F2] lg:hidden"
          >
            <MapPin className="h-3.5 w-3.5" />
            Map
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#2B2420]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2B2420] shadow-xs transition-all hover:border-[#8C2D19]/40 hover:text-[#8C2D19]"
            title="Print or save as PDF for Canvas submission"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet horizontal nav strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-t border-[#2B2420]/8 px-4 py-2 lg:hidden">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-[#2B2420] text-[#FAF7F2]'
                  : 'bg-[#2B2420]/5 text-[#5E524B]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </header>
  );
}
