'use client';

import { IconButton } from '@/components/ui/IconButton';
import { GLASS_STYLE } from '@/components/ui/constants';

type ZoomProps = {
  zoom: number;
  onZoomChange: (zoom: number) => void;
};

export function Zoom({ zoom, onZoomChange }: ZoomProps) {
  return (
    <div className={`${GLASS_STYLE} absolute bottom-4 right-4 z-10 flex items-center gap-1 rounded-2xl p-1.5`}>
      <IconButton
        name="minus"
        onClick={() => onZoomChange(Math.max(0.6, +(zoom - 0.1).toFixed(2)))}
      />
      <button
        onClick={() => onZoomChange(1)}
        className="w-12 text-center text-xs tabular-nums text-neutral-600 hover:text-neutral-900"
      >
        {Math.round(zoom * 100)}%
      </button>
      <IconButton
        name="plus"
        onClick={() => onZoomChange(Math.min(1.3, +(zoom + 0.1).toFixed(2)))}
      />
    </div>
  );
}
