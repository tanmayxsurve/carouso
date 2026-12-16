'use client';

import { Icon } from '@/components/ui/Icon';

export function AddTool() {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {[
        ['Text', 'type'],
        ['Image', 'image'],
        ['Rectangle', 'square'],
        ['Circle', 'circle'],
        ['Video', 'video'],
        ['Icon', 'spark'],
      ].map(([label, iconName]) => (
        <button
          key={label}
          className="group flex flex-col items-center gap-2 rounded-2xl border border-black/10 bg-white py-5 text-xs text-neutral-600 transition hover:-translate-y-0.5 hover:border-lime-500/50 hover:bg-lime-50 hover:text-lime-800"
        >
          <Icon name={iconName} className="h-5 w-5" />
          {label}
        </button>
      ))}
    </div>
  );
}
