# PG Food Management System - Design System Documentation

## Overview
A clean, modern, and professional design system for the PG Food Management System that prioritizes usability, consistency, and visual appeal.

---

## 1. Color Palette

### Primary Colors
- **Primary Green**: `#047857` (emerald-700)
  - Usage: Primary buttons, active states, success messages
  - Hex: #047857
  - RGB: rgb(4, 120, 87)

- **Primary Dark**: `#065f46` (emerald-800)
  - Usage: Hover states, dark backgrounds
  - Hex: #065f46
  - RGB: rgb(6, 95, 70)

- **Primary Light**: `#d1fae5` (emerald-100)
  - Usage: Light backgrounds, subtle highlights
  - Hex: #d1fae5
  - RGB: rgb(209, 250, 229)

### Neutral Colors
- **Background**: `#ffffff` (white)
- **Surface**: `#f9fafb` (gray-50)
- **Border**: `#e5e7eb` (gray-200)
- **Text Primary**: `#111827` (gray-900)
- **Text Secondary**: `#6b7280` (gray-500)

### Semantic Colors
- **Success**: `#047857` (emerald-700)
- **Warning**: `#f59e0b` (amber-500)
- **Error**: `#dc2626` (red-600)
- **Info**: `#3b82f6` (blue-500)

---

## 2. Typography

### Font Stack
- **Primary Font**: Inter (Google Fonts)
  - Fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
- **Mono Font**: JetBrains Mono
  - Fallback: "Courier New", monospace

### Font Sizes & Weights
```
Display:   48px / 3rem    - font-bold (700)
Heading 1: 36px / 2.25rem - font-bold (700)
Heading 2: 30px / 1.875rem - font-semibold (600)
Heading 3: 24px / 1.5rem   - font-semibold (600)
Heading 4: 20px / 1.25rem  - font-medium (500)
Body Large: 18px / 1.125rem - font-normal (400)
Body:      16px / 1rem     - font-normal (400)
Body Small: 14px / 0.875rem - font-normal (400)
Caption:   12px / 0.75rem  - font-normal (400)
```

### Line Heights
- Tight: 1.25
- Normal: 1.5
- Relaxed: 1.75

---

## 3. Spacing System

Using 4px base unit (Tailwind default):
```
xs:  4px   (1)
sm:  8px   (2)
md:  16px  (4)
lg:  24px  (6)
xl:  32px  (8)
2xl: 48px  (12)
3xl: 64px  (16)
```

---

## 4. Component Design Principles

### Buttons
- **Primary**: Solid emerald-700 background, white text
- **Secondary**: White background, emerald-700 border and text
- **Destructive**: Red-600 background, white text
- **Ghost**: Transparent background, hover gray-100

### Cards
- White background
- Gray-200 border (1px)
- Subtle shadow on hover
- 8px border radius
- 24px padding

### Forms
- 16px padding inputs
- Gray-200 border (1px)
- Focus: emerald-700 ring (2px)
- 6px border radius
- Clear label hierarchy

### Tables
- Zebra striping (gray-50 alternate rows)
- Hover state: gray-100
- Clear header distinction
- Adequate spacing between rows

---

## 5. Layout Structure

### Container Widths
```
Mobile:  100% (with 16px padding)
Tablet:  768px max-width
Desktop: 1280px max-width
Wide:    1536px max-width
```

### Grid System
- 12-column grid
- 16px gutter
- Responsive breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px

### Navigation
- Fixed height: 64px
- White background
- Bottom border: gray-200
- Logo left, actions right

---

## 6. Icons & Imagery

### Icons
- Library: Lucide React
- Size: 20px default, 16px small, 24px large
- Color: Inherit from parent
- Stroke width: 2px

### Images
- Border radius: 8px
- Aspect ratios: 16:9 (landscape), 1:1 (square), 4:3 (standard)
- Object fit: cover for thumbnails, contain for full view

---

## 7. Interactive States

### Hover
- Opacity: 0.9 for buttons
- Background: gray-100 for interactive elements
- Transition: 150ms ease-in-out

### Focus
- Ring: 2px emerald-700
- Ring offset: 2px
- Outline: none (use ring instead)

### Active
- Scale: 0.98 for buttons
- Background: emerald-800

### Disabled
- Opacity: 0.5
- Cursor: not-allowed
- Pointer events: none

---

## 8. Animation & Motion

### Transitions
- Duration: 150ms (default), 300ms (slow)
- Easing: ease-in-out
- Properties: opacity, transform, background-color

### Micro-interactions
- Button press: scale(0.98)
- Card hover: translateY(-2px) + shadow
- Modal enter: fade + scale(0.95 → 1)

---

## 9. Accessibility

### Contrast Ratios
- Text on background: 4.5:1 minimum
- Large text: 3:1 minimum
- Interactive elements: 3:1 minimum

### Focus Indicators
- Always visible
- 2px solid ring
- Sufficient contrast

### Keyboard Navigation
- All interactive elements accessible
- Logical tab order
- Skip links available

---

## 10. Reusable Components

### Core Components
1. **Button** - Primary, Secondary, Destructive, Ghost variants
2. **Card** - Container with header, content, footer
3. **Input** - Text, Email, Password, Number
4. **Select** - Dropdown with search
5. **Badge** - Status indicators
6. **Alert** - Success, Warning, Error, Info
7. **Modal** - Dialog overlay
8. **Table** - Data display with sorting
9. **Tabs** - Content switching
10. **Avatar** - User profile image

### Dashboard Components
1. **StatCard** - Metric display with icon
2. **FeedbackCard** - User feedback display
3. **DishCard** - Food item display
4. **RatingStars** - Star rating display
5. **ImageViewer** - Full-screen image modal
6. **DatePicker** - Calendar input
7. **EmptyState** - No data placeholder

---

## 11. Page Structure

### Standard Layout
```
┌─────────────────────────────┐
│        Navigation           │
├─────────────────────────────┤
│                             │
│         Header              │
│    (Title + Actions)        │
│                             │
├─────────────────────────────┤
│                             │
│         Content             │
│    (Main page content)      │
│                             │
└─────────────────────────────┘
```

### Dashboard Layout
```
┌─────────────────────────────┐
│        Navigation           │
├─────────────────────────────┤
│  Title + Filters + Actions  │
├─────────────────────────────┤
│  ┌───────┐  ┌───────┐      │
│  │ Stat  │  │ Stat  │      │
│  └───────┘  └───────┘      │
├─────────────────────────────┤
│         Data Table          │
│    or Card Grid             │
└─────────────────────────────┘
```

---

## 12. Role-Based Design

### User Dashboard (PG User)
- **Accent**: Emerald-700
- **Focus**: Meal viewing and rating
- **Layout**: Card-based grid

### Kitchen Dashboard
- **Accent**: Emerald-700
- **Focus**: Dish creation and management
- **Layout**: Form sidebar + list view

### Manager Dashboard
- **Accent**: Emerald-700
- **Focus**: Analytics and reports
- **Layout**: Stats + table view

---

## 13. Responsive Design

### Mobile First Approach
- Base styles for mobile (320px+)
- Progressively enhance for larger screens
- Touch-friendly targets (44px minimum)

### Breakpoint Strategy
- Mobile: Single column, stacked
- Tablet: 2-column grid where appropriate
- Desktop: Full layout with sidebars

---

## 14. Design Tokens

```css
/* Colors */
--color-primary: #047857;
--color-primary-hover: #065f46;
--color-primary-light: #d1fae5;
--color-surface: #f9fafb;
--color-border: #e5e7eb;

/* Typography */
--font-sans: 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Spacing */
--spacing-unit: 4px;

/* Border Radius */
--radius-sm: 4px;
--radius-md: 6px;
--radius-lg: 8px;
--radius-xl: 12px;

/* Shadows */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
```

---

## 15. Implementation Guidelines

### DO's
✓ Use consistent spacing (4px base unit)
✓ Maintain color contrast ratios
✓ Use semantic HTML
✓ Keep component hierarchy shallow
✓ Reuse existing components
✓ Test on multiple screen sizes
✓ Ensure keyboard accessibility

### DON'Ts
✗ Use random spacing values
✗ Mix different color schemes
✗ Use gradients excessively
✗ Create one-off components
✗ Ignore loading states
✗ Skip error handling UI
✗ Forget mobile optimization

---

## 16. Component File Structure

```
components/
├── ui/                  # Shadcn components
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   └── ...
├── dashboard/           # Dashboard-specific
│   ├── stat-card.tsx
│   ├── feedback-card.tsx
│   └── dish-card.tsx
├── common/             # Shared components
│   ├── page-header.tsx
│   ├── empty-state.tsx
│   └── loading-spinner.tsx
└── layout/             # Layout components
    ├── navigation.tsx
    └── container.tsx
```

---

## Conclusion

This design system ensures consistency, maintainability, and a professional appearance throughout the PG Food Management System. Follow these guidelines to create a cohesive user experience.
