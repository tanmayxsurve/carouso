/**
 * Template: Editorial Photo
 *
 * Image-led layouts with full-bleed covers, image cards and clean editorial type
 * Perfect for travel, lifestyle and storytelling
 * 5 slides: Slow Travel Guide theme
 */

import type { UniversalTemplate } from './universal';

export const EDITORIAL_PHOTO_TEMPLATE: UniversalTemplate = {
  // Metadata
  id: 'editorial-photo-demo',
  version: '1.0.0',
  name: 'Editorial Photo',
  description: 'Image-led layouts with full-bleed covers, image cards and clean editorial type - perfect for travel, lifestyle and storytelling',
  author: 'Carouso',
  category: ['Modern', 'Lifestyle'],
  tags: ['image', 'photo', 'editorial', 'travel'],
  featured: true,

  // Design system tokens
  tokens: {
    colors: {
      primary: '#ff5a1f',
      primaryDark: '#16213e',
      sun: '#ffc857',
      cream: '#f6f0e4',
      sand: '#e9dcc3',
      text: '#ffffff',
      textMuted: 'rgba(255,255,255,0.85)',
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

  // No external assets (images are provided as URLs in elements)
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
    // Slide 1: Cover with full-bleed image
    {
      id: 'slide-1',
      type: 'cover',
      label: 'Cover',

      background: {
        type: 'color',
        value: '#16213e',
      },

      elements: [
        // Full-bleed image
        {
          id: 'img-1',
          type: 'image',
          x: 0,
          y: 0,
          width: 360,
          height: 450,
          zIndex: 1,
          props: {
            src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=720&h=900&fit=crop',
            fit: 'cover',
            alt: 'Sunrise over layered hills',
            placeholder: true,
          },
        },

        // Overlay gradient
        {
          id: 'overlay-1',
          type: 'shape',
          x: 0,
          y: 0,
          width: 360,
          height: 450,
          zIndex: 5,
          props: {
            shape: 'rectangle',
            fill: 'linear-gradient(180deg, rgba(22,33,62,0) 30%, rgba(22,33,62,0.92))',
          },
          locked: true,
          editable: false,
        },

        // Tag
        {
          id: 'tag-1',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'SLOW TRAVEL GUIDE',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#ffc857',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        // Title
        {
          id: 'title-1',
          type: 'text',
          x: 32,
          y: 240,
          width: 296,
          height: 120,
          zIndex: 10,
          props: {
            content: 'Travel Slower, See More',
            fontFamily: 'Inter',
            fontSize: 48,
            fontWeight: 900,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.0,
            letterSpacing: -1,
          },
        },

        // Body
        {
          id: 'body-1',
          type: 'text',
          x: 32,
          y: 372,
          width: 296,
          height: 44,
          zIndex: 10,
          props: {
            content: 'Five ideas for trips that feel like real life, not a checklist.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.85,
          },
        },

        // CTA Button
        {
          id: 'cta-1',
          type: 'text',
          x: 32,
          y: 424,
          width: 110,
          height: 32,
          zIndex: 10,
          props: {
            content: 'Read more',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 700,
            color: '#ffffff',
            align: 'center',
            background: '#ff5a1f',
            padding: 8,
            borderRadius: 999,
          },
        },

        // Page number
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
        instagram_stories: {
          elements: {
            'title-1': {
              y: 400,
              props: {
                fontSize: 56,
              } as any,
            },
            'body-1': {
              y: 540,
            },
            'cta-1': {
              y: 600,
            },
          },
        },
        instagram_feed_square: {
          elements: {
            'title-1': {
              y: 180,
              props: {
                fontSize: 42,
              } as any,
            },
            'body-1': {
              y: 300,
            },
            'cta-1': {
              y: 350,
            },
          },
        },
      },
    },

    // Slide 2: Image top with text below
    {
      id: 'slide-2',
      type: 'content',
      label: 'Image Top',

      background: {
        type: 'color',
        value: '#f6f0e4',
      },

      elements: [
        // Image at top
        {
          id: 'img-2',
          type: 'image',
          x: 0,
          y: 0,
          width: 360,
          height: 220,
          zIndex: 1,
          props: {
            src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=720&h=440&fit=crop',
            fit: 'cover',
            alt: 'Sailboat on a calm sea',
            placeholder: true,
          },
        },

        // Tag
        {
          id: 'tag-2',
          type: 'text',
          x: 32,
          y: 244,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'IDEA 01',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#ff5a1f',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        // Title
        {
          id: 'title-2',
          type: 'text',
          x: 32,
          y: 270,
          width: 296,
          height: 60,
          zIndex: 10,
          props: {
            content: 'Skip The Checklist',
            fontFamily: 'Inter',
            fontSize: 30,
            fontWeight: 900,
            color: '#16213e',
            align: 'left',
            lineHeight: 1.1,
            letterSpacing: -0.5,
          },
        },

        // Body
        {
          id: 'body-2',
          type: 'text',
          x: 32,
          y: 340,
          width: 296,
          height: 90,
          zIndex: 10,
          props: {
            content: 'Pick two things you truly want to see and leave the rest of the day open. The best moments are the ones nobody planned.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#16213e',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.8,
          },
        },

        // Page number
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

    // Slide 3: Image card with rounded corners
    {
      id: 'slide-3',
      type: 'content',
      label: 'Image Card',

      background: {
        type: 'color',
        value: '#ff5a1f',
      },

      elements: [
        // Tag
        {
          id: 'tag-3',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'IDEA 02',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#16213e',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        // Image card with border radius
        {
          id: 'img-3',
          type: 'image',
          x: 32,
          y: 72,
          width: 296,
          height: 190,
          zIndex: 1,
          props: {
            src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=380&fit=crop',
            fit: 'cover',
            borderRadius: 24,
            alt: 'Snow-capped mountains at dusk',
            placeholder: true,
          },
        },

        // Title
        {
          id: 'title-3',
          type: 'text',
          x: 32,
          y: 286,
          width: 296,
          height: 70,
          zIndex: 10,
          props: {
            content: 'Stay Longer In One Place',
            fontFamily: 'Inter',
            fontSize: 30,
            fontWeight: 900,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.1,
            letterSpacing: -0.5,
          },
        },

        // Body
        {
          id: 'body-3',
          type: 'text',
          x: 32,
          y: 366,
          width: 296,
          height: 70,
          zIndex: 10,
          props: {
            content: 'Two weeks in one town beats five cities in five days. Learn the cafes, the streets, and the rhythm.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.9,
          },
        },

        // Page number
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
            color: '#16213e',
            align: 'right',
            opacity: 0.5,
          },
          locked: true,
          editable: false,
        },
      ],
    },

    // Slide 4: Image overlay
    {
      id: 'slide-4',
      type: 'content',
      label: 'Image Overlay',

      background: {
        type: 'color',
        value: '#16213e',
      },

      elements: [
        // Full-bleed image
        {
          id: 'img-4',
          type: 'image',
          x: 0,
          y: 0,
          width: 360,
          height: 450,
          zIndex: 1,
          props: {
            src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=720&h=900&fit=crop',
            fit: 'cover',
            alt: 'City skyline at night',
            placeholder: true,
          },
        },

        // Overlay gradient
        {
          id: 'overlay-4',
          type: 'shape',
          x: 0,
          y: 0,
          width: 360,
          height: 450,
          zIndex: 5,
          props: {
            shape: 'rectangle',
            fill: 'linear-gradient(180deg, rgba(11,11,15,0.2) 20%, rgba(11,11,15,0.9))',
          },
          locked: true,
          editable: false,
        },

        // Tag
        {
          id: 'tag-4',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'IDEA 03',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#ffc857',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        // Title
        {
          id: 'title-4',
          type: 'text',
          x: 32,
          y: 250,
          width: 296,
          height: 80,
          zIndex: 10,
          props: {
            content: 'Eat Where Locals Eat',
            fontFamily: 'Inter',
            fontSize: 36,
            fontWeight: 900,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.1,
            letterSpacing: -0.5,
          },
        },

        // Body
        {
          id: 'body-4',
          type: 'text',
          x: 32,
          y: 340,
          width: 296,
          height: 90,
          zIndex: 10,
          props: {
            content: 'Walk two blocks away from the main square. Look for short menus, handwritten signs, and crowded tables at lunch.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.85,
          },
        },

        // Page number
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

    // Slide 5: Call to action with circular image
    {
      id: 'slide-5',
      type: 'cta',
      label: 'Call to Action',

      background: {
        type: 'color',
        value: '#e9dcc3',
      },

      elements: [
        // Circular image
        {
          id: 'img-5',
          type: 'image',
          x: 120,
          y: 72,
          width: 120,
          height: 120,
          zIndex: 1,
          props: {
            src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=240&h=240&fit=crop',
            fit: 'cover',
            borderRadius: 999,
            alt: 'Sunrise circle',
            placeholder: true,
          },
        },

        // Tag
        {
          id: 'tag-5',
          type: 'text',
          x: 32,
          y: 216,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'YOUR TURN',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#ff5a1f',
            align: 'center',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        // Title
        {
          id: 'title-5',
          type: 'text',
          x: 32,
          y: 242,
          width: 296,
          height: 90,
          zIndex: 10,
          props: {
            content: 'Plan Your Next Slow Trip',
            fontFamily: 'Inter',
            fontSize: 36,
            fontWeight: 900,
            color: '#16213e',
            align: 'center',
            lineHeight: 1.05,
            letterSpacing: -0.5,
          },
        },

        // Body
        {
          id: 'body-5',
          type: 'text',
          x: 32,
          y: 340,
          width: 296,
          height: 50,
          zIndex: 10,
          props: {
            content: 'Save this guide and follow for more travel ideas every week.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#16213e',
            align: 'center',
            lineHeight: 1.5,
            opacity: 0.8,
          },
        },

        // CTA Button
        {
          id: 'cta-5',
          type: 'text',
          x: 120,
          y: 404,
          width: 120,
          height: 32,
          zIndex: 10,
          props: {
            content: 'Follow me',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 700,
            color: '#f6f0e4',
            align: 'center',
            background: '#16213e',
            padding: 8,
            borderRadius: 999,
          },
        },

        // Page number
        {
          id: 'page-5',
          type: 'text',
          x: 296,
          y: 32,
          width: 32,
          height: 20,
          zIndex: 10,
          props: {
            content: '05',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 600,
            color: '#16213e',
            align: 'right',
            opacity: 0.5,
          },
          locked: true,
          editable: false,
        },
      ],
    },
  ],

  // Mappings
  mappings: {
    tag: 'tag-1',
    title: 'title-1',
    body: 'body-1',
    cta: 'cta-1',
  },
};
