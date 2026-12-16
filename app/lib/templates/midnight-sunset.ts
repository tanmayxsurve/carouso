/**
 * Template: Midnight Sunset
 *
 * Warm coral-to-plum gradients with mint accents
 * Perfect for productivity, creator and lifestyle content
 * 7 slides: Deep Work Habits theme
 */

import type { UniversalTemplate } from './universal';

export const MIDNIGHT_SUNSET_TEMPLATE: UniversalTemplate = {
  // Metadata
  id: 'midnight-sunset-demo',
  version: '1.0.0',
  name: 'Midnight Sunset',
  description: 'Warm coral-to-plum gradients with mint accents - perfect for productivity, creator and lifestyle content',
  author: 'Carouso',
  category: ['Modern', 'Creator'],
  tags: ['gradient', 'warm', 'productivity', 'creator'],
  featured: true,

  // Design system tokens
  tokens: {
    colors: {
      primary: '#ff6b4a',
      primaryDark: '#c2255c',
      primaryDeeper: '#2a0a3d',
      accent: '#4ff0d2',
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

  // No external assets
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
        type: 'gradient',
        value: 'linear-gradient(160deg, #ff6b4a, #c2255c 60%, #2a0a3d)',
      },

      elements: [
        {
          id: 'tag-1',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'FOCUS GUIDE',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#4ff0d2',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        {
          id: 'title-1',
          type: 'text',
          x: 32,
          y: 170,
          width: 296,
          height: 190,
          zIndex: 10,
          props: {
            content: 'Deep Work Habits',
            fontFamily: 'Inter',
            fontSize: 72,
            fontWeight: 900,
            color: '#ffffff',
            align: 'left',
            lineHeight: 0.95,
            letterSpacing: -1,
          },
        },

        {
          id: 'body-1',
          type: 'text',
          x: 32,
          y: 380,
          width: 296,
          height: 60,
          zIndex: 10,
          props: {
            content: 'Four simple routines top creators use to protect their focus and ship meaningful work every single day.',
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
          id: 'cta-1',
          type: 'text',
          x: 32,
          y: 460,
          width: 100,
          height: 32,
          zIndex: 10,
          props: {
            content: 'Swipe →',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 700,
            color: '#0b0b0f',
            align: 'center',
            background: '#4ff0d2',
            padding: 8,
            borderRadius: 999,
          },
        },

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
        instagram_feed_square: {
          elements: {
            'title-1': {
              props: {
                fontSize: 60,
                content: 'Deep Work\nHabits',
              } as any,
            },
          },
        },

        instagram_stories: {
          elements: {
            'title-1': {
              y: 300,
              props: {
                fontSize: 84,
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

    // Slide 2: Key Point 1
    {
      id: 'slide-2',
      type: 'content',
      label: 'Key Point 1',

      background: {
        type: 'gradient',
        value: 'linear-gradient(160deg, #1c1233, #0b0b0f)',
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
            color: '#4ff0d2',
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
            content: 'Own Your Mornings',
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
            content: 'Protect the first two hours of your day for your most important work. No email, no chat, no scrolling. Your best thinking happens before the world starts asking for your attention.',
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

    // Slide 3: Key Point 2
    {
      id: 'slide-3',
      type: 'content',
      label: 'Key Point 2',

      background: {
        type: 'color',
        value: '#4ff0d2',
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
            content: 'Kill Notifications',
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
            content: 'Every ping costs you up to 20 minutes of refocus time. Turn on Do Not Disturb, close extra tabs, and check messages in batches, not in real time.',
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

    // Slide 4: Key Point 3
    {
      id: 'slide-4',
      type: 'content',
      label: 'Key Point 3',

      background: {
        type: 'gradient',
        value: 'linear-gradient(160deg, #2a0a3d, #0b0b0f)',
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
            content: 'STEP 03',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#4ff0d2',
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
          height: 100,
          zIndex: 10,
          props: {
            content: 'Work In Sprints',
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
          id: 'body-4',
          type: 'text',
          x: 32,
          y: 320,
          width: 296,
          height: 100,
          zIndex: 10,
          props: {
            content: 'Use 50-minute focus blocks followed by 10-minute breaks. Set one clear goal per sprint and a visible timer. Short, intense bursts beat long, distracted marathons.',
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

    // Slide 5: Key Point 4
    {
      id: 'slide-5',
      type: 'content',
      label: 'Key Point 4',

      background: {
        type: 'color',
        value: '#ff6b4a',
      },

      elements: [
        {
          id: 'tag-5',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'STEP 04',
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
          id: 'title-5',
          type: 'text',
          x: 32,
          y: 200,
          width: 296,
          height: 100,
          zIndex: 10,
          props: {
            content: 'Shut Down On Time',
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
          id: 'body-5',
          type: 'text',
          x: 32,
          y: 320,
          width: 296,
          height: 100,
          zIndex: 10,
          props: {
            content: 'Pick a hard stop for your workday and write tomorrow\'s top three tasks before you leave. A clean shutdown lets your brain truly rest and come back sharper.',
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
            color: '#0b0b0f',
            align: 'right',
            opacity: 0.5,
          },
          locked: true,
          editable: false,
        },
      ],
    },

    // Slide 6: The Result
    {
      id: 'slide-6',
      type: 'custom',
      label: 'The Result',

      background: {
        type: 'gradient',
        value: 'linear-gradient(160deg, #1c1233, #0b0b0f)',
      },

      elements: [
        {
          id: 'tag-6',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'THE RESULT',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#4ff0d2',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        {
          id: 'title-6',
          type: 'text',
          x: 32,
          y: 170,
          width: 296,
          height: 120,
          zIndex: 10,
          props: {
            content: '4 hrs',
            fontFamily: 'Inter',
            fontSize: 96,
            fontWeight: 900,
            color: '#4ff0d2',
            align: 'left',
            lineHeight: 0.95,
            letterSpacing: -2,
          },
        },

        {
          id: 'body-6',
          type: 'text',
          x: 32,
          y: 320,
          width: 296,
          height: 80,
          zIndex: 10,
          props: {
            content: 'of true deep work per day is enough to out-produce most 8-hour schedules. Focus beats hours, every time.',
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
          id: 'page-6',
          type: 'text',
          x: 296,
          y: 32,
          width: 32,
          height: 20,
          zIndex: 10,
          props: {
            content: '06',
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
            'title-6': {
              y: 300,
              props: {
                fontSize: 120,
              } as any,
            },
            'body-6': {
              y: 460,
            },
          },
        },
      },
    },

    // Slide 7: Call to Action
    {
      id: 'slide-7',
      type: 'cta',
      label: 'Call to Action',

      background: {
        type: 'gradient',
        value: 'linear-gradient(160deg, #ff6b4a, #c2255c 60%, #2a0a3d)',
      },

      elements: [
        {
          id: 'tag-7',
          type: 'text',
          x: 32,
          y: 32,
          width: 296,
          height: 20,
          zIndex: 10,
          props: {
            content: 'READY TO FOCUS?',
            fontFamily: 'Inter',
            fontSize: 10,
            fontWeight: 700,
            color: '#4ff0d2',
            align: 'left',
            textTransform: 'uppercase',
            letterSpacing: 2.5,
          },
        },

        {
          id: 'title-7',
          type: 'text',
          x: 32,
          y: 200,
          width: 296,
          height: 120,
          zIndex: 10,
          props: {
            content: 'Start Today',
            fontFamily: 'Inter',
            fontSize: 56,
            fontWeight: 900,
            color: '#ffffff',
            align: 'left',
            lineHeight: 1.0,
            letterSpacing: -1,
          },
        },

        {
          id: 'body-7',
          type: 'text',
          x: 32,
          y: 340,
          width: 296,
          height: 60,
          zIndex: 10,
          props: {
            content: 'Pick one habit from this carousel and try it for seven days. Follow for daily tips on focus, productivity, and building in public.',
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
          id: 'cta-7',
          type: 'text',
          x: 32,
          y: 420,
          width: 120,
          height: 32,
          zIndex: 10,
          props: {
            content: 'Follow me',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 700,
            color: '#0b0b0f',
            align: 'center',
            background: '#4ff0d2',
            padding: 8,
            borderRadius: 999,
          },
        },

        {
          id: 'page-7',
          type: 'text',
          x: 296,
          y: 32,
          width: 32,
          height: 20,
          zIndex: 10,
          props: {
            content: '07',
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

  // Mappings
  mappings: {
    tag: 'tag-1',
    title: 'title-1',
    body: 'body-1',
    cta: 'cta-1',
  },
};
