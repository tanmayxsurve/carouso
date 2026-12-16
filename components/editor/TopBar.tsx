'use client';

import { Icon } from '@/components/ui/Icon';
import { IconButton } from '@/components/ui/IconButton';
import { GLASS_STYLE } from '@/components/ui/constants';

type TopBarProps = {
  onOpenTemplates: () => void;
};

export function TopBar({ onOpenTemplates }: TopBarProps) {
  return (
    <header className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between">
      <div className={`${GLASS_STYLE} flex items-center gap-3 rounded-2xl py-2 pl-2 pr-4`}>
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-lime-300 text-black">
          <Icon name="layers" />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-neutral-900">Carouso</div>
          <input
            defaultValue=""
            placeholder="Untitled"
            className="w-28 bg-transparent text-xs text-neutral-500 outline-none placeholder:text-neutral-400 focus:text-neutral-900"
          />
        </div>
      </div>

      <div className={`${GLASS_STYLE} flex items-center gap-1 rounded-2xl p-1.5`}>
        <IconButton name="undo" />
        <IconButton name="redo" />
        <span className="mx-1 h-5 w-px bg-black/10" />
        <button className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm text-neutral-700 hover:bg-black/5">
          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600" />
          Instagram <span className="text-neutral-400">4:5</span>
          <Icon name="chev" className="h-3.5 w-3.5 text-neutral-400" />
        </button>
        <span className="mx-1 h-5 w-px bg-black/10" />
        <button onClick={onOpenTemplates} className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm text-neutral-700 hover:bg-black/5">
          <Icon name="layers" className="h-3.5 w-3.5" />
          Templates
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="hidden items-center gap-2 rounded-full border border-amber-400/40 bg-amber-50 px-3 py-1.5 text-xs text-amber-700 lg:flex">
          Free plan · watermark on export
          <a href="#" className="font-semibold underline underline-offset-2">
            Upgrade
          </a>
        </span>
        <button
          className={`${GLASS_STYLE} flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-white`}
        >
          <Icon name="eye" />
          Preview
        </button>
        <button className="flex items-center gap-2 rounded-2xl bg-lime-300 px-4 py-2.5 text-sm font-semibold text-black shadow-[0_10px_30px_-8px_rgba(163,230,53,.7)] transition hover:brightness-105">
          <Icon name="down" />
          Export
        </button>
      </div>
    </header>
  );
}
