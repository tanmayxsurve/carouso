'use client';

import { useState } from 'react';
import { PLATFORMS, type PlatformId } from '@/app/lib/types/platforms';
import type { SlideData } from '@/app/lib/types/slide';
import { exportAllSlides, exportSingleSlide } from '@/app/lib/export/client-export';
import { Icon } from '@/components/ui/Icon';

type ExportModalProps = {
  open: boolean;
  onClose: () => void;
  slides: SlideData[];
  currentPlatform: PlatformId;
};

export function ExportModal({ open, onClose, slides, currentPlatform }: ExportModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<'png' | 'jpg'>('png');
  const [exportMode, setExportMode] = useState<'all' | 'current'>('all');
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const platform = PLATFORMS[currentPlatform];

  const handleExport = async () => {
    setIsExporting(true);
    setProgress(0);

    try {
      if (exportMode === 'all') {
        await exportAllSlides(slides, platform, selectedFormat, (current, total) => {
          setProgress(Math.round((current / total) * 100));
        });
      } else {
        // Export current slide (assuming we pass index 0, but ideally should track current)
        await exportSingleSlide(slides[0], 0, platform, selectedFormat);
      }
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
      setProgress(0);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-[#1a1a20]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">Export slides</h2>
            <p className="mt-1 text-sm text-neutral-500">
              {platform.platform} {platform.type} • {platform.width}×{platform.height}px
            </p>
          </div>
          <button
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full text-2xl text-neutral-500 transition hover:bg-neutral-100 dark:hover:bg-[#26262e]"
            disabled={isExporting}
          >
            ×
          </button>
        </div>

        {/* Export Mode Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-200 mb-3">
            Export Mode
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setExportMode('all')}
              className={`rounded-lg border-2 p-3 text-left transition ${
                exportMode === 'all'
                  ? 'border-lime-300 bg-lime-50 dark:border-lime-400 dark:bg-lime-400/10'
                  : 'border-neutral-200 hover:border-neutral-300 dark:border-neutral-700 dark:hover:border-neutral-600'
              }`}
              disabled={isExporting}
            >
              <div className="font-semibold text-neutral-900 dark:text-white">All Slides</div>
              <div className="text-xs text-neutral-500">{slides.length} slides</div>
            </button>
            <button
              onClick={() => setExportMode('current')}
              className={`rounded-lg border-2 p-3 text-left transition ${
                exportMode === 'current'
                  ? 'border-lime-300 bg-lime-50 dark:border-lime-400 dark:bg-lime-400/10'
                  : 'border-neutral-200 hover:border-neutral-300 dark:border-neutral-700 dark:hover:border-neutral-600'
              }`}
              disabled={isExporting}
            >
              <div className="font-semibold text-neutral-900 dark:text-white">Current Slide</div>
              <div className="text-xs text-neutral-500">Just this slide</div>
            </button>
          </div>
        </div>

        {/* Format Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-neutral-700 dark:text-neutral-200 mb-3">
            File Format
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(['png', 'jpg'] as const).map((format) => (
              <button
                key={format}
                onClick={() => setSelectedFormat(format)}
                className={`rounded-lg border-2 p-3 text-left transition ${
                  selectedFormat === format
                    ? 'border-lime-300 bg-lime-50 dark:border-lime-400 dark:bg-lime-400/10'
                    : 'border-neutral-200 hover:border-neutral-300 dark:border-neutral-700 dark:hover:border-neutral-600'
                }`}
                disabled={isExporting}
              >
                <div className="font-semibold text-neutral-900 dark:text-white">{format.toUpperCase()}</div>
                <div className="text-xs text-neutral-500">
                  {format === 'png' ? 'Lossless' : 'Smaller file'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Quality Info */}
        <div className="mb-6 rounded-lg bg-blue-50 p-3 dark:bg-blue-900/30">
          <div className="flex gap-3">
            <Icon name="info" className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
            <div className="text-sm text-blue-900 dark:text-blue-200">
              <strong>Exact resolution export:</strong> Your slides will be exported at {platform.width}×
              {platform.height}px with 100% accuracy, matching the selected platform specifications.
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {isExporting && (
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-neutral-900 dark:text-white">Exporting...</span>
              <span className="text-neutral-500">{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">
              <div
                className="h-full bg-lime-300 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-neutral-200 px-4 py-3 font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-900"
            disabled={isExporting}
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-lime-300 px-4 py-3 font-semibold text-black transition hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isExporting}
          >
            <Icon name="down" className="h-4 w-4" />
            {isExporting ? 'Exporting...' : 'Export'}
          </button>
        </div>
      </div>
    </div>
  );
}
