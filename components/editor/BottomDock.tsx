'use client';

import { Slide } from '@/components/Slide';
import { Icon } from '@/components/ui/Icon';
import { GLASS_STYLE } from '@/components/ui/constants';
import type { SlideData } from '@/app/lib/types/slide';

type BottomDockProps = {
  slides: SlideData[];
  selectedIndex: number;
  onSelectSlide: (index: number) => void;
  onAddSlide: () => void;
  aspectRatio: number;
};

export function BottomDock({ slides, selectedIndex: sel, onSelectSlide, onAddSlide, aspectRatio }: BottomDockProps) {
  return (
    <div className="absolute bottom-4 left-[380px] right-4 z-10 flex justify-center">
      <div className={`${GLASS_STYLE} flex items-center gap-2 rounded-2xl p-2`}>
        {slides.map((sl, i) => (
          <button
            key={i}
            onClick={() => onSelectSlide(i)}
            className={`rounded-[9px] p-[2px] transition ${
              i === sel ? 'bg-lime-300' : 'bg-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <Slide slide={sl} index={i} zoom={0.15} aspectRatio={aspectRatio} />
          </button>
        ))}
        <button
          onClick={onAddSlide}
          className="grid h-[68px] w-[54px] place-items-center rounded-[9px] border border-dashed border-black/20 text-neutral-400 hover:border-lime-500/60 hover:text-lime-600"
        >
          <Icon name="plus" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
