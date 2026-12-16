'use client';

import { Icon } from '@/components/ui/Icon';

export function LayersTool() {
  return (
    <div className="space-y-1.5">
      {['Tagline', 'Headline', 'Button', 'Shape', 'Photo'].map((label, i) => (
        <div
          key={label}
          className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm ${
            i === 1
              ? 'border-lime-500/50 bg-lime-50 text-neutral-900'
              : 'border-black/10 bg-white text-neutral-700 hover:bg-neutral-50'
          }`}
        >
          {label}
          <span className="flex gap-2 text-neutral-400">
            <Icon name="eye" className="h-3.5 w-3.5" />
            <Icon name="lock" className="h-3.5 w-3.5" />
          </span>
        </div>
      ))}
    </div>
  );
}
