'use client';

import { Icon } from '@/components/ui/Icon';
import { GLASS_STYLE } from '@/components/ui/constants';
import { ContentTool } from './tools/ContentTool';
import { StyleTool } from './tools/StyleTool';
import { AddTool } from './tools/AddTool';
import { LayersTool } from './tools/LayersTool';
import { AITool } from './tools/AITool';
import type { SlideData } from '@/app/lib/types/slide';
import type { ToolKey } from '@/hooks/useEditor';

const TOOLS: [ToolKey, string, string][] = [
  ['content', 'pen', 'Content'],
  ['style', 'palette', 'Style'],
  ['add', 'plus', 'Add'],
  ['layers', 'layers', 'Layers'],
  ['ai', 'spark', 'AI'],
];

type InspectorProps = {
  slide: SlideData;
  selectedIndex: number;
  totalSlides: number;
  activeTool: ToolKey;
  onToolChange: (tool: ToolKey) => void;
  onSlideUpdate: (key: keyof SlideData, value: string) => void;
};

export function Inspector({
  slide,
  selectedIndex,
  totalSlides,
  activeTool,
  onToolChange,
  onSlideUpdate,
}: InspectorProps) {
  return (
    <aside
      className={`${GLASS_STYLE} absolute bottom-4 left-4 top-[76px] z-10 flex w-[348px] overflow-hidden rounded-3xl`}
    >
      <nav className="flex w-[60px] flex-col items-center gap-1 border-r border-black/10 py-3">
        {TOOLS.map(([key, iconName, label]) => (
          <button
            key={key}
            onClick={() => onToolChange(key)}
            title={label}
            className={`flex w-12 flex-col items-center gap-1 rounded-2xl py-2 text-[10px] transition ${
              activeTool === key ? 'bg-lime-300 text-black' : 'text-neutral-500 hover:bg-black/5 hover:text-neutral-900'
            }`}
          >
            <Icon name={iconName} className="h-[18px] w-[18px]" />
            {label}
          </button>
        ))}
      </nav>

      <div className="flex-1 space-y-5 overflow-y-auto p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold capitalize text-neutral-900">
            {TOOLS.find((t) => t[0] === activeTool)?.[2]}
          </h2>
          <span className="text-xs text-neutral-500">
            Slide {selectedIndex + 1}/{totalSlides}
          </span>
        </div>

        {activeTool === 'content' && <ContentTool slide={slide} onUpdate={onSlideUpdate} />}
        {activeTool === 'style' && <StyleTool />}
        {activeTool === 'add' && <AddTool />}
        {activeTool === 'layers' && <LayersTool />}
        {activeTool === 'ai' && <AITool />}
      </div>
    </aside>
  );
}
