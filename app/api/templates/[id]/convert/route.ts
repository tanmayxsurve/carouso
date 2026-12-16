/**
 * Template Conversion API Route
 *
 * POST /api/templates/[id]/convert
 * Converts a UniversalTemplate to SlideData[] for the frontend
 *
 * Request body:
 * {
 *   platformId: PlatformId
 * }
 *
 * Response:
 * {
 *   slides: SlideData[],
 *   template: TemplateMetadata
 * }
 */

import { NextRequest, NextResponse } from 'next/server';
import { DEMO_TEMPLATE } from '@/app/lib/templates/demo';
import { MIDNIGHT_SUNSET_TEMPLATE } from '@/app/lib/templates/midnight-sunset';
import { EDITORIAL_PHOTO_TEMPLATE } from '@/app/lib/templates/editorial-photo';
import { AFTERHOURS_BOLD_TEMPLATE } from '@/app/lib/templates/afterhours-bold';
import { TemplateAdapter } from '@/app/lib/templates/adapter';
import type { UniversalTemplate } from '@/app/lib/templates/universal';
import type { PlatformId } from '@/app/lib/types/platforms';

// In-memory template store for demo
const TEMPLATES_STORE: Record<string, UniversalTemplate> = {
  [DEMO_TEMPLATE.id]: DEMO_TEMPLATE,
  [MIDNIGHT_SUNSET_TEMPLATE.id]: MIDNIGHT_SUNSET_TEMPLATE,
  [EDITORIAL_PHOTO_TEMPLATE.id]: EDITORIAL_PHOTO_TEMPLATE,
  [AFTERHOURS_BOLD_TEMPLATE.id]: AFTERHOURS_BOLD_TEMPLATE,
};

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const templateId = resolvedParams.id;
    const { platformId } = await request.json();

    // Validate inputs
    if (!templateId) {
      return NextResponse.json(
        { error: 'Template ID is required' },
        { status: 400 }
      );
    }

    if (!platformId) {
      return NextResponse.json(
        { error: 'Platform ID is required' },
        { status: 400 }
      );
    }

    // Load template from store (TODO: load from database)
    const template = TEMPLATES_STORE[templateId];
    if (!template) {
      return NextResponse.json(
        { error: 'Template not found' },
        { status: 404 }
      );
    }

    // Validate platform is supported by template
    if (!template.platforms.includes(platformId)) {
      return NextResponse.json(
        {
          error: `Template does not support platform: ${platformId}`,
          supportedPlatforms: template.platforms,
        },
        { status: 400 }
      );
    }

    // Convert template to SlideData
    const slides = TemplateAdapter.toSlideData(template, platformId as PlatformId);

    // Generate preview for template library
    const preview = TemplateAdapter.generatePreview(template, platformId as PlatformId);

    return NextResponse.json({
      slides,
      template: {
        id: template.id,
        name: template.name,
        description: template.description,
        author: template.author,
        platforms: template.platforms,
        featured: template.featured,
        slideCount: template.slides.length,
        version: template.version,
        preview,
      },
    });
  } catch (error) {
    console.error('Template conversion error:', error);
    return NextResponse.json(
      { error: 'Failed to convert template' },
      { status: 500 }
    );
  }
}
