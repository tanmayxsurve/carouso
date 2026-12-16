/**
 * Template Adapter
 *
 * Converts between UniversalTemplate (backend format) and SlideData (frontend format).
 * This is the bridge that keeps your frontend unchanged while supporting complex templates.
 */

import type { SlideData, ImageData } from '@/app/lib/types/slide';
import type { UniversalTemplate, TemplateSlide, Element } from './universal';
import type { PlatformId } from '@/app/lib/types/platforms';

export class TemplateAdapter {
  /**
   * Convert a UniversalTemplate to SlideData[] for the frontend
   * This extracts the mapped elements (tag, title, body, cta) and flattens
   * the complex template structure into simple SlideData objects.
   */
  static toSlideData(
    template: UniversalTemplate,
    platformId: PlatformId
  ): SlideData[] {
    return template.slides.map((slide, index) => {
      // Get platform overrides if they exist
      const overrides = slide.responsive?.[platformId];

      // For each slide, construct element IDs based on slide index
      // Pattern: "tag-N", "title-N", "body-N", "cta-N" where N is slide number
      const slideNum = index + 1;
      const tagElementId = `tag-${slideNum}`;
      const titleElementId = `title-${slideNum}`;
      const bodyElementId = `body-${slideNum}`;
      const ctaElementId = `cta-${slideNum}`;

      // Extract values from elements based on slide-specific IDs
      const tagElement = this.findElement(slide, tagElementId);
      const titleElement = this.findElement(slide, titleElementId);
      const bodyElement = this.findElement(slide, bodyElementId);
      const ctaElement = this.findElement(slide, ctaElementId);

      // Apply responsive overrides if they exist
      const resolvedTitle = this.resolveElement(titleElement, overrides?.elements?.[titleElementId]);
      const resolvedBody = this.resolveElement(bodyElement, overrides?.elements?.[bodyElementId]);
      const resolvedTag = this.resolveElement(tagElement, overrides?.elements?.[tagElementId]);
      const resolvedCta = this.resolveElement(ctaElement, overrides?.elements?.[ctaElementId]);

      // Extract image elements from the slide
      const images = this.extractImages(slide, slideNum);

      // Build SlideData
      const slideData: SlideData = {
        label: slide.label || `Slide ${index + 1}`,
        tag: this.extractTextContent(resolvedTag) || '',
        title: this.extractTextContent(resolvedTitle) || '',
        body: this.extractTextContent(resolvedBody) || '',
        cta: this.extractTextContent(resolvedCta),

        // Colors from background and elements
        bg: this.resolveBackground(slide.background, overrides?.background),
        fg: this.extractTextColor(resolvedTitle) || '#ffffff',
        ac: this.extractTextColor(resolvedTag) || '#d9ff3f',

        // Size hint from title element
        big: this.isBigTitle(resolvedTitle) ? 1 : undefined,

        // Images
        images: images.length > 0 ? images : undefined,
      };

      return slideData;
    });
  }

  /**
   * Update template with edited SlideData
   * When user edits in the frontend, we update the underlying template elements
   */
  static updateTemplateFromSlideData(
    template: UniversalTemplate,
    slideData: SlideData[],
    platformId: PlatformId
  ): UniversalTemplate {
    const updatedTemplate = JSON.parse(JSON.stringify(template)) as UniversalTemplate;

    slideData.forEach((slide, index) => {
      const templateSlide = updatedTemplate.slides[index];
      if (!templateSlide) return;

      // Update element content based on mappings
      if (template.mappings.tag) {
        this.updateElementContent(templateSlide, template.mappings.tag, slide.tag);
      }

      if (template.mappings.title) {
        this.updateElementContent(templateSlide, template.mappings.title, slide.title);
      }

      if (template.mappings.body) {
        this.updateElementContent(templateSlide, template.mappings.body, slide.body);
      }

      if (template.mappings.cta && slide.cta) {
        this.updateElementContent(templateSlide, template.mappings.cta, slide.cta);
      }

      // Update background
      templateSlide.background = this.parseBackground(slide.bg);

      // Update colors
      if (template.mappings.title) {
        this.updateElementColor(templateSlide, template.mappings.title, slide.fg);
      }

      if (template.mappings.tag) {
        this.updateElementColor(templateSlide, template.mappings.tag, slide.ac);
      }
    });

    return updatedTemplate;
  }

  /**
   * Helper: Find element by ID
   */
  private static findElement(slide: TemplateSlide, elementId?: string): Element | null {
    if (!elementId) return null;
    return slide.elements.find((el) => el.id === elementId) || null;
  }

  /**
   * Helper: Resolve element with overrides
   */
  private static resolveElement(element: Element | null, overrides?: Partial<Element>): Element | null {
    if (!element) return null;
    if (!overrides) return element;

    return {
      ...element,
      ...overrides,
      props: {
        ...element.props,
        ...(overrides.props || {}),
      },
    } as Element;
  }

  /**
   * Helper: Extract text content from element
   */
  private static extractTextContent(element: Element | null): string | undefined {
    if (!element || element.type !== 'text') return undefined;
    return (element.props as any).content;
  }

  /**
   * Helper: Extract text color from element
   */
  private static extractTextColor(element: Element | null): string | undefined {
    if (!element || element.type !== 'text') return undefined;
    return (element.props as any).color;
  }

  /**
   * Helper: Check if title is "big" (large font size)
   */
  private static isBigTitle(element: Element | null): boolean {
    if (!element || element.type !== 'text') return false;
    const fontSize = (element.props as any).fontSize || 36;
    return fontSize >= 60;
  }

  /**
   * Helper: Resolve background value
   */
  private static resolveBackground(
    background: { type: string; value: string },
    overrides?: Partial<{ type: string; value: string }>
  ): string {
    const resolved = overrides ? { ...background, ...overrides } : background;

    if (resolved.type === 'color') {
      return resolved.value;
    } else if (resolved.type === 'gradient') {
      return resolved.value;
    } else if (resolved.type === 'image') {
      return `url(${resolved.value})`;
    }

    return '#ffffff';
  }

  /**
   * Helper: Parse background string back to structured format
   */
  private static parseBackground(bg: string): { type: 'color' | 'gradient' | 'image'; value: string } {
    if (bg.startsWith('linear-gradient') || bg.startsWith('radial-gradient')) {
      return { type: 'gradient', value: bg };
    } else if (bg.startsWith('url(')) {
      return { type: 'image', value: bg.replace(/^url\(|\)$/g, '') };
    } else {
      return { type: 'color', value: bg };
    }
  }

  /**
   * Helper: Update element content
   */
  private static updateElementContent(
    slide: TemplateSlide,
    elementId: string,
    content: string
  ): void {
    const element = slide.elements.find((el) => el.id === elementId);
    if (element && element.type === 'text') {
      (element.props as any).content = content;
    }
  }

  /**
   * Helper: Update element color
   */
  private static updateElementColor(
    slide: TemplateSlide,
    elementId: string,
    color: string
  ): void {
    const element = slide.elements.find((el) => el.id === elementId);
    if (element && element.type === 'text') {
      (element.props as any).color = color;
    }
  }

  /**
   * Helper: Extract image elements from slide
   */
  private static extractImages(slide: TemplateSlide, slideNum: number): ImageData[] {
    return slide.elements
      .filter((el) => el.type === 'image')
      .map((el) => {
        const props = el.props as any;
        return {
          id: el.id,
          url: props.src || '',
          x: el.x,
          y: el.y,
          width: el.width,
          height: el.height,
          borderRadius: props.borderRadius || 0,
          objectFit: props.fit || 'cover',
          alt: props.alt || '',
          replaceable: props.placeholder !== false, // default to replaceable
        };
      });
  }

  /**
   * Generate preview data for template library
   */
  static generatePreview(template: UniversalTemplate, platformId: PlatformId) {
    const slideData = this.toSlideData(template, platformId);
    const firstSlide = slideData[0];

    if (!firstSlide) {
      return null;
    }

    return {
      bg: firstSlide.bg,
      fg: firstSlide.fg,
      ac: firstSlide.ac,
      tag: firstSlide.tag,
      title: firstSlide.title,
      body: firstSlide.body,
      cta: firstSlide.cta,
    };
  }
}
