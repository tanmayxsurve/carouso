# 📋 COMPLETE TEMPLATE SPECIFICATION - Modern Gradient

## 🎯 TEMPLATE METADATA

```
ID:          modern-gradient-demo
Version:     1.0.0
Name:        Modern Gradient
Description: Bold gradient backgrounds with modern typography - perfect for tech and startup content
Author:      Carouso
Category:    ['Modern', 'Business']
Tags:        ['gradient', 'bold', 'tech', 'startup']
Featured:    true
```

---

## 🎨 DESIGN SYSTEM (TOKENS)

### Colors
```
primary:        #8b7cf6         (Purple)
primaryDark:    #4c3fd1         (Darker Purple)
primaryDeeper:  #1b1a4a         (Deepest Purple)
accent:         #d9ff3f         (Lime Green)
text:           #ffffff         (White)
textMuted:      rgba(255,255,255,0.8)  (White 80% opacity)
dark:           #0b0b0f         (Almost Black)
```

### Fonts
```
Name:     Inter
Weights:  400 (Regular), 600 (Medium), 700 (Bold), 900 (Black)
```

### Spacing
```
xs:  4px
sm:  8px
md:  16px
lg:  32px
xl:  48px
```

---

## 📱 SUPPORTED PLATFORMS

```
✓ instagram_feed_portrait   (1080×1350)
✓ instagram_feed_square     (1080×1080)
✓ instagram_stories         (1080×1920)
✓ tiktok_video              (1080×1920)
✓ linkedin_portrait         (1080×1350)
✓ linkedin_square           (1080×1080)
```

---

## 📊 SLIDE 1: COVER

### Slide Info
```
ID:         slide-1
Type:       cover
Label:      Cover
Background: linear-gradient(160deg, #8b7cf6, #4c3fd1 60%, #1b1a4a)
```

### Element 1: TAG
```
ID:              tag-1
Type:            text
Position X:      32
Position Y:      32
Width:           296
Height:          20
Z-Index:         10

Content:         FEATURED
Font Family:     Inter
Font Size:       10px
Font Weight:     700 (Bold)
Color:           #d9ff3f (Lime)
Alignment:       left
Text Transform:  uppercase
Letter Spacing:  2.5px
```

### Element 2: TITLE
```
ID:              title-1
Type:            text
Position X:      32
Position Y:      180
Width:           296
Height:          180
Z-Index:         10

Content:         Build Better Products
Font Family:     Inter
Font Size:       88px
Font Weight:     900 (Black)
Color:           #ffffff (White)
Alignment:       left
Line Height:     0.95
Letter Spacing:  -1px
```

### Element 3: BODY
```
ID:              body-1
Type:            text
Position X:      32
Position Y:      380
Width:           296
Height:          60
Z-Index:         10

Content:         Learn the strategies that top companies like Figma, Stripe & Notion use to ship faster and delight their users.
Font Family:     Inter
Font Size:       13px
Font Weight:     400 (Regular)
Color:           #ffffff (White)
Alignment:       left
Line Height:     1.5
Opacity:         0.8 (80%)
```

### Element 4: CTA BUTTON
```
ID:              cta-1
Type:            text
Position X:      32
Position Y:      460
Width:           100
Height:          32
Z-Index:         10

Content:         Learn more
Font Family:     Inter
Font Size:       11px
Font Weight:     700 (Bold)
Color:           #0b0b0f (Dark text)
Alignment:       center
Background:      #d9ff3f (Lime button)
Padding:         8px
Border Radius:   999px (pill shape)
```

### Element 5: PAGE NUMBER
```
ID:              page-1
Type:            text
Position X:      296 (top right)
Position Y:      32
Width:           32
Height:          20
Z-Index:         10

Content:         01
Font Family:     Inter
Font Size:       11px
Font Weight:     600 (Medium)
Color:           #ffffff (White)
Alignment:       right
Opacity:         0.5 (50%)
Locked:          true (users cannot edit)
Editable:        false
```

### Responsive Overrides for Slide 1

**Instagram Feed Square:**
```
Element: title-1
  Font Size: 88px → 72px
  Content: "Build Better Products" → "Build Better\nProducts"
```

**Instagram Stories:**
```
Element: title-1
  Position Y: 180 → 300
  Font Size: 88px → 96px

Element: body-1
  Position Y: 380 → 520

Element: cta-1
  Position Y: 460 → 600
```

---

## 📊 SLIDE 2: KEY POINT 1

### Slide Info
```
ID:         slide-2
Type:       content
Label:      Key Point 1
Background: linear-gradient(160deg, #2b2b30, #0f0f12)
```

### Element 1: TAG
```
ID:              tag-2
Type:            text
Position X:      32
Position Y:      32
Width:           296
Height:          20
Z-Index:         10

Content:         STEP 01
Font Family:     Inter
Font Size:       10px
Font Weight:     700 (Bold)
Color:           #d9ff3f (Lime)
Alignment:       left
Text Transform:  uppercase
Letter Spacing:  2.5px
```

### Element 2: TITLE
```
ID:              title-2
Type:            text
Position X:      32
Position Y:      200
Width:           296
Height:          100
Z-Index:         10

Content:         Start With Research
Font Family:     Inter
Font Size:       36px
Font Weight:     900 (Black)
Color:           #ffffff (White)
Alignment:       left
Line Height:     1.1
Letter Spacing:  -0.5px
```

### Element 3: BODY
```
ID:              body-2
Type:            text
Position X:      32
Position Y:      320
Width:           296
Height:          100
Z-Index:         10

Content:         Understanding your users is the foundation of building products they love. Start with interviews, surveys, and analytics. Talk to 10 customers every week. Document pain points and feature requests systematically.
Font Family:     Inter
Font Size:       13px
Font Weight:     400 (Regular)
Color:           #ffffff (White)
Alignment:       left
Line Height:     1.5
Opacity:         0.8 (80%)
```

### Element 4: PAGE NUMBER
```
ID:              page-2
Type:            text
Position X:      296
Position Y:      32
Width:           32
Height:          20
Z-Index:         10

Content:         02
Font Family:     Inter
Font Size:       11px
Font Weight:     600 (Medium)
Color:           #ffffff (White)
Alignment:       right
Opacity:         0.5 (50%)
Locked:          true
Editable:        false
```

---

## 📊 SLIDE 3: KEY POINT 2

### Slide Info
```
ID:         slide-3
Type:       content
Label:      Key Point 2
Background: #d9ff3f (Solid lime green)
```

### Element 1: TAG
```
ID:              tag-3
Type:            text
Position X:      32
Position Y:      32
Width:           296
Height:          20
Z-Index:         10

Content:         STEP 02
Font Family:     Inter
Font Size:       10px
Font Weight:     700 (Bold)
Color:           #0b0b0f (Dark on bright background)
Alignment:       left
Text Transform:  uppercase
Letter Spacing:  2.5px
```

### Element 2: TITLE
```
ID:              title-3
Type:            text
Position X:      32
Position Y:      200
Width:           296
Height:          100
Z-Index:         10

Content:         Design & Prototype
Font Family:     Inter
Font Size:       36px
Font Weight:     900 (Black)
Color:           #0b0b0f (Dark on bright)
Alignment:       left
Line Height:     1.1
Letter Spacing:  -0.5px
```

### Element 3: BODY
```
ID:              body-3
Type:            text
Position X:      32
Position Y:      320
Width:           296
Height:          100
Z-Index:         10

Content:         Create rapid prototypes to test your ideas. Use tools like Figma or Sketch to iterate quickly before writing code. Test with real users early and often. A good prototype saves months of development time.
Font Family:     Inter
Font Size:       13px
Font Weight:     400 (Regular)
Color:           #0b0b0f (Dark on bright)
Alignment:       left
Line Height:     1.5
Opacity:         0.8 (80%)
```

### Element 4: PAGE NUMBER
```
ID:              page-3
Type:            text
Position X:      296
Position Y:      32
Width:           32
Height:          20
Z-Index:         10

Content:         03
Font Family:     Inter
Font Size:       11px
Font Weight:     600 (Medium)
Color:           #0b0b0f (Dark)
Alignment:       right
Opacity:         0.5 (50%)
Locked:          true
Editable:        false
```

---

## 📊 SLIDE 4: CALL TO ACTION

### Slide Info
```
ID:         slide-4
Type:       cta
Label:      Call to Action
Background: linear-gradient(160deg, #8b7cf6, #4c3fd1 60%, #1b1a4a)
```

### Element 1: TAG
```
ID:              tag-4
Type:            text
Position X:      32
Position Y:      32
Width:           296
Height:          20
Z-Index:         10

Content:         READY TO START?
Font Family:     Inter
Font Size:       10px
Font Weight:     700 (Bold)
Color:           #d9ff3f (Lime)
Alignment:       left
Text Transform:  uppercase
Letter Spacing:  2.5px
```

### Element 2: TITLE
```
ID:              title-4
Type:            text
Position X:      32
Position Y:      200
Width:           296
Height:          120
Z-Index:         10

Content:         Join 10,000+ Makers
Font Family:     Inter
Font Size:       48px
Font Weight:     900 (Black)
Color:           #ffffff (White)
Alignment:       left
Line Height:     1.0
Letter Spacing:  -1px
```

### Element 3: BODY
```
ID:              body-4
Type:            text
Position X:      32
Position Y:      340
Width:           296
Height:          60
Z-Index:         10

Content:         Get weekly tips on building better products, straight to your inbox. Learn from industry leaders, real case studies, and proven strategies from companies doing $1M+ ARR.
Font Family:     Inter
Font Size:       13px
Font Weight:     400 (Regular)
Color:           #ffffff (White)
Alignment:       left
Line Height:     1.5
Opacity:         0.8 (80%)
```

### Element 4: CTA BUTTON
```
ID:              cta-4
Type:            text
Position X:      32
Position Y:      420
Width:           120
Height:          32
Z-Index:         10

Content:         Subscribe now
Font Family:     Inter
Font Size:       11px
Font Weight:     700 (Bold)
Color:           #0b0b0f (Dark text)
Alignment:       center
Background:      #d9ff3f (Lime button)
Padding:         8px
Border Radius:   999px (pill shape)
```

### Element 5: PAGE NUMBER
```
ID:              page-4
Type:            text
Position X:      296
Position Y:      32
Width:           32
Height:          20
Z-Index:         10

Content:         04
Font Family:     Inter
Font Size:       11px
Font Weight:     600 (Medium)
Color:           #ffffff (White)
Alignment:       right
Opacity:         0.5 (50%)
Locked:          true
Editable:        false
```

---

## 🗺️ ELEMENT MAPPINGS

These mappings tell the adapter which elements correspond to SlideData fields:

```
tag:   tag-1      (Used for tag field)
title: title-1    (Used for title field)
body:  body-1     (Used for body field)
cta:   cta-1      (Used for CTA field)
```

**Note:** The adapter automatically looks for slide-specific elements:
- Slide 1: tag-1, title-1, body-1, cta-1
- Slide 2: tag-2, title-2, body-2 (no cta-2)
- Slide 3: tag-3, title-3, body-3 (no cta-3)
- Slide 4: tag-4, title-4, body-4, cta-4

---

## 📐 POSITIONING REFERENCE

Canvas base dimensions: 360×450px (scales to 1080×1350px for Instagram Portrait)

```
┌─────────────────────────────────────────┐
│ [TAG]                       [PAGE #01]  │  y=32
│                                         │
│                                         │
│                                         │
│                                         │
│           [TITLE]                       │  y=180-200
│           [TITLE]                       │
│           [TITLE]                       │
│                                         │
│           [BODY TEXT]                   │  y=320-380
│           [BODY TEXT]                   │
│           [BODY TEXT]                   │
│                                         │
│           [CTA BUTTON]                  │  y=420-460
│                                         │
└─────────────────────────────────────────┘
  x=32              x=296
  (left margin)     (right edge)
```

---

## 🎨 COLOR USAGE BY SLIDE

| Slide | Background | Tag Color | Title Color | Body Color | CTA |
|-------|-----------|-----------|------------|-----------|-----|
| 1 | Purple gradient | Lime (#d9ff3f) | White (#fff) | White (#fff) | Lime button |
| 2 | Dark gradient | Lime (#d9ff3f) | White (#fff) | White (#fff) | — |
| 3 | Lime (#d9ff3f) | Dark (#0b0b0f) | Dark (#0b0b0f) | Dark (#0b0b0f) | — |
| 4 | Purple gradient | Lime (#d9ff3f) | White (#fff) | White (#fff) | Lime button |

---

## 📏 FONT SIZES BY TYPE

| Element Type | Font Size | Font Weight | Usage |
|-------------|-----------|------------|-------|
| Tag/Label | 10px | 700 | "FEATURED", "STEP 01", etc |
| Title (Big) | 88px | 900 | Slide 1 main title |
| Title (Medium) | 48px | 900 | Slide 4 title |
| Title (Small) | 36px | 900 | Slides 2 & 3 titles |
| Body Text | 13px | 400 | Description & CTA copy |
| Page Number | 11px | 600 | Slide counter |

---

## ✨ SPECIAL FEATURES

### Locked Elements
Page numbers (page-1, page-2, page-3, page-4) are locked and cannot be edited by users.

### Responsive Overrides
Only Slide 1 has responsive overrides for:
- **Square format:** Smaller title (72px), line break in text
- **Stories format:** Repositioned elements, larger title (96px)

Slides 2, 3, 4 have no responsive overrides and will auto-scale for other platforms.

### Element Opacity
- Body text: 0.8 (80% opacity) for subtle effect
- Page numbers: 0.5 (50% opacity) for decorative feel

---

## 🔄 HOW TO USE THIS AS A TEMPLATE

When creating a new template, provide:

1. **Metadata** - ID, name, description, tags
2. **Design System** - Colors, fonts, spacing
3. **For Each Slide:**
   - Background (color, gradient, or image)
   - Elements with their properties:
     - Position (x, y)
     - Size (width, height)
     - Text content
     - Font properties
     - Colors
4. **Platforms** - Which to support
5. **Responsive Overrides** (optional)

---

## 📋 TOTAL ELEMENT COUNT

- **Total Elements:** 19 (5 per slide + 4 on slide 4)
- **Text Elements:** 19 (all elements are text)
- **Locked Elements:** 4 (page numbers)
- **Editable Elements:** 15
- **CTA Buttons:** 2 (Slide 1 and Slide 4)

---

## 🎯 SUMMARY FOR NEW TEMPLATES

Use this exact same structure for new templates:
- Design system with colors, fonts, spacing
- 3-4 slides minimum
- Elements positioned consistently
- Tags for navigation
- Page numbers as decorative
- CTAs on key slides
- Responsive overrides for key layouts
- Locked elements where needed

