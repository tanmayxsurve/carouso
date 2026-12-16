/**
 * Universal Template System - Type Definitions
 *
 * This defines the complete JSON schema for templates.
 * Templates are stored in the database as JSONB and converted
 * to SlideData[] for the frontend via the adapter.
 */

export type UniversalTemplate = {
  // Metadata
  id: string;
  version: string;
  name: string;
  description?: string;
  author?: string;
  category?: string[];
  tags?: string[];

  // Design system tokens
  tokens: {
    colors: Record<string, string>;
    fonts: {
      name: string;
      weights: number[];
      assetId?: string;
    }[];
    spacing: Record<string, number>;
  };

  // Asset manifest (images, fonts, SVGs, etc.)
  assets: TemplateAsset[];

  // Supported platforms
  platforms: string[];

  // Slide definitions
  slides: TemplateSlide[];

  // Field mappings (which elements map to SlideData fields)
  mappings: {
    tag?: string;
    title?: string;
    body?: string;
    cta?: string;
    images?: string[];
  };

  // Metadata for template library
  featured?: boolean;
  thumbnailUrl?: string;
  previewUrls?: string[];
};

export type TemplateAsset = {
  id: string;
  type: 'image' | 'font' | 'svg' | 'video';
  url: string;
  metadata?: {
    width?: number;
    height?: number;
    format?: string;
    license?: string;
    alt?: string;
  };
};

export type TemplateSlide = {
  id: string;
  type?: 'cover' | 'content' | 'quote' | 'image' | 'cta' | 'custom';
  label?: string;

  // Background
  background: {
    type: 'color' | 'gradient' | 'image';
    value: string;
  };

  // Elements on this slide
  elements: Element[];

  // Platform-specific overrides
  responsive?: {
    [platformId: string]: {
      background?: Partial<{ type: string; value: string }>;
      elements?: {
        [elementId: string]: Partial<Element>;
      };
    };
  };
};

export type Element = {
  id: string;
  type: 'text' | 'image' | 'shape' | 'svg' | 'group';

  // Transform
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  scale?: { x: number; y: number };

  // Appearance
  opacity?: number;
  visible?: boolean;
  zIndex?: number;

  // Type-specific properties
  props: TextProps | ImageProps | ShapeProps | SVGProps | GroupProps;

  // Editing constraints
  locked?: boolean;
  editable?: boolean;
};

export type TextProps = {
  content: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  align?: 'left' | 'center' | 'right';
  lineHeight?: number;
  letterSpacing?: number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  maxLines?: number;
  background?: string;
  padding?: number;
  borderRadius?: number;
  opacity?: number; // Added opacity support
};

export type ImageProps = {
  src: string; // Asset ID
  fit?: 'cover' | 'contain' | 'fill';
  crop?: { x: number; y: number; width: number; height: number };
  filters?: {
    brightness?: number;
    contrast?: number;
    saturate?: number;
    blur?: number;
  };
  borderRadius?: number;
  placeholder?: boolean;
  alt?: string;
};

export type ShapeProps = {
  shape: 'rectangle' | 'circle' | 'ellipse' | 'polygon' | 'line';
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  borderRadius?: number;
  points?: number[];
  gradient?: {
    type: 'linear' | 'radial';
    stops: { offset: number; color: string }[];
  };
  shadow?: {
    offsetX: number;
    offsetY: number;
    blur: number;
    color: string;
  };
};

export type SVGProps = {
  path: string; // SVG path data or asset ID
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  viewBox?: string;
};

export type GroupProps = {
  children: string[]; // Element IDs
  clipPath?: string;
};

/**
 * Template metadata for listing (lighter weight than full template)
 */
export type TemplateMetadata = {
  id: string;
  name: string;
  description?: string;
  author?: string;
  platforms: string[];
  featured?: boolean;
  thumbnailUrl?: string;
  slideCount: number;
  version: string;
  tags?: string[];
  category?: string[];
  createdAt: string;
  updatedAt: string;
};
