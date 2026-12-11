import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Eye,
  MapPin,
  RotateCcw,
  Upload,
  Maximize2,
  X,
} from 'lucide-react';
import { LANDSCAPE_CUES } from '../data/storyData';

const STORAGE_PREFIX = 'barrio-logan-cue-photo-v1:';

/**
 * Compresses an uploaded field photo on an offscreen canvas so high-res
 * smartphone photos fit comfortably inside localStorage (~150-350 KB).
 */
function compressImageFile(file, maxWidth = 1400, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function LandscapeCuesSection({
  highlightedCueId,
  onInspectPin,
}) {
  const [customPhotos, setCustomPhotos] = useState({});
  const [uploadError, setUploadError] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);
  const [lightboxCue, setLightboxCue] = useState(null);
  const fileInputRefs = useRef({});

  // Load persisted custom photos from localStorage on mount
  useEffect(() => {
    const loaded = {};
    LANDSCAPE_CUES.forEach((cue) => {
      try {
        const saved = localStorage.getItem(`${STORAGE_PREFIX}${cue.id}`);
        if (saved) loaded[cue.id] = saved;
      } catch {
        // Ignore storage read errors in private browsing modes
      }
    });
    setCustomPhotos(loaded);
  }, []);

  const handlePhotoSelect = async (cueId, file) => {
    if (!file || !file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    setUploadError(null);
    try {
      const dataUrl = await compressImageFile(file);
      localStorage.setItem(`${STORAGE_PREFIX}${cueId}`, dataUrl);
      setCustomPhotos((prev) => ({ ...prev, [cueId]: dataUrl }));
    } catch {
      setUploadError(
        'Could not save this image to browser storage. Try a smaller photo.'
      );
    }
  };

  const handleResetPhoto = (cueId) => {
    try {
      localStorage.removeItem(`${STORAGE_PREFIX}${cueId}`);
    } catch {
      // Ignore storage errors
    }
    setCustomPhotos((prev) => {
      const next = { ...prev };
      delete next[cueId];
      return next;
    });
  };

  return (
    <section
      id="field-cues"
      className="border-b border-[#2B2420]/12 bg-[#F4EFE6] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="font-mono-carto text-xs font-semibold tracking-widest text-[#8C2D19] uppercase">
              Weeks 9–10 · Visual Landscape Cues &amp; Street-Level Analysis
            </div>
            <h2 className="mt-2 font-serif-editorial text-2xl font-semibold text-[#2B2420] sm:text-3xl">
              Reading the Built Environment on Foot
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5E524B] sm:text-base">
              Three street-level visual cues capture Barrio Logan’s competing spatial narratives.
              Click <span className="font-semibold text-[#2B2420]">Customize / Replace Photo</span>{' '}
              on any card (or drop an image onto the frame) to swap in your own field photographs,
              saved automatically in your browser.
            </p>
          </div>
        </div>

        {uploadError && (
          <div className="no-print mb-6 flex items-center justify-between rounded-xl border border-[#8C2D19]/30 bg-[#8C2D19]/10 px-4 py-3 text-xs font-medium text-[#8C2D19]">
            <span>{uploadError}</span>
            <button
              type="button"
              onClick={() => setUploadError(null)}
              className="cursor-pointer font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 3 Visual Analysis Cards */}
        <div className="space-y-8">
          {LANDSCAPE_CUES.map((cue, index) => {
            const customImg = customPhotos[cue.id];
            const imageSrc = customImg || cue.defaultImage;
            const isHighlighted = highlightedCueId === cue.id;
            const isReversed = index % 2 === 1;

            return (
              <article
                id={cue.id}
                key={cue.id}
                className={`print-break-inside-avoid overflow-hidden rounded-2xl border bg-white shadow-sm transition-all ${
                  isHighlighted
                    ? 'border-[#8C2D19] ring-2 ring-[#8C2D19]/25'
                    : 'border-[#2B2420]/15'
                }`}
              >
                <div className="grid lg:grid-cols-12">
                  {/* Photo Column */}
                  <div
                    className={`relative flex flex-col justify-between bg-[#2B2420] lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOverId(cue.id);
                    }}
                    onDragLeave={() => setDragOverId(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOverId(null);
                      const file = e.dataTransfer.files?.[0];
                      if (file) handlePhotoSelect(cue.id, file);
                    }}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={imageSrc}
                        alt={cue.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      />

                      {/* Drag-over indicator */}
                      {dragOverId === cue.id && (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#8C2D19]/80 text-sm font-semibold text-[#FAF7F2]">
                          Drop photo here to replace
                        </div>
                      )}

                      {/* Top-left cue badge */}
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className="rounded-full bg-[#2B2420]/85 px-3 py-1 font-mono-carto text-[11px] font-semibold text-[#FAF7F2] backdrop-blur-xs">
                          {cue.cueNumber}
                        </span>
                        {customImg && (
                          <span className="rounded-full bg-[#D9822B] px-2.5 py-1 font-mono-carto text-[10px] font-semibold text-[#2B2420]">
                            Custom Field Photo
                          </span>
                        )}
                      </div>

                      {/* Top-right expand lightbox button */}
                      <button
                        type="button"
                        onClick={() => setLightboxCue({ ...cue, imageSrc })}
                        className="no-print absolute top-3.5 right-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#2B2420]/75 text-[#FAF7F2] backdrop-blur-xs transition-colors hover:bg-[#8C2D19]"
                        title="View larger photo"
                        aria-label={`View larger photo for ${cue.title}`}
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Subtle Photo Customize Footer */}
                    <div className="no-print flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#231D1A] px-4 py-2.5 text-xs text-[#FAF7F2]/80">
                      <span className="flex items-center gap-1.5 text-[11px] text-[#FAF7F2]/70">
                        <Camera className="h-3.5 w-3.5 text-[#D9822B]" />
                        {customImg
                          ? 'Saved locally in your browser'
                          : 'Reference field frame · drag & drop or upload'}
                      </span>

                      <div className="flex items-center gap-2">
                        <input
                          ref={(el) => (fileInputRefs.current[cue.id] = el)}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handlePhotoSelect(cue.id, file);
                            e.target.value = '';
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRefs.current[cue.id]?.click()}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11px] font-medium text-[#FAF7F2] transition-colors hover:bg-[#D9822B] hover:text-[#2B2420]"
                        >
                          <Upload className="h-3 w-3" />
                          Customize / Replace Photo
                        </button>
                        {customImg && (
                          <button
                            type="button"
                            onClick={() => handleResetPhoto(cue.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/8 px-2.5 py-1 text-[11px] text-[#FAF7F2]/75 transition-colors hover:bg-white/20 hover:text-white"
                            title="Revert to default image"
                          >
                            <RotateCcw className="h-3 w-3" />
                            Reset
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Analysis Column */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-carto text-xs font-semibold tracking-wider text-[#8C2D19] uppercase">
                          {cue.location}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif-editorial text-xl font-semibold text-[#2B2420] sm:text-2xl">
                        {cue.title}
                      </h3>
                      <p className="mt-1 font-serif-editorial text-sm italic text-[#D9822B] sm:text-base">
                        {cue.subtitle}
                      </p>

                      {/* Thematic Tags */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {cue.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#2B2420]/12 bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-medium text-[#5E524B]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Side-by-side Observation vs Geographic Analysis */}
                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-[#2B2420]/10 bg-[#FAF7F2] p-4">
                          <div className="flex items-center gap-1.5 font-mono-carto text-[10px] font-semibold tracking-wider text-[#8C2D19] uppercase">
                            <Eye className="h-3.5 w-3.5" />
                            Street-Level Cue
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#433A34] sm:text-[13px]">
                            {cue.observation}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#2B2420]/10 bg-[#F9F5EE] p-4">
                          <div className="font-mono-carto text-[10px] font-semibold tracking-wider text-[#D9822B] uppercase">
                            Urban Geography Lens
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#433A34] sm:text-[13px]">
                            {cue.geographicAnalysis}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="no-print mt-5 flex items-center justify-between border-t border-[#2B2420]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => onInspectPin(cue.pinId)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#8C2D19]/10 px-3.5 py-1.5 text-xs font-semibold text-[#8C2D19] transition-colors hover:bg-[#8C2D19] hover:text-[#FAF7F2]"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Highlight Pin on Map
                      </button>
                      <span className="font-mono-carto text-[11px] text-[#5E524B]">
                        Field Study · {cue.cueNumber}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Photo Inspection Modal */}
      {lightboxCue && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#2B2420]/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxCue(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#231D1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxCue(null)}
              className="absolute top-3 right-3 z-10 cursor-pointer rounded-full bg-[#2B2420]/80 p-2 text-[#FAF7F2] hover:bg-[#8C2D19]"
              aria-label="Close enlarged photo"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxCue.imageSrc}
              alt={lightboxCue.imageAlt}
              className="max-h-[75vh] w-full object-contain bg-black/40"
            />
            <div className="p-4 text-[#FAF7F2]">
              <div className="font-mono-carto text-[11px] text-[#D9822B] uppercase">
                {lightboxCue.cueNumber} · {lightboxCue.location}
              </div>
              <div className="mt-1 font-serif-editorial text-lg font-semibold">
                {lightboxCue.title}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
