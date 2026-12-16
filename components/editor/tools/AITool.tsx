'use client';

import { Icon } from '@/components/ui/Icon';

export function AITool() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-neutral-500">Rewrite this slide or the whole carousel with one click.</p>
      {[
        'Make it punchier',
        'Shorten the text',
        'Change the tone to bold',
        'Translate to Hindi',
        'Write a better hook',
      ].map((text) => (
        <button
          key={text}
          className="flex w-full items-center justify-between rounded-xl border border-black/10 bg-white px-3.5 py-3 text-left text-sm text-neutral-700 transition hover:border-violet-400/60 hover:bg-violet-50"
        >
          <span className="flex items-center gap-2">
            <Icon name="spark" className="h-3.5 w-3.5 text-violet-500" />
            {text}
          </span>
          <Icon name="r" className="h-3.5 w-3.5 text-neutral-400" />
        </button>
      ))}
    </div>
  );
}
