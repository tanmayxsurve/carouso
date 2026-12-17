'use client';

import { useState, useEffect } from 'react';
import { Inter } from 'next/font/google';
import { useEditor } from '@/hooks/useEditor';
import { BLANK_SLIDES } from '@/app/lib/templates/blank';
import { Canvas } from '@/components/editor/Canvas';
import { TopBar } from '@/components/editor/TopBar';
import { Inspector } from '@/components/editor/Inspector';
import { BottomDock } from '@/components/editor/BottomDock';
import { Zoom } from '@/components/editor/Zoom';
import TemplateLibrary, { type Template } from '@/components/TemplateLibrary';
import { ExportModal } from '@/components/editor/ExportModal';
import { PLATFORMS, type PlatformId } from '@/app/lib/types/platforms';
import { loadTemplates, convertTemplate } from '@/app/lib/templates/loader';
import type { TemplateMetadata } from '@/app/lib/templates/universal';

const inter = Inter({ subsets: ['latin'] });

export default function EditorPage() {
  const editor = useEditor(BLANK_SLIDES);
  const { state, dispatch, currentSlide, patchSlide } = editor;
  const [templateLibraryOpen, setTemplateLibraryOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [templatesLoading, setTemplatesLoading] = useState(false);

  const currentPlatform = PLATFORMS[state.platformId];
  const aspectRatio = currentPlatform.height / currentPlatform.width;

  // Load templates from API when component mounts
  useEffect(() => {
    async function fetchTemplates() {
      setTemplatesLoading(true);
      try {
        const metadata = await loadTemplates();

        // Convert metadata to Template format for TemplateLibrary component
        const convertedTemplates: Template[] = await Promise.all(
          metadata.map(async (meta: TemplateMetadata) => {
            // Generate preview by converting the template
            const result = await convertTemplate(meta.id, state.platformId);

            return {
              id: meta.id,
              name: meta.name,
              platforms: meta.platforms,
              styles: meta.tags || [],
              slideCount: meta.slideCount,
              featured: meta.featured || false,
              description: meta.description,
              thumbnailUrl: meta.thumbnailUrl,
              preview: result?.template.preview,
              slides: result?.slides, // Include actual slide data for preview
            };
          })
        );

        setTemplates(convertedTemplates);
      } catch (error) {
        console.error('Failed to load templates:', error);
      } finally {
        setTemplatesLoading(false);
      }
    }

    fetchTemplates();
  }, [state.platformId]);

  const handleUseTemplate = async (template: Template) => {
    try {
      // Load template from API and convert to SlideData
      const result = await convertTemplate(template.id, state.platformId);

      if (result && result.slides) {
        dispatch({ type: 'LOAD_TEMPLATE', slides: result.slides });
        setTemplateLibraryOpen(false);
      } else {
        console.error('Failed to convert template');
      }
    } catch (error) {
      console.error('Error loading template:', error);
    }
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
        onExport={() => setExportModalOpen(true)}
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
        templates={templates}
        onUse={handleUseTemplate}
        loading={templatesLoading}
      />

      {/* Export Modal */}
      <ExportModal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        slides={state.slides}
        currentPlatform={state.platformId}
      />
    </div>
  );
}
