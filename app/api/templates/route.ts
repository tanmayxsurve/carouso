/**
 * Template API Route - GET all templates
 *
 * GET /api/templates
 * GET /api/templates?featured=true
 * GET /api/templates?platform=instagram_feed_portrait
 */

import { NextRequest, NextResponse } from 'next/server';
import { DEMO_TEMPLATE } from '@/app/lib/templates/demo';
import { MIDNIGHT_SUNSET_TEMPLATE } from '@/app/lib/templates/midnight-sunset';
import { EDITORIAL_PHOTO_TEMPLATE } from '@/app/lib/templates/editorial-photo';
import { AFTERHOURS_BOLD_TEMPLATE } from '@/app/lib/templates/afterhours-bold';
import type { UniversalTemplate } from '@/app/lib/templates/universal';

// In-memory template store for demo (will be replaced with database)
const TEMPLATES_STORE: Record<string, UniversalTemplate> = {
  [DEMO_TEMPLATE.id]: DEMO_TEMPLATE,
  [MIDNIGHT_SUNSET_TEMPLATE.id]: MIDNIGHT_SUNSET_TEMPLATE,
  [EDITORIAL_PHOTO_TEMPLATE.id]: EDITORIAL_PHOTO_TEMPLATE,
  [AFTERHOURS_BOLD_TEMPLATE.id]: AFTERHOURS_BOLD_TEMPLATE,
};

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const featured = searchParams.get('featured') === 'true';
    const platform = searchParams.get('platform');

    let templates = Object.values(TEMPLATES_STORE);

    // Filter by featured
    if (featured) {
      templates = templates.filter((t) => t.featured);
    }

    // Filter by platform
    if (platform) {
      templates = templates.filter((t) => t.platforms.includes(platform));
    }

    // Return template metadata (lighter weight)
    const metadata = templates.map((t) => ({
      id: t.id,
      name: t.name,
      description: t.description,
      author: t.author,
      platforms: t.platforms,
      featured: t.featured,
      thumbnailUrl: t.thumbnailUrl,
      slideCount: t.slides.length,
      version: t.version,
      tags: t.tags,
      category: t.category,
      createdAt: new Date().toISOString(), // TODO: Track from DB
      updatedAt: new Date().toISOString(),
    }));

    return NextResponse.json({ templates: metadata });
  } catch (error) {
    console.error('Failed to fetch templates:', error);
    return NextResponse.json(
      { error: 'Failed to fetch templates' },
      { status: 500 }
    );
  }
}
