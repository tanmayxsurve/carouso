'use client';

import { Label } from '@/components/ui/Label';
import { Input } from '@/components/ui/Input';
import { Icon } from '@/components/ui/Icon';

export function StyleTool() {
  return (
    <>
      <Label text="Brand colors">
        <div className="flex gap-2">
          {['#d9ff3f', '#7c5cff', '#0b0b0f', '#f4efe6', '#ff5c8a'].map((c) => (
            <button
              key={c}
              style={{ background: c }}
              className="h-9 w-9 rounded-full ring-1 ring-black/10 transition hover:scale-110"
            />
          ))}
          <button className="grid h-9 w-9 place-items-center rounded-full border border-dashed border-black/25 text-neutral-500 hover:text-neutral-900">
            <Icon name="plus" />
          </button>
        </div>
      </Label>

      <Label text="Fonts">
        <div className="grid grid-cols-2 gap-2">
          {['Anton + Inter', 'Playfair + DM', 'Space Grotesk', 'Poppins'].map((f, i) => (
            <button
              key={f}
              className={`rounded-xl border px-3 py-3 text-left text-xs ${
                i === 0
                  ? 'border-lime-500/60 bg-lime-50 text-lime-800'
                  : 'border-black/10 text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Label>

      <Label text="Creator info">
        <Input placeholder="Your Name (@yourhandle)" />
      </Label>

      <Label text="Slide numbers">
        <div className="grid grid-cols-3 gap-2">
          {['Outline', 'Chip', 'None'].map((f, i) => (
            <button
              key={f}
              className={`rounded-xl border py-2 text-xs ${
                i === 0
                  ? 'border-lime-500/60 bg-lime-50 text-lime-800'
                  : 'border-black/10 text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Label>
    </>
  );
}
