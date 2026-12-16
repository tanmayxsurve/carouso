'use client';

import { Slide } from '@/components/Slide';
import { Icon } from '@/components/ui/Icon';
import { GLASS_STYLE } from '@/components/ui/constants';
import type { SlideData } from '@/app/lib/types/slide';

const BASE_WIDTH = 360;
const GAP = 40;
const NBSP = ' ';

type CanvasProps = {
  slides: SlideData[];
  selectedIndex: number;
  zoom: number;
  onSelectSlide: (index: number) => void;
  aspectRatio: number; // height / width
};

export function Canvas({ slides, selectedIndex: sel, zoom, onSelectSlide, aspectRatio }: CanvasProps) {
  const W = BASE_WIDTH;
  const H = BASE_WIDTH * aspectRatio;
  const step = W * zoom + GAP;
  const x = -(sel * step + (W * zoom) / 2);

  return (
    <div className="absolute inset-0 overflow-hidden pl-[380px]">
      <div className="relative h-full w-full">
        <div
          className="absolute left-1/2 top-1/2 flex transition-transform duration-500 ease-out"
          style={{ gap: GAP, transform: `translate(${x}px,-52%)` }}
        >
          {slides.map((sl, i) => (
            <button
              key={i}
              onClick={() => onSelectSlide(i)}
              style={{ width: W * zoom, height: H * zoom }}
              className={`shrink-0 rounded-[22px] transition-all duration-500 ${
                i === sel
                  ? 'scale-100 shadow-[0_30px_90px_-20px_rgba(76,63,209,.35)] ring-1 ring-black/10'
                  : 'scale-[0.86] opacity-55 hover:opacity-80'
              }`}
            >
              <Slide slide={sl} index={i} zoom={zoom} aspectRatio={aspectRatio} />
            </button>
          ))}
        </div>

        <div
          className={`absolute left-1/2 top-[calc(50%+${H / 2 + 50}px)] -translate-x-1/2`}
          style={{ marginTop: (zoom - 1) * (H / 2) }}
        >
          <span className={`${GLASS_STYLE} rounded-full px-3 py-1 text-xs text-neutral-600`}>
            {String(sel + 1).padStart(2, '0')} · {slides[sel]?.label || NBSP}
          </span>
        </div>

        <button
          onClick={() => onSelectSlide(Math.max(0, sel - 1))}
          className={`${GLASS_STYLE} absolute left-6 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full hover:bg-white`}
        >
          <Icon name="l" className="h-5 w-5" />
        </button>
        <button
          onClick={() => onSelectSlide(Math.min(slides.length - 1, sel + 1))}
          className={`${GLASS_STYLE} absolute right-6 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full hover:bg-white`}
        >
          <Icon name="r" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
