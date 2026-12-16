'use client';

import { useState } from 'react';
import { Inter } from 'next/font/google';
import { useEditor } from '@/hooks/useEditor';
import { BLANK_SLIDES } from '@/app/lib/templates/blank';
import { SAMPLE_TEMPLATES } from '@/app/lib/templates/samples';
import { Canvas } from '@/components/editor/Canvas';
import { TopBar } from '@/components/editor/TopBar';
import { Inspector } from '@/components/editor/Inspector';
import { BottomDock } from '@/components/editor/BottomDock';
import { Zoom } from '@/components/editor/Zoom';
import TemplateLibrary, { type Template } from '@/components/TemplateLibrary';
import { PLATFORMS, type PlatformId } from '@/app/lib/types/platforms';
import type { SlideData } from '@/app/lib/types/slide';

const inter = Inter({ subsets: ['latin'] });

export default function EditorPage() {
  const editor = useEditor(BLANK_SLIDES);
  const { state, dispatch, currentSlide, patchSlide } = editor;
  const [templateLibraryOpen, setTemplateLibraryOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const currentPlatform = PLATFORMS[state.platformId];
  const aspectRatio = currentPlatform.height / currentPlatform.width;

  const handleUseTemplate = (template: Template) => {
    // Convert template preview to actual slides
    // For now, create slides based on the template's slide count
    const templateSlides: SlideData[] = Array.from({ length: template.slideCount }, (_, i) => {
      const preview = template.preview;
      if (!preview) {
        return {
          label: template.name,
          tag: '',
          title: '',
          body: '',
          bg: '#ffffff',
          fg: '#000000',
          ac: '#000000',
        };
      }

      return {
        label: template.name,
        tag: preview.tag || '',
        title: preview.title || '',
        body: preview.body || '',
        cta: preview.cta,
        bg: preview.bg,
        fg: preview.fg,
        ac: preview.ac,
        big: i === 0 ? 1 : undefined,
      };
    });

    dispatch({ type: 'LOAD_TEMPLATE', slides: templateSlides });
    setTemplateLibraryOpen(false);
  };

  const handlePlatformChange = (platformId: PlatformId) => {
    dispatch({ type: 'SET_PLATFORM', platform: platformId });
  };

  return (
    <div
      className={`${inter.className} relative h-screen overflow-hidden bg-[#f4f4f6] font-sans text-neutral-900`}
    >
      <style>{`::selection{background:#d9ff3f;color:#0b0b0f}`}</style>

      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(15,15,20,.08) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[620px] rounded-full bg-violet-400/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-10 h-[360px] w-[460px] rounded-full bg-lime-300/25 blur-[120px]" />

      {/* Canvas */}
      <Canvas
        slides={state.slides}
        selectedIndex={state.selectedIndex}
        zoom={state.zoom}
        onSelectSlide={(index) => dispatch({ type: 'SET_SELECTED', index })}
        aspectRatio={aspectRatio}
      />

      {/* Top bar */}
      <TopBar
        onOpenTemplates={() => setTemplateLibraryOpen(true)}
        selectedPlatform={state.platformId}
        onPlatformChange={handlePlatformChange}
        dropdownOpen={dropdownOpen}
        onDropdownToggle={setDropdownOpen}
      />

      {/* Inspector */}
      <Inspector
        slide={currentSlide}
        selectedIndex={state.selectedIndex}
        totalSlides={state.slides.length}
        activeTool={state.activeTool}
        onToolChange={(tool) => dispatch({ type: 'SET_TOOL', tool })}
        onSlideUpdate={(key, value) => patchSlide(key, value as never)}
      />

      {/* Bottom dock */}
      <BottomDock
        slides={state.slides}
        selectedIndex={state.selectedIndex}
        onSelectSlide={(index) => dispatch({ type: 'SET_SELECTED', index })}
        onAddSlide={() => dispatch({ type: 'ADD_SLIDE', after: state.selectedIndex })}
        aspectRatio={aspectRatio}
      />

      {/* Zoom */}
      <Zoom
        zoom={state.zoom}
        onZoomChange={(zoom) => dispatch({ type: 'SET_ZOOM', zoom })}
      />

      {/* Template Library Modal */}
      <TemplateLibrary
        open={templateLibraryOpen}
        onClose={() => setTemplateLibraryOpen(false)}
        templates={SAMPLE_TEMPLATES}
        onUse={handleUseTemplate}
      />
    </div>
  );
}
