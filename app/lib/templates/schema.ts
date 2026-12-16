/**
 * Template Schema Validation
 *
 * Uses Zod to validate that templates conform to the universal schema.
 * This catches errors before templates are stored in the database.
 */

import { z } from 'zod';

// Text props schema
const TextPropsSchema = z.object({
  content: z.string(),
  fontFamily: z.string(),
  fontSize: z.number().positive(),
  fontWeight: z.number().min(100).max(900),
  color: z.string().regex(/^#[0-9A-F]{6}$|^rgba?/i),
  align: z.enum(['left', 'center', 'right']).optional(),
  lineHeight: z.number().positive().optional(),
  letterSpacing: z.number().optional(),
  textTransform: z.enum(['none', 'uppercase', 'lowercase', 'capitalize']).optional(),
  maxLines: z.number().positive().optional(),
  background: z.string().optional(),
  padding: z.number().optional(),
  borderRadius: z.number().optional(),
  opacity: z.number().min(0).max(1).optional(),
});

// Image props schema
const ImagePropsSchema = z.object({
  src: z.string(),
  fit: z.enum(['cover', 'contain', 'fill']).optional(),
  crop: z.object({
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
  }).optional(),
  filters: z.object({
    brightness: z.number().optional(),
    contrast: z.number().optional(),
    saturate: z.number().optional(),
    blur: z.number().optional(),
  }).optional(),
  borderRadius: z.number().optional(),
  placeholder: z.boolean().optional(),
});

// Shape props schema
const ShapePropsSchema = z.object({
  shape: z.enum(['rectangle', 'circle', 'ellipse', 'polygon', 'line']),
  fill: z.string().optional(),
  stroke: z.string().optional(),
  strokeWidth: z.number().optional(),
  borderRadius: z.number().optional(),
  points: z.array(z.number()).optional(),
  gradient: z.object({
    type: z.enum(['linear', 'radial']),
    stops: z.array(z.object({
      offset: z.number().min(0).max(1),
      color: z.string(),
    })),
  }).optional(),
  shadow: z.object({
    offsetX: z.number(),
    offsetY: z.number(),
    blur: z.number(),
    color: z.string(),
  }).optional(),
});

// SVG props schema
const SVGPropsSchema = z.object({
  path: z.string(),
  fill: z.string().optional(),
  stroke: z.string().optional(),
  strokeWidth: z.number().optional(),
  viewBox: z.string().optional(),
});

// Group props schema
const GroupPropsSchema = z.object({
  children: z.array(z.string()),
  clipPath: z.string().optional(),
});

// Element schema (discriminated union by type)
const ElementSchema = z.union([
  z.object({
    id: z.string(),
    type: z.literal('text'),
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
    rotation: z.number().optional(),
    scale: z.object({ x: z.number(), y: z.number() }).optional(),
    opacity: z.number().min(0).max(1).optional(),
    visible: z.boolean().optional(),
    zIndex: z.number().optional(),
    props: TextPropsSchema,
    locked: z.boolean().optional(),
    editable: z.boolean().optional(),
  }),
  z.object({
    id: z.string(),
    type: z.literal('image'),
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
    rotation: z.number().optional(),
    scale: z.object({ x: z.number(), y: z.number() }).optional(),
    opacity: z.number().min(0).max(1).optional(),
    visible: z.boolean().optional(),
    zIndex: z.number().optional(),
    props: ImagePropsSchema,
    locked: z.boolean().optional(),
    editable: z.boolean().optional(),
  }),
  z.object({
    id: z.string(),
    type: z.literal('shape'),
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
    rotation: z.number().optional(),
    scale: z.object({ x: z.number(), y: z.number() }).optional(),
    opacity: z.number().min(0).max(1).optional(),
    visible: z.boolean().optional(),
    zIndex: z.number().optional(),
    props: ShapePropsSchema,
    locked: z.boolean().optional(),
    editable: z.boolean().optional(),
  }),
  z.object({
    id: z.string(),
    type: z.literal('svg'),
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
    rotation: z.number().optional(),
    scale: z.object({ x: z.number(), y: z.number() }).optional(),
    opacity: z.number().min(0).max(1).optional(),
    visible: z.boolean().optional(),
    zIndex: z.number().optional(),
    props: SVGPropsSchema,
    locked: z.boolean().optional(),
    editable: z.boolean().optional(),
  }),
  z.object({
    id: z.string(),
    type: z.literal('group'),
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
    rotation: z.number().optional(),
    scale: z.object({ x: z.number(), y: z.number() }).optional(),
    opacity: z.number().min(0).max(1).optional(),
    visible: z.boolean().optional(),
    zIndex: z.number().optional(),
    props: GroupPropsSchema,
    locked: z.boolean().optional(),
    editable: z.boolean().optional(),
  }),
]);

// Template asset schema
const TemplateAssetSchema = z.object({
  id: z.string(),
  type: z.enum(['image', 'font', 'svg', 'video']),
  url: z.string().url(),
  metadata: z.object({
    width: z.number().optional(),
    height: z.number().optional(),
    format: z.string().optional(),
    license: z.string().optional(),
    alt: z.string().optional(),
  }).optional(),
});

// Template slide schema
const TemplateSildeSchema = z.object({
  id: z.string(),
  type: z.enum(['cover', 'content', 'quote', 'image', 'cta', 'custom']).optional(),
  label: z.string().optional(),
  background: z.object({
    type: z.enum(['color', 'gradient', 'image']),
    value: z.string(),
  }),
  elements: z.array(ElementSchema),
  responsive: z.record(
    z.string(),
    z.object({
      background: z.object({
        type: z.enum(['color', 'gradient', 'image']).optional(),
        value: z.string().optional(),
      }).optional(),
      elements: z.record(z.string(), z.any()).optional(), // Simplified to z.any() for partial overrides
    })
  ).optional(),
});

// Full universal template schema
export const UniversalTemplateSchema = z.object({
  id: z.string(),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  name: z.string().min(1).max(255),
  description: z.string().max(1000).optional(),
  author: z.string().optional(),
  category: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),

  tokens: z.object({
    colors: z.record(z.string(), z.string()),
    fonts: z.array(z.object({
      name: z.string(),
      weights: z.array(z.number()),
      assetId: z.string().optional(),
    })),
    spacing: z.record(z.string(), z.number()),
  }),

  assets: z.array(TemplateAssetSchema),
  platforms: z.array(z.string()).min(1),
  slides: z.array(TemplateSildeSchema).min(1),

  mappings: z.object({
    tag: z.string().optional(),
    title: z.string().optional(),
    body: z.string().optional(),
    cta: z.string().optional(),
    images: z.array(z.string()).optional(),
  }),

  featured: z.boolean().optional(),
  thumbnailUrl: z.string().url().optional(),
  previewUrls: z.array(z.string().url()).optional(),
});

export type UniversalTemplateInput = z.infer<typeof UniversalTemplateSchema>;

/**
 * Validate a template
 */
export function validateTemplate(data: unknown) {
  try {
    const result = UniversalTemplateSchema.parse(data);
    return { valid: true, data: result, errors: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        valid: false,
        data: null,
        errors: (error as z.ZodError).issues.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
          code: err.code,
        })),
      };
    }
    return {
      valid: false,
      data: null,
      errors: [{ path: 'unknown', message: 'Validation failed', code: 'unknown' }],
    };
  }
}
