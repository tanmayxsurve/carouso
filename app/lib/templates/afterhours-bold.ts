/**
 * Template: Afterhours Bold
 *
 * High-contrast editorial carousel with condensed display type, highlighted keywords,
 * a giant stat slide, a polaroid scrapbook and numbered steps
 * Perfect for habits, productivity, wellness and personal brands
 * 7 slides: Sleep Guide theme
 */

import type { UniversalTemplate } from './universal';

export const AFTERHOURS_BOLD_TEMPLATE: UniversalTemplate = {
  // Metadata
  id: 'afterhours-bold-demo',
  version: '1.0.0',
  name: 'Afterhours Bold',
  description: 'High-contrast editorial carousel with condensed display type, highlighted keywords, a giant stat slide, a polaroid scrapbook and numbered steps - perfect for habits, productivity, wellness and personal brands',
  author: 'Carouso',
  category: ['Modern', 'Editorial', 'Premium'],
  tags: ['bold', 'dark', 'highlight', 'scrapbook', 'stat'],
  featured: true,

  // Design system tokens
  tokens: {
    colors: {
      accent: '#ff5b2e',
      ink: '#0d0d12',
      bone: '#efe9df',
      sand: '#f6c177',
      text: '#ffffff',
      textMuted: 'rgba(255,255,255,0.75)',
      trackDark: 'rgba(255,255,255,0.2)',
      trackLight: 'rgba(13,13,18,0.15)',
    },
    fonts: [
      {
        name: 'Anton',
        weights: [400],
      },
      {
        name: 'Instrument Serif',
        weights: [400],
      },
      {
        name: 'Caveat',
        weights: [600],
      },
      {
        name: 'Inter',
        weights: [400, 500, 600, 700],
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

  // Assets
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
    // Slide 1: Cover
    {
      id: 'slide-1',
      type: 'cover',
      label: 'Cover',

      background: {
        type: 'color',
        value: '#0d0d12',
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
            src: '/images/afterhours-assets/night-moon.svg',
            fit: 'cover',
            alt: 'Moon over dark hills at dusk',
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
            fill: 'linear-gradient(180deg, rgba(13,13,18,0) 45%, rgba(13,13,18,0.92))',
          },
          locked: true,
          editable: false,
        },

        // Tag
        {
          id: 'tag-1',
          type: 'text',
          x: 0,
          y: 32,
          width: 360,
          height: 16,
          zIndex: 10,
          props: {
            content: 'A 7-SLIDE GUIDE',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#ff5b2e',
            align: 'center',
            letterSpacing: 2,
            textTransform: 'uppercase',
          },
        },

        // Title
        {
          id: 'title-1',
          type: 'text',
          x: 0,
          y: 70,
          width: 360,
          height: 150,
          zIndex: 10,
          props: {
            content: 'SLEEP',
            fontFamily: 'Anton',
            fontSize: 150,
            fontWeight: 400,
            color: '#efe9df',
            align: 'center',
            lineHeight: 1.0,
            letterSpacing: -2,
            textTransform: 'uppercase',
          },
        },

        // Body
        {
          id: 'body-1',
          type: 'text',
          x: 40,
          y: 350,
          width: 280,
          height: 40,
          zIndex: 10,
          props: {
            content: 'The quiet skill behind every great day, and how to build it in 30 minutes a night.',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 500,
            color: '#ffffff',
            align: 'center',
            lineHeight: 1.45,
            opacity: 0.9,
          },
        },

        // CTA Button
        {
          id: 'cta-1',
          type: 'text',
          x: 138,
          y: 408,
          width: 84,
          height: 26,
          zIndex: 10,
          props: {
            content: 'Swipe ›',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#0d0d12',
            align: 'center',
            background: '#ff5b2e',
            borderRadius: 999,
          },
        },
      ],

      // Responsive overrides
      responsive: {
        instagram_stories: {
          elements: {
            'title-1': {
              y: 150,
              props: {
                fontSize: 170,
              } as any,
            },
            'body-1': {
              y: 520,
            },
            'cta-1': {
              y: 580,
            },
          },
        },
        instagram_feed_square: {
          elements: {
            'title-1': {
              y: 40,
              props: {
                fontSize: 130,
              } as any,
            },
            'body-1': {
              y: 290,
            },
            'cta-1': {
              y: 340,
            },
          },
        },
      },
    },

    // Slide 2: Problem
    {
      id: 'slide-2',
      type: 'content',
      label: 'Problem',

      background: {
        type: 'color',
        value: '#0d0d12',
      },

      elements: [
        // Full-bleed image
        {
          id: 'img-2',
          type: 'image',
          x: 0,
          y: 0,
          width: 360,
          height: 450,
          zIndex: 1,
          props: {
            src: '/images/afterhours-assets/bedroom-window.svg',
            fit: 'cover',
            alt: 'Dim bedroom with a moonlit window',
            placeholder: true,
          },
        },

        // Overlay gradient
        {
          id: 'overlay-2',
          type: 'shape',
          x: 0,
          y: 0,
          width: 360,
          height: 450,
          zIndex: 5,
          props: {
            shape: 'rectangle',
            fill: 'linear-gradient(180deg, rgba(13,13,18,0.1) 30%, rgba(13,13,18,0.94) 78%)',
          },
          locked: true,
          editable: false,
        },

        // Tag
        {
          id: 'tag-2',
          type: 'text',
          x: 32,
          y: 250,
          width: 250,
          height: 16,
          zIndex: 10,
          props: {
            content: '01 — THE PROBLEM',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#ff5b2e',
            align: 'left',
            letterSpacing: 2,
            textTransform: 'uppercase',
          },
        },

        // Title (with highlight markup)
        {
          id: 'title-2',
          type: 'text',
          x: 32,
          y: 272,
          width: 296,
          height: 86,
          zIndex: 10,
          props: {
            content: 'YOU\'RE NOT LAZY.\nYOU\'RE DEPLETED.',
            fontFamily: 'Anton',
            fontSize: 36,
            fontWeight: 400,
            color: '#efe9df',
            align: 'left',
            lineHeight: 1.08,
            letterSpacing: -0.3,
            textTransform: 'uppercase',
          },
        },

        // Body
        {
          id: 'body-2',
          type: 'text',
          x: 32,
          y: 372,
          width: 296,
          height: 44,
          zIndex: 10,
          props: {
            content: 'Most of us treat sleep as whatever is left after everything else, so recovery never gets scheduled.',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.75,
          },
        },

        // Page indicator
        {
          id: 'page-2',
          type: 'text',
          x: 308,
          y: 30,
          width: 20,
          height: 20,
          zIndex: 10,
          props: {
            content: '1',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#efe9df',
            align: 'center',
          },
          locked: true,
          editable: false,
        },
      ],
    },

    // Slide 3: Stat
    {
      id: 'slide-3',
      type: 'custom',
      label: 'Stat',

      background: {
        type: 'color',
        value: '#ff5b2e',
      },

      elements: [
        // Tag
        {
          id: 'tag-3',
          type: 'text',
          x: 32,
          y: 32,
          width: 250,
          height: 16,
          zIndex: 10,
          props: {
            content: '02 — THE CYCLE',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#0d0d12',
            align: 'left',
            letterSpacing: 2,
            textTransform: 'uppercase',
          },
        },

        // Title (stat number)
        {
          id: 'title-3',
          type: 'text',
          x: 32,
          y: 60,
          width: 296,
          height: 190,
          zIndex: 10,
          props: {
            content: '90',
            fontFamily: 'Anton',
            fontSize: 200,
            fontWeight: 400,
            color: '#0d0d12',
            align: 'left',
            lineHeight: 0.9,
            letterSpacing: -4,
            textTransform: 'uppercase',
          },
        },

        // Unit (serif italic)
        {
          id: 'sub-3',
          type: 'text',
          x: 168,
          y: 224,
          width: 160,
          height: 50,
          zIndex: 10,
          props: {
            content: 'minutes',
            fontFamily: 'Instrument Serif',
            fontSize: 44,
            fontWeight: 400,
            color: '#0d0d12',
            align: 'left',
            lineHeight: 1.0,
          },
        },

        // Body
        {
          id: 'body-3',
          type: 'text',
          x: 32,
          y: 300,
          width: 296,
          height: 80,
          zIndex: 10,
          props: {
            content: 'is how long one full sleep cycle lasts. Five of them make a night, and that is the unit that really matters.',
            fontFamily: 'Inter',
            fontSize: 14,
            fontWeight: 600,
            color: '#0d0d12',
            align: 'left',
            lineHeight: 1.45,
          },
        },

        // Source
        {
          id: 'source-3',
          type: 'text',
          x: 32,
          y: 408,
          width: 296,
          height: 14,
          zIndex: 10,
          props: {
            content: 'Typical adult sleep cycle',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 400,
            color: '#0d0d12',
            align: 'left',
            opacity: 0.6,
          },
        },

        // Page indicator
        {
          id: 'page-3',
          type: 'text',
          x: 308,
          y: 30,
          width: 20,
          height: 20,
          zIndex: 10,
          props: {
            content: '2',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#0d0d12',
            align: 'center',
          },
          locked: true,
          editable: false,
        },
      ],

      // Responsive overrides
      responsive: {
        instagram_stories: {
          elements: {
            'title-3': {
              y: 140,
              props: {
                fontSize: 240,
              } as any,
            },
            'sub-3': {
              y: 340,
            },
            'body-3': {
              y: 440,
            },
          },
        },
      },
    },

    // Slide 4: Scrapbook with Polaroids
    {
      id: 'slide-4',
      type: 'custom',
      label: 'Scrapbook',

      background: {
        type: 'color',
        value: '#efe9df',
      },

      elements: [
        // Tag
        {
          id: 'tag-4',
          type: 'text',
          x: 32,
          y: 32,
          width: 250,
          height: 16,
          zIndex: 10,
          props: {
            content: '03 — THE RULES',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#ff5b2e',
            align: 'left',
            letterSpacing: 2,
            textTransform: 'uppercase',
          },
        },

        // Title (with highlight)
        {
          id: 'title-4',
          type: 'text',
          x: 32,
          y: 52,
          width: 296,
          height: 34,
          zIndex: 10,
          props: {
            content: 'MY 3 NON-NEGOTIABLES',
            fontFamily: 'Anton',
            fontSize: 24,
            fontWeight: 400,
            color: '#0d0d12',
            align: 'left',
            lineHeight: 1.1,
            letterSpacing: 0,
            textTransform: 'uppercase',
          },
        },

        // Polaroid 1 (lamp)
        {
          id: 'polaroid-1',
          type: 'image',
          x: 28,
          y: 104,
          width: 140,
          height: 164,
          zIndex: 11,
          rotation: -5,
          props: {
            src: '/images/afterhours-assets/polaroid-lamp.svg',
            fit: 'cover',
            alt: 'Warm lamp',
            placeholder: true,
          },
        },

        // Polaroid 2 (drawer)
        {
          id: 'polaroid-2',
          type: 'image',
          x: 192,
          y: 96,
          width: 140,
          height: 164,
          zIndex: 12,
          rotation: 5,
          props: {
            src: '/images/afterhours-assets/polaroid-drawer.svg',
            fit: 'cover',
            alt: 'Phone in a drawer',
            placeholder: true,
          },
        },

        // Polaroid 3 (tea)
        {
          id: 'polaroid-3',
          type: 'image',
          x: 110,
          y: 258,
          width: 140,
          height: 164,
          zIndex: 13,
          rotation: -2,
          props: {
            src: '/images/afterhours-assets/polaroid-tea.svg',
            fit: 'cover',
            alt: 'Cup of tea',
            placeholder: true,
          },
        },

        // Page indicator
        {
          id: 'page-4',
          type: 'text',
          x: 308,
          y: 30,
          width: 20,
          height: 20,
          zIndex: 10,
          props: {
            content: '3',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#0d0d12',
            align: 'center',
          },
          locked: true,
          editable: false,
        },
      ],
    },

    // Slide 5: Steps
    {
      id: 'slide-5',
      type: 'content',
      label: 'Steps',

      background: {
        type: 'color',
        value: '#0d0d12',
      },

      elements: [
        // Tag
        {
          id: 'tag-5',
          type: 'text',
          x: 32,
          y: 32,
          width: 250,
          height: 16,
          zIndex: 10,
          props: {
            content: '04 — THE ROUTINE',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#ff5b2e',
            align: 'left',
            letterSpacing: 2,
            textTransform: 'uppercase',
          },
        },

        // Title (with highlight)
        {
          id: 'title-5',
          type: 'text',
          x: 32,
          y: 60,
          width: 296,
          height: 80,
          zIndex: 10,
          props: {
            content: '30-MINUTE WIND-DOWN.\nEVERY NIGHT.',
            fontFamily: 'Anton',
            fontSize: 30,
            fontWeight: 400,
            color: '#efe9df',
            align: 'left',
            lineHeight: 1.1,
            letterSpacing: -0.3,
            textTransform: 'uppercase',
          },
        },

        // Step 1
        {
          id: 'step-1',
          type: 'text',
          x: 32,
          y: 170,
          width: 296,
          height: 48,
          zIndex: 10,
          props: {
            content: '1. Dim the lights and put every screen away.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.4,
          },
        },

        // Step 2
        {
          id: 'step-2',
          type: 'text',
          x: 32,
          y: 236,
          width: 296,
          height: 48,
          zIndex: 10,
          props: {
            content: '2. Do something slow: stretch, read, or journal.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.4,
          },
        },

        // Step 3
        {
          id: 'step-3',
          type: 'text',
          x: 32,
          y: 302,
          width: 296,
          height: 48,
          zIndex: 10,
          props: {
            content: '3. Keep the same bedtime, even on weekends.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.4,
          },
        },

        // Page indicator
        {
          id: 'page-5',
          type: 'text',
          x: 308,
          y: 30,
          width: 20,
          height: 20,
          zIndex: 10,
          props: {
            content: '4',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#efe9df',
            align: 'center',
          },
          locked: true,
          editable: false,
        },
      ],
    },

    // Slide 6: Quote
    {
      id: 'slide-6',
      type: 'quote',
      label: 'Quote',

      background: {
        type: 'color',
        value: '#0d0d12',
      },

      elements: [
        // Full-bleed image
        {
          id: 'img-6',
          type: 'image',
          x: 0,
          y: 0,
          width: 360,
          height: 450,
          zIndex: 1,
          props: {
            src: '/images/afterhours-assets/dawn-sea.svg',
            fit: 'cover',
            alt: 'Sun rising over a calm sea',
            placeholder: true,
          },
        },

        // Overlay gradient
        {
          id: 'overlay-6',
          type: 'shape',
          x: 0,
          y: 0,
          width: 360,
          height: 450,
          zIndex: 5,
          props: {
            shape: 'rectangle',
            fill: 'linear-gradient(180deg, rgba(13,13,18,0.55), rgba(13,13,18,0.7))',
          },
          locked: true,
          editable: false,
        },

        // Tag
        {
          id: 'tag-6',
          type: 'text',
          x: 32,
          y: 32,
          width: 250,
          height: 16,
          zIndex: 10,
          props: {
            content: '05 — THE MINDSET',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#ff5b2e',
            align: 'left',
            letterSpacing: 2,
            textTransform: 'uppercase',
          },
        },

        // Title (quote in serif italic)
        {
          id: 'title-6',
          type: 'text',
          x: 32,
          y: 140,
          width: 296,
          height: 190,
          zIndex: 10,
          props: {
            content: 'You don\'t find time to rest. You protect it.',
            fontFamily: 'Instrument Serif',
            fontSize: 42,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.08,
            letterSpacing: -0.5,
          },
        },

        // Attribution
        {
          id: 'attr-6',
          type: 'text',
          x: 32,
          y: 350,
          width: 296,
          height: 16,
          zIndex: 10,
          props: {
            content: '— THE RULE',
            fontFamily: 'Inter',
            fontSize: 9,
            fontWeight: 700,
            color: '#ff5b2e',
            align: 'left',
            letterSpacing: 2,
          },
        },

        // Page indicator
        {
          id: 'page-6',
          type: 'text',
          x: 308,
          y: 30,
          width: 20,
          height: 20,
          zIndex: 10,
          props: {
            content: '5',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#ffffff',
            align: 'center',
          },
          locked: true,
          editable: false,
        },
      ],
    },

    // Slide 7: Call to Action
    {
      id: 'slide-7',
      type: 'cta',
      label: 'Call to Action',

      background: {
        type: 'color',
        value: '#0d0d12',
      },

      elements: [
        // Tag
        {
          id: 'tag-7',
          type: 'text',
          x: 32,
          y: 32,
          width: 250,
          height: 16,
          zIndex: 10,
          props: {
            content: '06 — YOUR MOVE',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#ff5b2e',
            align: 'left',
            letterSpacing: 2,
            textTransform: 'uppercase',
          },
        },

        // Title (with highlight)
        {
          id: 'title-7',
          type: 'text',
          x: 32,
          y: 120,
          width: 296,
          height: 180,
          zIndex: 10,
          props: {
            content: 'SAVE THIS.\nSLEEP BETTER\nTONIGHT.',
            fontFamily: 'Anton',
            fontSize: 50,
            fontWeight: 400,
            color: '#efe9df',
            align: 'left',
            lineHeight: 1.05,
            letterSpacing: -0.5,
            textTransform: 'uppercase',
          },
        },

        // Body
        {
          id: 'body-7',
          type: 'text',
          x: 32,
          y: 320,
          width: 296,
          height: 30,
          zIndex: 10,
          props: {
            content: 'Follow for one simple habit every week.',
            fontFamily: 'Inter',
            fontSize: 13,
            fontWeight: 400,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.5,
            opacity: 0.8,
          },
        },

        // CTA Button
        {
          id: 'cta-7',
          type: 'text',
          x: 32,
          y: 368,
          width: 130,
          height: 32,
          zIndex: 10,
          props: {
            content: 'Follow me',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 700,
            color: '#0d0d12',
            align: 'center',
            background: '#ff5b2e',
            borderRadius: 999,
          },
        },

        // Page indicator
        {
          id: 'page-7',
          type: 'text',
          x: 308,
          y: 30,
          width: 20,
          height: 20,
          zIndex: 10,
          props: {
            content: '6',
            fontFamily: 'Inter',
            fontSize: 8,
            fontWeight: 700,
            color: '#efe9df',
            align: 'center',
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
