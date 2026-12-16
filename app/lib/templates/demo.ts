/**
 * Demo Template: Modern Gradient
 *
 * This is a complete universal template example showing all the features:
 * - Multiple slides with different layouts
 * - Responsive overrides for different platforms
 * - Text elements with styling
 * - Design tokens and color system
 * - Element mappings for frontend compatibility
 */

import type { UniversalTemplate } from './universal';

export const DEMO_TEMPLATE: UniversalTemplate = {
  // Metadata
  id: 'modern-gradient-demo',
  version: '1.0.0',
  name: 'Modern Gradient',
  description: 'Bold gradient backgrounds with modern typography - perfect for tech and startup content',
  author: 'Carouso',
  category: ['Modern', 'Business'],
  tags: ['gradient', 'bold', 'tech', 'startup'],
  featured: true,

  // Design system tokens
  tokens: {
    colors: {
      primary: '#8b7cf6',
      primaryDark: '#4c3fd1',
      primaryDeeper: '#1b1a4a',
      accent: '#d9ff3f',
      text: '#ffffff',
      textMuted: 'rgba(255, 255, 255, 0.8)',
      dark: '#0b0b0f',
    },
    fonts: [
      {
        name: 'Inter',
        weights: [400, 600, 700, 900],
      },
    ],
    spacing: {
      xs: 4,
      sm: 8,
      md: 16,
      lg: 32,
      xl: 48,
    },
  },

  // No external assets for this demo (using CSS gradients and system fonts)
  assets: [],

  // Supported platforms
  platforms: [
    'instagram_feed_portrait',
    'instagram_feed_square',
    'instagram_stories',
    'tiktok_video',
    'linkedin_portrait',
    'linkedin_square',
  ],

  // Slides
  slides: [
    // Slide 1: Cover slide with big title
    {
      id: 'slide-1',
      type: 'cover',
      label: 'Cover',

      background: {
        type: 'gradient',
        value: 'linear-gradient(160deg, #8b7cf6, #4c3fd1 60%, #1b1a4a)',
      },

      elements: [
        // Tag element (small label at top)
        {
          id: 'tag-1',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'FEATURED',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#d9ff3f',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        // Title element (big heading)
        {
          id: 'title-1',
          type: 'text',
          x: 32,
          y: 180,
          width: 296,
          height: 180,
          zIndex: 10,
          props: {
            content: 'Build Better Products',
            fontFamily: 'Inter',
            fontSize: 88,
            fontWeight: 900,
            color: '#ffffff',
            align: 'left',
            lineHeight: 0.95,
            letterSpacing: -1,
          },
        },

        // Body element (description)
        {
          id: 'body-1',
          type: 'text',
          x: 32,
          y: 380,
          width: 296,
          height: 60,
          zIndex: 10,
          props: {
            content: 'Learn the strategies that top companies like Figma, Stripe & Notion use to ship faster and delight their users.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.8,
          },
        },

        // CTA button
        {
          id: 'cta-1',
          type: 'text',
          x: 32,
          y: 460,
          width: 100,
          height: 32,
          zIndex: 10,
          props: {
            content: 'Learn more',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 700,
            color: '#0b0b0f',
            align: 'center',
            background: '#d9ff3f',
            padding: 8,
            borderRadius: 999,
          },
        },

        // Page number (decorative)
        {
          id: 'page-1',
          type: 'text',
          x: 296,
          y: 32,
          width: 32,
          height: 20,
          zIndex: 10,
          props: {
            content: '01',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 600,
            color: '#ffffff',
            align: 'right',
            opacity: 0.5,
          },
          locked: true,
          editable: false,
        },
      ],

      // Responsive overrides
      responsive: {
        // Square format: adjust title size
        instagram_feed_square: {
          elements: {
            'title-1': {
              props: {
                fontSize: 72,
                content: 'Build Better\nProducts',
              } as any,
            },
          },
        },

        // Story/vertical format: larger title, different positioning
        instagram_stories: {
          elements: {
            'title-1': {
              y: 300,
              props: {
                fontSize: 96,
              } as any,
            },
            'body-1': {
              y: 520,
            },
            'cta-1': {
              y: 600,
            },
          },
        },
      },
    },

    // Slide 2: Content slide
    {
      id: 'slide-2',
      type: 'content',
      label: 'Key Point 1',

      background: {
        type: 'gradient',
        value: 'linear-gradient(160deg, #2b2b30, #0f0f12)',
      },

      elements: [
        {
          id: 'tag-2',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'STEP 01',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#d9ff3f',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        {
          id: 'title-2',
          type: 'text',
          x: 32,
          y: 200,
          width: 296,
          height: 100,
          zIndex: 10,
          props: {
            content: 'Start With Research',
            fontFamily: 'Inter',
            fontSize: 36,
            fontWeight: 900,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.1,
            letterSpacing: -0.5,
          },
        },

        {
          id: 'body-2',
          type: 'text',
          x: 32,
          y: 320,
          width: 296,
          height: 100,
          zIndex: 10,
          props: {
            content: 'Understanding your users is the foundation of building products they love. Start with interviews, surveys, and analytics. Talk to 10 customers every week. Document pain points and feature requests systematically.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.8,
          },
        },

        {
          id: 'page-2',
          type: 'text',
          x: 296,
          y: 32,
          width: 32,
          height: 20,
          zIndex: 10,
          props: {
            content: '02',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 600,
            color: '#ffffff',
            align: 'right',
            opacity: 0.5,
          },
          locked: true,
          editable: false,
        },
      ],
    },

    // Slide 3: Another content slide
    {
      id: 'slide-3',
      type: 'content',
      label: 'Key Point 2',

      background: {
        type: 'color',
        value: '#d9ff3f',
      },

      elements: [
        {
          id: 'tag-3',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'STEP 02',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#0b0b0f',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        {
          id: 'title-3',
          type: 'text',
          x: 32,
          y: 200,
          width: 296,
          height: 100,
          zIndex: 10,
          props: {
            content: 'Design & Prototype',
            fontFamily: 'Inter',
            fontSize: 36,
            fontWeight: 900,
            color: '#0b0b0f',
            align: 'left',
            lineHeight: 1.1,
            letterSpacing: -0.5,
          },
        },

        {
          id: 'body-3',
          type: 'text',
          x: 32,
          y: 320,
          width: 296,
          height: 100,
          zIndex: 10,
          props: {
            content: 'Create rapid prototypes to test your ideas. Use tools like Figma or Sketch to iterate quickly before writing code. Test with real users early and often. A good prototype saves months of development time.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#0b0b0f',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.8,
          },
        },

        {
          id: 'page-3',
          type: 'text',
          x: 296,
          y: 32,
          width: 32,
          height: 20,
          zIndex: 10,
          props: {
            content: '03',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 600,
            color: '#0b0b0f',
            align: 'right',
            opacity: 0.5,
          },
          locked: true,
          editable: false,
        },
      ],
    },

    // Slide 4: Final CTA slide
    {
      id: 'slide-4',
      type: 'cta',
      label: 'Call to Action',

      background: {
        type: 'gradient',
        value: 'linear-gradient(160deg, #8b7cf6, #4c3fd1 60%, #1b1a4a)',
      },

      elements: [
        {
          id: 'tag-4',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'READY TO START?',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#d9ff3f',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        {
          id: 'title-4',
          type: 'text',
          x: 32,
          y: 200,
          width: 296,
          height: 120,
          zIndex: 10,
          props: {
            content: 'Join 10,000+ Makers',
            fontFamily: 'Inter',
            fontSize: 48,
            fontWeight: 900,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.0,
            letterSpacing: -1,
          },
        },

        {
          id: 'body-4',
          type: 'text',
          x: 32,
          y: 340,
          width: 296,
          height: 60,
          zIndex: 10,
          props: {
            content: 'Get weekly tips on building better products, straight to your inbox. Learn from industry leaders, real case studies, and proven strategies from companies doing $1M+ ARR.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.8,
          },
        },

        {
          id: 'cta-4',
          type: 'text',
          x: 32,
          y: 420,
          width: 120,
          height: 32,
          zIndex: 10,
          props: {
            content: 'Subscribe now',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 700,
            color: '#0b0b0f',
            align: 'center',
            background: '#d9ff3f',
            padding: 8,
            borderRadius: 999,
          },
        },

        {
          id: 'page-4',
          type: 'text',
          x: 296,
          y: 32,
          width: 32,
          height: 20,
          zIndex: 10,
          props: {
            content: '04',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 600,
            color: '#ffffff',
            align: 'right',
            opacity: 0.5,
          },
          locked: true,
          editable: false,
        },
      ],
    },
  ],

  // Mappings: Tell the adapter which elements correspond to SlideData fields
  mappings: {
    tag: 'tag-1', // Pattern: use slide 1's elements as the base mapping
    title: 'title-1',
    body: 'body-1',
    cta: 'cta-1',
  },
};
