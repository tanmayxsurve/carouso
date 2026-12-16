# Carouso 🎠

A modern Next.js SaaS platform for creating stunning carousel designs for social media platforms.

## Features

- 🎨 **Visual Editor** - Intuitive drag-and-drop interface for carousel creation
- 📱 **Multi-Platform Support** - Export for Instagram, TikTok, LinkedIn, Twitter, Pinterest
- 🎯 **Platform-Specific Sizing** - Automatic aspect ratio and dimension adjustment
- 🖼️ **Template Library** - Start with beautiful pre-designed templates
- ✨ **AI-Powered** - Smart text rewriting and content suggestions
- 🎭 **Style System** - Brand colors, custom fonts, and consistent theming
- 📐 **Layer Management** - Organize and control slide elements
- 🔍 **Zoom & Preview** - Perfect your designs at any scale

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Inter (via next/font/google)
- **State Management:** React hooks with custom useEditor hook
- **Build Tool:** Turbopack

## Project Structure

```
carouso/
├── app/
│   ├── editor/page.tsx              # Main editor page
│   ├── api/export/route.ts          # Export API endpoint
│   └── lib/
│       ├── types/                   # TypeScript type definitions
│       ├── constants/               # Platform configurations
│       └── templates/               # Carousel templates
├── components/
│   ├── editor/                      # Editor UI components
│   │   ├── Canvas.tsx               # Main carousel canvas
│   │   ├── Inspector.tsx            # Left sidebar with tools
│   │   ├── TopBar.tsx               # Header controls
│   │   ├── BottomDock.tsx           # Thumbnail strip
│   │   ├── Zoom.tsx                 # Zoom controls
│   │   └── tools/                   # Tool panels
│   ├── ui/                          # Reusable UI primitives
│   └── Slide.tsx                    # Slide preview component
└── hooks/
    └── useEditor.ts                 # Centralized editor state
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd carouso

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the editor.

### Build for Production

```bash
npm run build
npm start
```

## Usage

### Editor Interface

1. **Canvas** - View and navigate between slides
2. **Inspector** - Edit slide content, style, layers, and AI features
3. **Bottom Dock** - Quick slide navigation and management
4. **Zoom Controls** - Adjust canvas zoom (60% - 130%)

### Available Tools

- **Content** - Edit text, images, and buttons
- **Style** - Customize colors, fonts, and branding
- **Add** - Insert new elements (text, shapes, images)
- **Layers** - Manage element visibility and stacking
- **AI** - Rewrite content with AI assistance

### Supported Platforms

| Platform | Aspect Ratio | Dimensions | Formats |
|----------|--------------|------------|---------|
| Instagram Reels | 9:16 | 1080×1920 | PNG, JPG |
| Instagram Feed | 1:1 | 1080×1080 | PNG, JPG |
| Instagram Story | 9:16 | 1080×1920 | PNG, JPG |
| TikTok | 9:16 | 1080×1920 | PNG, JPG |
| LinkedIn Post | 1.2:1 | 1200×1000 | PNG, JPG |
| LinkedIn Carousel | 1.2:1 | 1200×1000 | PNG, JPG |
| Twitter/X | 16:9 | 1600×900 | PNG, JPG |
| Pinterest Pin | 2:3 | 1000×1500 | PNG, JPG |

## Development

### Adding a New Platform

1. Update `app/lib/types/platforms.ts` to add the platform ID
2. Add configuration in `app/lib/constants/platforms.ts`

```typescript
export const PLATFORMS: Record<PlatformId, PlatformConfig> = {
  // ... existing platforms
  your_platform: {
    id: 'your_platform',
    name: 'Your Platform',
    defaultAspectRatio: 16 / 9,
    dimensions: { width: 1920, height: 1080 },
    exportFormats: ['png', 'jpg'],
    description: '16:9 landscape format',
    icon: 'image',
  },
};
```

### Creating New Templates

Add templates to `app/lib/templates/` and register them in `index.ts`.

### State Management

The editor uses a centralized state hook (`useEditor`) with the following actions:

- `SET_SLIDE` - Update slide content
- `SET_SELECTED` - Change active slide
- `SET_ZOOM` - Adjust zoom level
- `SET_TOOL` - Switch active tool
- `SET_PLATFORM` - Change export platform
- `ADD_SLIDE` - Insert new slide
- `DELETE_SLIDE` - Remove slide
- `REORDER_SLIDES` - Rearrange slides

## Roadmap

- [ ] Server-side image rendering (canvas/sharp)
- [ ] Real export functionality
- [ ] Template marketplace
- [ ] User authentication (Clerk integration planned)
- [ ] Cloud storage for projects
- [ ] Collaboration features
- [ ] Animation support
- [ ] Stock image integration
- [ ] Custom font uploads
- [ ] Undo/redo functionality
- [ ] Keyboard shortcuts
- [ ] Auto-save to localStorage

## API Endpoints

### POST /api/export

Export carousel slides as images.

**Request:**
```json
{
  "slides": SlideData[],
  "platform": "instagram_reels",
  "format": "png"
}
```

**Response:**
```json
{
  "success": true,
  "downloadUrl": "https://..."
}
```

*Note: Export API is currently a skeleton. Implementation coming soon.*

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Icons inspired by [Lucide](https://lucide.dev/)
- Design system inspired by modern SaaS applications

---

**Made with ❤️ for content creators**
