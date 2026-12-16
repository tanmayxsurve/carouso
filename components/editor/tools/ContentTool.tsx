'use client';

import { Label } from '@/components/ui/Label';
import { Input } from '@/components/ui/Input';
import { INPUT_STYLE } from '@/components/ui/constants';
import { Icon } from '@/components/ui/Icon';
import type { SlideData } from '@/app/lib/types/slide';

type ContentToolProps = {
  slide: SlideData;
  onUpdate: (key: keyof SlideData, value: string) => void;
};

export function ContentTool({ slide, onUpdate }: ContentToolProps) {
  return (
    <>
      <div className="flex gap-3 rounded-2xl border border-black/10 bg-white p-2.5">
        <div className="h-16 w-16 shrink-0 rounded-xl" style={{ background: slide.bg }} />
        <div className="flex flex-1 flex-col justify-center gap-1.5">
          <button className="flex items-center justify-center gap-1.5 rounded-lg bg-neutral-100 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-200">
            <Icon name="up" className="h-3.5 w-3.5" />
            Upload photo
          </button>
          <button className="rounded-lg py-1 text-xs text-neutral-500 hover:text-neutral-900">
            Browse stock
          </button>
        </div>
      </div>

      <Label text="Tagline">
        <Input
          placeholder="Tagline"
          value={slide.tag}
          onChange={(e) => onUpdate('tag', e.target.value)}
        />
      </Label>

      <Label text="Title">
        <Input
          placeholder="Title"
          value={slide.title}
          onChange={(e) => onUpdate('title', e.target.value)}
        />
      </Label>

      <Label text="Text">
        <textarea
          rows={4}
          className={INPUT_STYLE + ' resize-none'}
          placeholder="Body text..."
          value={slide.body}
          onChange={(e) => onUpdate('body', e.target.value)}
        />
      </Label>

      <Label text="Button">
        <Input
          placeholder="Button label"
          value={slide.cta || ''}
          onChange={(e) => onUpdate('cta', e.target.value)}
        />
      </Label>
    </>
  );
}
