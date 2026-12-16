/**
 * Template Loader Utility
 *
 * Client-side utilities for loading templates from the API
 */

import type { TemplateMetadata } from './universal';
import type { SlideData } from '@/app/lib/types/slide';
import type { PlatformId } from '@/app/lib/types/platforms';

export type LoadedTemplate = {
  slides: SlideData[];
  template: TemplateMetadata & {
    preview?: {
      bg: string;
      fg: string;
      ac: string;
      tag?: string;
      title?: string;
      body?: string;
      cta?: string;
    };
  };
};

/**
 * Load all templates (metadata only)
 */
export async function loadTemplates(options?: {
  featured?: boolean;
  platform?: string;
}): Promise<TemplateMetadata[]> {
  try {
    const params = new URLSearchParams();
    if (options?.featured) params.set('featured', 'true');
    if (options?.platform) params.set('platform', options.platform);

    const response = await fetch(`/api/templates?${params.toString()}`);
    if (!response.ok) {
      throw new Error('Failed to load templates');
    }

    const data = await response.json();
    return data.templates;
  } catch (error) {
    console.error('Error loading templates:', error);
    return [];
  }
}

/**
 * Convert a template to SlideData for the given platform
 */
export async function convertTemplate(
  templateId: string,
  platformId: PlatformId
): Promise<LoadedTemplate | null> {
  try {
    const response = await fetch(`/api/templates/${templateId}/convert`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ platformId }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Template conversion failed:', error);
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error converting template:', error);
    return null;
  }
}

/**
 * Load a template by ID and convert it for the given platform
 * This is a convenience method that combines loading + conversion
 */
export async function loadTemplate(
  templateId: string,
  platformId: PlatformId
): Promise<SlideData[] | null> {
  const result = await convertTemplate(templateId, platformId);
  return result ? result.slides : null;
}
