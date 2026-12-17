'use client';

// components/TemplateLibrary.tsx
// Responsive template library modal for the Carouso editor.
// Frontend only: renders whatever `templates` you pass in. Platform tabs and
// style filters are derived from that data, so nothing is hardcoded here.
//
// Responsive behaviour:
//  - phones (<640px): full-screen sheet, stacked footer, safe-area padding
//  - grid: 1 col (<=420px), 2 cols (phones/small tablets), 3 cols (md), 4 cols (lg+)
//  - generated previews are drawn at a fixed 360x450 design size and scaled to
//    the card's real width, so text never overflows at any screen size

import { useEffect, useMemo, useRef, useState } from 'react';
import type { SlideData } from '@/app/lib/types/slide';

/* ---------- types ---------- */

export type TemplatePreview = {
  bg: string; // any CSS background
  fg: string; // text color
  ac: string; // accent color
  tag?: string;
  title?: string;
  body?: string;
  cta?: string;
  fontFamily?: string;
};

export type Template = {
  id: string;
  name: string;
  platforms: string[]; // e.g. ['Instagram', 'LinkedIn']
  styles: string[]; // e.g. ['Modern', 'Bold']
  slideCount: number;
  description?: string;
  featured?: boolean;
  thumbnailUrl?: string; // if set, shown instead of the generated preview
  preview?: TemplatePreview;
  slides?: SlideData[]; // actual slide data for preview
};

type Props = {
  open: boolean;
  onClose: () => void;
  templates: Template[];
  onUse: (template: Template) => void;
  onImport?: () => void; // Import button is hidden when omitted
  loading?: boolean;
};

const FEATURED = 'Featured';
const ALL = 'All';
const ANY = 'Any';
const SANS = 'Inter, ui-sans-serif, system-ui, sans-serif';

// design size of a slide (same as the editor canvas)
const DW = 360;
const DH = 450;

/* ---------- thumbnail ---------- */

const frame =
  'relative aspect-[4/5] w-full max-w-full overflow-hidden rounded-[14px] ring-1 ring-black/10 dark:ring-white/10 transition-[box-shadow,filter] duration-200';

function Thumb({ t, picked }: { t: Template; picked: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [showSlides, setShowSlides] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  // measure the card's real width and scale the 360x450 design to fit it
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    setW(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);

  // Auto-advance slides when hovering
  useEffect(() => {
    if (!showSlides || !t.slides || t.slides.length <= 1) return;

    const interval = setInterval(() => {
      setSlideIndex((i) => (i + 1) % t.slides!.length);
    }, 1500); // Change slide every 1.5 seconds

    return () => clearInterval(interval);
  }, [showSlides, t.slides]);

  const state = picked
    ? 'shadow-[0_0_0_3px_#d9ff3f,0_0_0_5px_#0b0b0f] ring-0'
    : 'group-hover:shadow-[0_12px_28px_-14px_rgba(76,63,209,0.35)] group-hover:brightness-[1.02]';

  if (t.thumbnailUrl) {
    return (
      <div ref={ref} className={`${frame} ${state}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.thumbnailUrl} alt={t.name} className="h-full w-full object-cover" />
      </div>
    );
  }

  // Show actual slides if available and hovering
  if (showSlides && t.slides && t.slides.length > 0) {
    const slide = t.slides[slideIndex];
    const nextSlide = () => setSlideIndex((i) => (i + 1) % t.slides!.length);
    const prevSlide = () => setSlideIndex((i) => (i - 1 + t.slides!.length) % t.slides!.length);

    return (
      <div
        ref={ref}
        className={`${frame} ${state} group relative`}
        style={{ background: slide.bg }}
        onMouseLeave={() => {
          setShowSlides(false);
          setSlideIndex(0);
        }}
      >
        {/* Images layer */}
        <div
          className="absolute left-0 top-0 overflow-hidden"
          style={{
            width: DW,
            height: DH,
            transform: `scale(${w / DW})`,
            opacity: w ? 1 : 0,
            transformOrigin: 'top left',
          }}
        >
          {slide.images?.map((img) => (
            <div
              key={img.id}
              style={{
                position: 'absolute',
                left: img.x,
                top: img.y,
                width: img.width,
                height: img.height,
                borderRadius: img.borderRadius || 0,
                overflow: 'hidden',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.alt || ''}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: img.objectFit || 'cover',
                }}
              />
            </div>
          ))}
        </div>

        {/* Slide content */}
        <div
          className="absolute left-0 top-0 flex origin-top-left flex-col justify-between overflow-hidden p-8"
          style={{
            width: DW,
            height: DH,
            transform: `scale(${w / DW})`,
            opacity: w ? 1 : 0,
            color: slide.fg,
            fontFamily: slide.fontFamily,
          }}
        >
          <div
            className="text-[10px] font-extrabold uppercase leading-tight tracking-[0.25em]"
            style={{ color: slide.ac, fontFamily: SANS }}
          >
            {slide.tag || ' '}
          </div>
          <div>
            <div className="line-clamp-6 text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em]">
              {slide.title || ' '}
            </div>
            {slide.body && <div className="mt-3 line-clamp-3 text-[13px] leading-snug opacity-75">{slide.body}</div>}
            {slide.cta && (
              <span
                className="mt-4 inline-block rounded-full px-3 py-1 text-[11px] font-bold"
                style={{ background: slide.ac, color: '#0b0b0f', fontFamily: SANS }}
              >
                {slide.cta}
              </span>
            )}
          </div>
        </div>

        {/* Slide counter */}
        <div className="absolute bottom-2 right-2 rounded bg-black/50 px-2 py-1 text-[10px] text-white">
          {slideIndex + 1}/{t.slides.length}
        </div>

        {/* Progress indicator dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {t.slides.map((_, i) => (
            <div
              key={i}
              className={`h-1 w-1 rounded-full transition-all ${
                i === slideIndex ? 'bg-white w-2' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  const p = t.preview;
  if (!p) {
    return (
      <div
        ref={ref}
        className={`${frame} ${state} grid place-items-center bg-neutral-100 text-xs text-neutral-400 dark:bg-[#26262e]`}
      >
        No preview
      </div>
    );
  }

  // Get first slide for initial preview with images
  const firstSlide = t.slides?.[0];

  return (
    <div
      ref={ref}
      className={`${frame} ${state} group relative cursor-pointer transition-all`}
      style={{ background: p.bg }}
      onMouseEnter={() => t.slides && t.slides.length > 0 && setShowSlides(true)}
    >
      {/* Images layer from first slide */}
      {firstSlide?.images && (
        <div
          className="absolute left-0 top-0 overflow-hidden"
          style={{
            width: DW,
            height: DH,
            transform: `scale(${w / DW})`,
            opacity: w ? 1 : 0,
            transformOrigin: 'top left',
          }}
        >
          {firstSlide.images.map((img) => (
            <div
              key={img.id}
              style={{
                position: 'absolute',
                left: img.x,
                top: img.y,
                width: img.width,
                height: img.height,
                borderRadius: img.borderRadius || 0,
                overflow: 'hidden',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.alt || ''}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: img.objectFit || 'cover',
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div
        className="absolute left-0 top-0 flex origin-top-left flex-col justify-between overflow-hidden p-8"
        style={{
          width: DW,
          height: DH,
          transform: `scale(${w / DW})`,
          opacity: w ? 1 : 0,
          color: p.fg,
          fontFamily: p.fontFamily,
        }}
      >
        <div
          className="text-[10px] font-extrabold uppercase leading-tight tracking-[0.25em]"
          style={{ color: p.ac, fontFamily: SANS }}
        >
          {p.tag || ' '}
        </div>
        <div>
          <div className="line-clamp-6 text-[36px] font-extrabold leading-[0.98] tracking-[-0.02em]">
            {p.title || ' '}
          </div>
          {p.body && <div className="mt-3 line-clamp-3 text-[13px] leading-snug opacity-75">{p.body}</div>}
          {p.cta && (
            <span
              className="mt-4 inline-block rounded-full px-3 py-1 text-[11px] font-bold"
              style={{ background: p.ac, color: '#0b0b0f', fontFamily: SANS }}
            >
              {p.cta}
            </span>
          )}
        </div>
      </div>

      {/* Hover hint */}
      {t.slides && t.slides.length > 1 && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-opacity duration-200 group-hover:bg-black/30 group-hover:opacity-100">
          <span className="text-xs font-semibold text-white">View slides</span>
        </div>
      )}
    </div>
  );
}

/* ---------- modal ---------- */

export default function TemplateLibrary({ open, onClose, templates, onUse, onImport, loading }: Props) {
  const [platform, setPlatform] = useState<string>(FEATURED);
  const [style, setStyle] = useState<string>(ANY);
  const [picked, setPicked] = useState<string | null>(null);

  // close on Escape + lock page scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  // filters come from the data itself
  const platforms = useMemo(
    () => [FEATURED, ...Array.from(new Set(templates.flatMap((t) => t.platforms))), ALL],
    [templates],
  );
  const styles = useMemo(
    () => [ANY, ...Array.from(new Set(templates.flatMap((t) => t.styles)))],
    [templates],
  );

  const visible = useMemo(
    () =>
      templates.filter((t) => {
        const byPlatform =
          platform === ALL ? true : platform === FEATURED ? !!t.featured : t.platforms.includes(platform);
        const byStyle = style === ANY || t.styles.includes(style);
        return byPlatform && byStyle;
      }),
    [templates, platform, style],
  );

  const selected = templates.find((t) => t.id === picked) || null;

  if (!open) return null;

  const line = 'border-black/10 dark:border-white/10';
  const chip = 'bg-neutral-100 dark:bg-[#26262e]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(15,15,20,0.45)] backdrop-blur-[6px] sm:items-center sm:p-6 dark:bg-black/60"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Template library"
        className="flex h-[100dvh] w-full max-w-[1180px] flex-col overflow-hidden bg-white pt-[env(safe-area-inset-top)] text-[#0b0b0f] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.45)] sm:h-[min(860px,100%)] sm:rounded-3xl sm:pt-0 dark:bg-[#1a1a20] dark:text-[#f4f4f6]"
      >
        {/* header */}
        <div className={`flex shrink-0 items-center justify-between border-b px-4 py-3 sm:px-6 sm:py-3.5 ${line}`}>
          <h2 className="text-base font-semibold sm:text-lg">Template library</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full text-[22px] text-neutral-500 transition hover:bg-neutral-100 sm:h-9 sm:w-9 dark:hover:bg-[#26262e]"
          >
            ×
          </button>
        </div>

        {/* platform tabs */}
        <div className={`flex shrink-0 items-center gap-2 border-b px-4 py-3 sm:gap-3 sm:px-6 sm:py-3.5 ${line}`}>
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {platforms.map((p) => (
              <button
                key={p}
                onClick={() => setPlatform(p)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] transition hover:brightness-95 sm:py-[7px] ${
                  p === platform ? 'bg-[#0b0b0f] text-white dark:bg-[#f4f4f6] dark:text-[#0f0f12]' : chip
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          {onImport && (
            <button
              onClick={onImport}
              aria-label="Import"
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] transition hover:brightness-95 sm:py-[7px] ${chip}`}
            >
              ↑<span className="hidden sm:inline"> Import</span>
            </button>
          )}
        </div>

        {/* style filter */}
        <div className={`flex shrink-0 items-center gap-2 border-b px-4 py-2.5 sm:gap-3 sm:px-6 sm:py-3 ${line}`}>
          <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 min-[400px]:block">
            Style
          </span>
          <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {styles.map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] transition sm:py-1 ${
                  s === style ? 'bg-[#d9ff3f] font-semibold text-[#0b0b0f]' : 'text-neutral-500 hover:text-inherit'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <span className="shrink-0 text-xs text-neutral-500">
            {visible.length} <span className="hidden min-[400px]:inline">template{visible.length === 1 ? '' : 's'}</span>
          </span>
        </div>

        {/* grid: 1 / 2 / 3 / 4 columns, each card clipped to its own track */}
        <div className="grid min-h-0 flex-1 auto-rows-max grid-cols-1 content-start gap-x-3 gap-y-4 overflow-y-auto overscroll-contain px-3 pb-8 pt-4 min-[421px]:grid-cols-2 min-[421px]:gap-x-4 min-[421px]:gap-y-5 min-[421px]:px-4 sm:px-6 sm:pt-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-7 lg:px-8 lg:pb-10 lg:pt-7">
          {loading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse px-2.5 pb-3.5 pt-2.5">
                <div className={`aspect-[4/5] rounded-[14px] ${chip}`} />
                <div className={`mt-2.5 h-4 w-2/3 rounded ${chip}`} />
                <div className={`mt-2 h-3 w-1/2 rounded ${chip}`} />
              </div>
            ))
          ) : visible.length === 0 ? (
            <div className="col-span-full py-20 text-center text-sm text-neutral-500">
              {templates.length === 0 ? 'No templates yet.' : 'No templates match these filters.'}
            </div>
          ) : (
            visible.map((t) => {
              const on = t.id === picked;
              return (
                <button
                  key={t.id}
                  onClick={() => setPicked(t.id)}
                  onDoubleClick={() => onUse(t)}
                  className={`group relative block w-full min-w-0 max-w-full overflow-hidden rounded-[18px] px-2 pb-3 pt-2 text-left transition-colors duration-200 sm:px-2.5 sm:pb-3.5 sm:pt-2.5 ${
                    on ? 'bg-[rgba(217,255,63,0.12)]' : 'hover:bg-neutral-100 dark:hover:bg-[#26262e]'
                  }`}
                >
                  <Thumb t={t} picked={on} />
                  <div className="mt-2.5 truncate text-sm font-semibold leading-[1.3]">{t.name}</div>
                  <div className="mt-0.5 truncate text-xs leading-[1.3] text-neutral-500">
                    {t.platforms[0]} · {t.slideCount} slides
                  </div>
                  {t.description && (
                    <div className="mt-1 line-clamp-2 text-xs leading-[1.35] text-neutral-500">
                      {t.description}
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* footer: stacked on phones, one row from sm up */}
        <div
          className={`flex shrink-0 flex-col gap-3 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-3.5 ${line}`}
        >
          <p className="line-clamp-2 text-[13px] text-neutral-500">
            {selected
              ? `"${selected.name}" selected. Your current text is kept where it fits.`
              : 'Pick a template to start. Your text carries over to the new design.'}
          </p>
          <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex">
            <button
              onClick={onClose}
              className={`rounded-full px-4 py-2.5 text-[13px] transition hover:brightness-95 sm:py-[7px] ${chip}`}
            >
              Cancel
            </button>
            <button
              disabled={!selected}
              onClick={() => selected && onUse(selected)}
              className="rounded-full bg-[#d9ff3f] px-5 py-2.5 text-sm font-semibold text-[#0b0b0f] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 sm:py-2"
            >
              Use template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
