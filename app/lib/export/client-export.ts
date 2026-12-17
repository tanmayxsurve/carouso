/**
 * Client-side export utility using Canvas API
 * Renders slides at exact platform resolution matching the preview exactly
 */

import type { SlideData } from '@/app/lib/types/slide';
import type { PlatformConfig } from '@/app/lib/types/platforms';

type ExportFormat = 'png' | 'jpg';

/**
 * Load an image and return a promise that resolves to an HTMLImageElement
 */
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => {
      console.warn(`Failed to load image: ${src}`);
      resolve(img); // Resolve anyway to continue export
    };
    img.src = src;
  });
}

/**
 * Draw text with line wrapping and return the total height used
 */
function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines?: number
): number {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine + (currentLine ? ' ' : '') + word;
    const metrics = ctx.measureText(testLine);

    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  // Limit lines if maxLines is specified
  const linesToDraw = maxLines ? lines.slice(0, maxLines) : lines;

  for (let i = 0; i < linesToDraw.length; i++) {
    ctx.fillText(linesToDraw[i], x, y + i * lineHeight);
  }

  return linesToDraw.length * lineHeight;
}

/**
 * Parse CSS gradient and fill canvas
 */
function fillGradient(
  ctx: CanvasRenderingContext2D,
  gradientStr: string,
  width: number,
  height: number
): void {
  // Simple linear gradient parser
  const linearMatch = gradientStr.match(/linear-gradient\((.*)\)/);
  if (linearMatch) {
    const parts = linearMatch[1].split(',').map(s => s.trim());

    // Check if first part is a direction
    let angle = 180; // default to bottom
    let colorStops = parts;

    if (parts[0].includes('deg')) {
      angle = parseFloat(parts[0]);
      colorStops = parts.slice(1);
    } else if (parts[0].includes('to')) {
      // Handle "to right", "to bottom", etc.
      const direction = parts[0];
      if (direction.includes('right')) angle = 90;
      else if (direction.includes('left')) angle = 270;
      else if (direction.includes('top')) angle = 0;
      else angle = 180; // bottom
      colorStops = parts.slice(1);
    }

    // Convert angle to x,y coordinates
    const angleRad = ((angle - 90) * Math.PI) / 180;
    const x1 = width / 2 + Math.cos(angleRad) * width / 2;
    const y1 = height / 2 + Math.sin(angleRad) * height / 2;
    const x2 = width / 2 - Math.cos(angleRad) * width / 2;
    const y2 = height / 2 - Math.sin(angleRad) * height / 2;

    const gradient = ctx.createLinearGradient(x1, y1, x2, y2);

    // Parse color stops
    colorStops.forEach((stop, index) => {
      const color = stop.trim();
      const position = index / (colorStops.length - 1);
      gradient.addColorStop(position, color);
    });

    ctx.fillStyle = gradient;
  } else {
    // Fallback to solid color
    ctx.fillStyle = gradientStr;
  }

  ctx.fillRect(0, 0, width, height);
}

/**
 * Export a single slide as image using Canvas API
 * Matches the exact layout of the Slide component
 */
export async function exportSlide(
  slide: SlideData,
  index: number,
  platform: PlatformConfig,
  format: ExportFormat = 'png'
): Promise<Blob> {
  // Create canvas at exact platform resolution
  const canvas = document.createElement('canvas');
  canvas.width = platform.width;
  canvas.height = platform.height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Failed to get canvas context');
  }

  // Calculate scale from base 360px design to actual platform width
  const scale = platform.width / 360;

  // Draw background
  if (slide.bg.startsWith('linear-gradient') || slide.bg.startsWith('radial-gradient')) {
    fillGradient(ctx, slide.bg, platform.width, platform.height);
  } else {
    ctx.fillStyle = slide.bg;
    ctx.fillRect(0, 0, platform.width, platform.height);
  }

  // Load and draw images
  if (slide.images && slide.images.length > 0) {
    for (const img of slide.images) {
      try {
        const imgElement = await loadImage(img.url);

        if (imgElement.complete && imgElement.naturalWidth > 0) {
          const x = img.x * scale;
          const y = img.y * scale;
          const width = img.width * scale;
          const height = img.height * scale;
          const borderRadius = (img.borderRadius || 0) * scale;

          ctx.save();

          // Create clipping path for border radius
          if (borderRadius > 0) {
            ctx.beginPath();
            const radius = Math.min(borderRadius, width / 2, height / 2);
            ctx.moveTo(x + radius, y);
            ctx.lineTo(x + width - radius, y);
            ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
            ctx.lineTo(x + width, y + height - radius);
            ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
            ctx.lineTo(x + radius, y + height);
            ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
            ctx.lineTo(x, y + radius);
            ctx.quadraticCurveTo(x, y, x + radius, y);
            ctx.closePath();
            ctx.clip();
          }

          // Handle object-fit
          if (img.objectFit === 'cover') {
            const imgAspect = imgElement.naturalWidth / imgElement.naturalHeight;
            const boxAspect = width / height;
            let sx = 0, sy = 0, sw = imgElement.naturalWidth, sh = imgElement.naturalHeight;

            if (imgAspect > boxAspect) {
              // Image is wider, crop width
              sw = imgElement.naturalHeight * boxAspect;
              sx = (imgElement.naturalWidth - sw) / 2;
            } else {
              // Image is taller, crop height
              sh = imgElement.naturalWidth / boxAspect;
              sy = (imgElement.naturalHeight - sh) / 2;
            }

            ctx.drawImage(imgElement, sx, sy, sw, sh, x, y, width, height);
          } else if (img.objectFit === 'contain') {
            const imgAspect = imgElement.naturalWidth / imgElement.naturalHeight;
            const boxAspect = width / height;
            let drawWidth = width;
            let drawHeight = height;
            let drawX = x;
            let drawY = y;

            if (imgAspect > boxAspect) {
              drawHeight = width / imgAspect;
              drawY = y + (height - drawHeight) / 2;
            } else {
              drawWidth = height * imgAspect;
              drawX = x + (width - drawWidth) / 2;
            }

            ctx.drawImage(imgElement, drawX, drawY, drawWidth, drawHeight);
          } else {
            // Default: fill/stretch
            ctx.drawImage(imgElement, x, y, width, height);
          }

          ctx.restore();
        }
      } catch (error) {
        console.warn(`Failed to draw image:`, error);
      }
    }
  }

  // Text content layer - matching Slide component layout
  // padding: 32px scaled
  const padding = 32 * scale;
  const contentX = padding;
  const contentY = padding;
  const contentWidth = platform.width - padding * 2;
  const contentHeight = platform.height - padding * 2;

  // Set text rendering properties
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  // Draw tag at top (matching: top of flexbox)
  if (slide.tag) {
    ctx.fillStyle = slide.ac;
    ctx.font = `800 ${10 * scale}px Inter, system-ui, sans-serif`;
    ctx.fillText(slide.tag.toUpperCase(), contentX, contentY);
  }

  // Calculate bottom section height to position it correctly
  // This section contains: title + body + cta
  const titleFontSize = slide.big ? 88 * scale : 36 * scale;
  const titleLineHeight = titleFontSize * 0.95;

  // Set up title font to measure
  ctx.font = `900 ${titleFontSize}px Inter, system-ui, sans-serif`;

  // Calculate title lines
  const words = slide.title.split(' ');
  const titleLines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine + (currentLine ? ' ' : '') + word;
    const metrics = ctx.measureText(testLine);

    if (metrics.width > contentWidth && currentLine) {
      titleLines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) {
    titleLines.push(currentLine);
  }

  const titleHeight = titleLines.length * titleLineHeight;

  // Calculate body height
  let bodyHeight = 0;
  if (slide.body) {
    const bodyFontSize = 13 * scale;
    const bodyLineHeight = bodyFontSize * 1.4; // leading-snug = 1.4
    // Estimate 3 lines max for body
    bodyHeight = 12 * scale + bodyLineHeight * 3; // mt-3 + 3 lines
  }

  // Calculate CTA height
  let ctaHeight = 0;
  if (slide.cta !== undefined) {
    ctaHeight = 16 * scale + (11 * scale + 8 * scale); // mt-4 + height
  }

  // Total bottom section height
  const bottomSectionHeight = titleHeight + bodyHeight + ctaHeight;

  // Position bottom section at the bottom (matching justify-between)
  const bottomSectionY = platform.height - padding - bottomSectionHeight;

  // Draw title
  ctx.fillStyle = slide.fg;
  ctx.font = `900 ${titleFontSize}px Inter, system-ui, sans-serif`;

  let currentY = bottomSectionY;
  for (const line of titleLines) {
    ctx.fillText(line, contentX, currentY);
    currentY += titleLineHeight;
  }

  // Draw body
  if (slide.body) {
    currentY += 12 * scale; // mt-3
    ctx.fillStyle = slide.fg;
    ctx.globalAlpha = 0.8;
    ctx.font = `400 ${13 * scale}px Inter, system-ui, sans-serif`;

    const bodyLineHeight = 13 * scale * 1.4;
    drawWrappedText(ctx, slide.body, contentX, currentY, contentWidth, bodyLineHeight, 3);

    ctx.globalAlpha = 1.0;
    currentY += bodyLineHeight * 3; // Approximate 3 lines
  }

  // Draw CTA
  if (slide.cta !== undefined && slide.cta) {
    currentY += 16 * scale; // mt-4

    const ctaFontSize = 11 * scale;
    const ctaPaddingX = 12 * scale; // px-3
    const ctaPaddingY = 4 * scale;  // py-1
    const ctaBorderRadius = 9999 * scale; // rounded-full

    ctx.font = `700 ${ctaFontSize}px Inter, system-ui, sans-serif`;
    const ctaMetrics = ctx.measureText(slide.cta);

    // Calculate button dimensions
    const ctaTextWidth = ctaMetrics.width;
    const ctaBoxWidth = ctaTextWidth + ctaPaddingX * 2;
    const ctaBoxHeight = ctaFontSize + ctaPaddingY * 2;

    // Draw CTA background (rounded pill button)
    ctx.fillStyle = slide.ac;
    ctx.beginPath();

    // Use actual border radius (pill shape = height/2)
    const radius = Math.min(ctaBorderRadius, ctaBoxHeight / 2);

    // Draw rounded rectangle
    ctx.moveTo(contentX + radius, currentY);
    ctx.lineTo(contentX + ctaBoxWidth - radius, currentY);
    ctx.arc(contentX + ctaBoxWidth - radius, currentY + radius, radius, -Math.PI / 2, 0);
    ctx.lineTo(contentX + ctaBoxWidth, currentY + ctaBoxHeight - radius);
    ctx.arc(contentX + ctaBoxWidth - radius, currentY + ctaBoxHeight - radius, radius, 0, Math.PI / 2);
    ctx.lineTo(contentX + radius, currentY + ctaBoxHeight);
    ctx.arc(contentX + radius, currentY + ctaBoxHeight - radius, radius, Math.PI / 2, Math.PI);
    ctx.lineTo(contentX, currentY + radius);
    ctx.arc(contentX + radius, currentY + radius, radius, Math.PI, (3 * Math.PI) / 2);
    ctx.closePath();
    ctx.fill();

    // Draw CTA text (vertically centered and horizontally positioned)
    ctx.fillStyle = '#0b0b0f';
    ctx.font = `700 ${ctaFontSize}px Inter, system-ui, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(slide.cta, contentX + ctaPaddingX, currentY + ctaBoxHeight / 2);
  }

  // Draw slide number (absolute positioned at top-right)
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = slide.fg;
  ctx.font = `600 ${11 * scale}px Inter, system-ui, sans-serif`;
  ctx.textAlign = 'right';
  ctx.fillText(
    String(index + 1).padStart(2, '0'),
    platform.width - 20 * scale,
    20 * scale
  );
  ctx.globalAlpha = 1.0;

  // Convert canvas to blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to convert canvas to blob'));
        }
      },
      format === 'jpg' ? 'image/jpeg' : 'image/png',
      format === 'jpg' ? 0.95 : 1
    );
  });
}

/**
 * Export all slides and download as zip
 */
export async function exportAllSlides(
  slides: SlideData[],
  platform: PlatformConfig,
  format: ExportFormat = 'png',
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const JSZip = (await import('jszip')).default;
  const { saveAs } = await import('file-saver');

  const zip = new JSZip();

  for (let i = 0; i < slides.length; i++) {
    if (onProgress) {
      onProgress(i + 1, slides.length);
    }

    const blob = await exportSlide(slides[i], i, platform, format);
    const filename = `slide-${String(i + 1).padStart(2, '0')}.${format}`;
    zip.file(filename, blob);
  }

  const content = await zip.generateAsync({ type: 'blob' });
  const timestamp = new Date().toISOString().slice(0, 10);
  const zipFilename = `carouso-${platform.id}-${timestamp}.zip`;
  saveAs(content, zipFilename);
}

/**
 * Export single slide and download
 */
export async function exportSingleSlide(
  slide: SlideData,
  index: number,
  platform: PlatformConfig,
  format: ExportFormat = 'png'
): Promise<void> {
  const { saveAs } = await import('file-saver');

  const blob = await exportSlide(slide, index, platform, format);
  const filename = `slide-${String(index + 1).padStart(2, '0')}.${format}`;
  saveAs(blob, filename);
}
