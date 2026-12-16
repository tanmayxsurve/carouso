'use client';

import { useState, useRef } from 'react';
import { Label } from '@/components/ui/Label';
import { Input } from '@/components/ui/Input';
import { INPUT_STYLE } from '@/components/ui/constants';
import { Icon } from '@/components/ui/Icon';
import type { SlideData, ImageData } from '@/app/lib/types/slide';

type ContentToolProps = {
  slide: SlideData;
  onUpdate: (key: keyof SlideData, value: string | ImageData[]) => void;
};

export function ContentTool({ slide, onUpdate }: ContentToolProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasImages = slide.images && slide.images.length > 0;
  const replaceableImages = slide.images?.filter((img) => img.replaceable !== false) || [];

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !hasImages) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('Image size must be less than 10MB');
      return;
    }

    setUploading(true);

    try {
      // Convert image to data URL for preview (in production, upload to storage)
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;

        // Clone the images array
        const updatedImages = [...(slide.images || [])];

        // Find the image to replace (use selectedImageIndex)
        const imageToReplaceIndex = replaceableImages.length > 0
          ? slide.images!.findIndex(img => img.id === replaceableImages[selectedImageIndex]?.id)
          : -1;

        if (imageToReplaceIndex !== -1) {
          // Replace the image URL while keeping all other properties
          updatedImages[imageToReplaceIndex] = {
            ...updatedImages[imageToReplaceIndex],
            url: dataUrl,
          };

          // Update the slide with new images
          onUpdate('images', updatedImages);
        }

        setUploading(false);
      };

      reader.onerror = () => {
        alert('Failed to read image file');
        setUploading(false);
      };

      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
      setUploading(false);
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      {/* Image Upload Section */}
      <div className="space-y-3">
        <div className="flex gap-3 rounded-2xl border border-black/10 bg-white p-2.5">
          {hasImages && replaceableImages.length > 0 ? (
            <>
              <div
                className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-neutral-100"
                style={{
                  backgroundImage: `url(${replaceableImages[selectedImageIndex]?.url})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <div className="flex flex-1 flex-col justify-center gap-1.5">
                <button
                  onClick={handleUploadClick}
                  disabled={uploading}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-neutral-100 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-200 disabled:opacity-50"
                >
                  <Icon name="up" className="h-3.5 w-3.5" />
                  {uploading ? 'Uploading...' : 'Replace photo'}
                </button>
                <button className="rounded-lg py-1 text-xs text-neutral-500 hover:text-neutral-900">
                  Browse stock
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="h-16 w-16 shrink-0 rounded-xl" style={{ background: slide.bg }} />
              <div className="flex flex-1 flex-col justify-center gap-1.5">
                <button
                  disabled
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-neutral-100 py-1.5 text-xs font-medium text-neutral-400 cursor-not-allowed opacity-60"
                >
                  <Icon name="up" className="h-3.5 w-3.5 opacity-50" />
                  No images in slide
                </button>
                <button disabled className="rounded-lg py-1 text-xs text-neutral-400 cursor-not-allowed opacity-50">
                  Browse stock
                </button>
              </div>
            </>
          )}
        </div>

        {/* Image Selector - Show if slide has multiple replaceable images */}
        {replaceableImages.length > 1 && (
          <div className="space-y-2">
            <label className="text-xs font-medium text-neutral-700">
              Select image to replace ({replaceableImages.length} images)
            </label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {replaceableImages.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    selectedImageIndex === idx
                      ? 'border-lime-400 ring-2 ring-lime-200'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                  style={{ width: 60, height: 60 }}
                >
                  <div
                    className="h-full w-full bg-neutral-100"
                    style={{
                      backgroundImage: `url(${img.url})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs text-neutral-500">
              {replaceableImages[selectedImageIndex]?.alt || `Image ${selectedImageIndex + 1}`}
            </p>
          </div>
        )}

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Text Content Fields */}
      <Label text="Tagline">
        <Input
          placeholder="Tagline"
          value={slide.tag}
          onChange={(e) => onUpdate('tag', e.target.value)}
        />
      </Label>

      <Label text="Title">
        <Input
          placeholder="Title"
          value={slide.title}
          onChange={(e) => onUpdate('title', e.target.value)}
        />
      </Label>

      <Label text="Text">
        <textarea
          rows={4}
          className={INPUT_STYLE + ' resize-none'}
          placeholder="Body text..."
          value={slide.body}
          onChange={(e) => onUpdate('body', e.target.value)}
        />
      </Label>

      <Label text="Button">
        <Input
          placeholder="Button label"
          value={slide.cta || ''}
          onChange={(e) => onUpdate('cta', e.target.value)}
        />
      </Label>
    </>
  );
}
