# Rush UI Kit

A comprehensive, production-ready UI component library built with React, TypeScript, and Tailwind CSS. Features a complete set of UI components with full dark/light theme support using a carefully designed color system.

## 🎨 Features

- **Complete Component Library**: Buttons, inputs, tables, cards, badges, notifications, dropdowns, checkboxes, switches, tabs, tooltips, logo, and more
- **Brand Identity**: Official Rush logo with theme-aware variants (icon & full logo)
- **Dual Theme Support**: Beautiful dark mode (default) and light mode with smooth transitions
- **Auto Theme Detection**: Automatically respects user's system theme preferences
- **Professional Color System**: Teal brand color with complementary 2-color combinations
- **Production-Ready Design**: Inspired by Linear, Stripe, Vercel, and Notion
- **Full Accessibility**: WCAG AA compliant with proper contrast ratios
- **Enhanced Features**: Glassmorphism effects, elevation system with 5 shadow levels, colored shadows
- **Type-Safe**: Built with TypeScript for better developer experience

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd rush-ui-kit

# Install dependencies
npm install
# or
pnpm install
# or
yarn install
```

### Development

```bash
npm run dev
```

Open your browser and navigate to the provided local URL.

## 📁 Project Structure

```
rush-ui-kit/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── ui/                    # Base UI components (shadcn/Radix)
│   │   │   │   ├── button.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── checkbox.tsx
│   │   │   │   ├── select.tsx
│   │   │   │   ├── table.tsx
│   │   │   │   ├── badge.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── progress.tsx
│   │   │   │   ├── tabs.tsx
│   │   │   │   ├── tooltip.tsx
│   │   │   │   ├── switch.tsx
│   │   │   │   └── alert.tsx
│   │   │   │
│   │   │   └── showcase/              # Component showcases & examples
│   │   │       ├── ButtonShowcase.tsx
│   │   │       ├── InputShowcase.tsx
│   │   │       ├── TableShowcase.tsx
│   │   │       ├── ColorPalette.tsx
│   │   │       ├── ColorCombinations.tsx
│   │   │       ├── EnhancedFeaturesShowcase.tsx
│   │   │       └── ThemeDocumentation.tsx
│   │   │
│   │   └── App.tsx                    # Main application
│   │
│   └── styles/
│       ├── theme.css                  # Theme variables & color system
│       ├── fonts.css                  # Font imports
│       └── globals.css                # Global styles & Tailwind base
│
├── package.json
└── README.md
```

## 🎨 Color System

### Primary Colors

- **Teal** (`#00b4a6`): Primary brand color, used for main CTAs and interactive elements
- **Red** (`#e63946`): Emergency alerts and critical actions
- **Amber** (`#f59e0b`): Warnings and important notifications

### 2-Color Combinations

The kit includes 6 professionally curated color combinations:

1. **Tech & Sophisticated** (Teal + Purple) - Modern SaaS products
2. **Professional & Trustworthy** (Teal + Blue) - Corporate dashboards
3. **Natural & Harmonious** (Teal + Emerald) - Health & wellness apps
4. **Energetic & Modern** (Teal + Coral) - Creative tools
5. **Balanced & Warm** (Teal + Amber) - E-commerce platforms
6. **Clean & Minimal** (Teal Monochromatic) - Documentation sites

### Theme Variables

All colors are defined as CSS custom properties in `/src/styles/theme.css`:

```css
/* Backgrounds */
--rush-bg           /* Main background */
--rush-bg2          /* Secondary background */
--rush-bg3          /* Tertiary background */
--rush-bg-sunken    /* Sunken/inset background */

/* Text */
--rush-text-1       /* Primary text (highest contrast) */
--rush-text-2       /* Secondary text */
--rush-text-3       /* Tertiary text */
--rush-text-4       /* Muted text (lowest contrast) */

/* Borders & Interactions */
--rush-border       /* Default border color */
--rush-hover-bg     /* Hover state background */

/* Brand Colors */
--rush-teal         /* Primary brand color */
--rush-red          /* Emergency/critical */
--rush-amber        /* Warning/important */

/* Shadows */
--rush-shadow-sm    /* Small shadow */
--rush-shadow-md    /* Medium shadow */
--rush-shadow-lg    /* Large shadow */
--rush-shadow-xl    /* Extra large shadow */
--rush-shadow-2xl   /* Dramatic shadow */
```

## 🧩 Using Components in Your Project

### 1. Copy the Components

Copy the `/src/app/components/ui` folder to your project:

```bash
cp -r src/app/components/ui your-project/src/components/ui
```

### 2. Copy the Theme System

Copy the theme CSS files:

```bash
cp src/styles/theme.css your-project/src/styles/
```

### 3. Import in Your CSS

```css
/* In your main CSS file */
@import './styles/theme.css';
```

### 4. Use Components

```tsx
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

function MyComponent() {
  return (
    <Card>
      <h2 style={{ color: 'var(--rush-text-1)' }}>Welcome</h2>
      <Input placeholder="Enter your name" />
      <Button style={{ background: 'var(--rush-teal)', color: 'white' }}>
        Submit
      </Button>
    </Card>
  );
}
```

## 🎯 Theme Switcher Implementation

```tsx
import { useState, useEffect } from 'react';

function ThemeSwitcher() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'auto'>('auto');

  useEffect(() => {
    const applyTheme = (themeMode: 'dark' | 'light' | 'auto') => {
      let effectiveTheme: 'dark' | 'light';

      if (themeMode === 'auto') {
        effectiveTheme = window.matchMedia('(prefers-color-scheme: dark)').matches 
          ? 'dark' 
          : 'light';
      } else {
        effectiveTheme = themeMode;
      }

      if (effectiveTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    };

    applyTheme(theme);
  }, [theme]);

  return (
    <button onClick={() => setTheme(/* toggle logic */)}>
      Toggle Theme
    </button>
  );
}
```

## 📋 Component Examples

### Logo

```tsx
import { Logo } from '@/components/ui/logo';

// Icon variant (for headers, navigation)
<Logo variant="icon" size="md" />

// Full logo with text (for landing pages, hero sections)
<Logo variant="full" size="lg" />

// Theme-aware: automatically switches between light/dark logo variants
```

### Button

```tsx
<Button style={{ background: 'var(--rush-teal)', color: 'white' }}>
  Primary Action
</Button>

<Button variant="outline" style={{ borderColor: 'var(--rush-teal)', color: 'var(--rush-teal)' }}>
  Secondary Action
</Button>
```

### Table

```tsx
<Table>
  <TableHeader>
    <TableRow style={{ background: 'var(--rush-bg2)' }}>
      <TableHead style={{ color: 'var(--rush-text-1)' }}>Name</TableHead>
      <TableHead style={{ color: 'var(--rush-text-1)' }}>Email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow style={{ background: 'var(--rush-bg3)' }}>
      <TableCell style={{ color: 'var(--rush-text-1)' }}>John Doe</TableCell>
      <TableCell style={{ color: 'var(--rush-text-2)' }}>john@example.com</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Badges with Status Colors

```tsx
<Badge style={{ background: 'var(--rush-teal)', color: 'white' }}>
  Active
</Badge>

<Badge style={{ background: 'var(--rush-amber)', color: 'white' }}>
  Warning
</Badge>

<Badge style={{ background: 'var(--rush-red)', color: 'white' }}>
  Critical
</Badge>
```

## 🎨 Customization

### Changing Brand Colors

Edit `/src/styles/theme.css`:

```css
:root {
  /* Change the primary brand color */
  --rush-teal-500: #00b4a6;  /* Replace with your brand color */
  --rush-teal: var(--rush-teal-500);
}
```

### Adding New Color Combinations

```css
:root {
  /* Your custom combination */
  --combo-custom-primary: #your-color;
  --combo-custom-secondary: #your-secondary-color;
}
```

### Adjusting Dark/Light Mode Colors

```css
/* Dark mode (default) */
:root {
  --rush-bg: #0a0a0a;
  --rush-text-1: #ffffff;
}

/* Light mode */
[data-theme="light"] {
  --rush-bg: #ffffff;
  --rush-text-1: #171717;
}
```

## 🛠 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon system

## 📦 Available Components

- ✅ Logo (Icon & Full variants with theme awareness)
- ✅ Buttons (Primary, Secondary, Outline, Ghost, Destructive)
- ✅ Form Inputs (Text, Email, Password, Search, Textarea)
- ✅ Checkboxes & Radio Buttons
- ✅ Switches (Toggle)
- ✅ Dropdowns & Select Menus
- ✅ Tables (Standard, Striped, with Styled Headers)
- ✅ Cards (With headers, footers, and variants)
- ✅ Badges & Tags
- ✅ Notifications & Alerts (Info, Success, Warning, Error)
- ✅ Progress Bars & Indicators
- ✅ Tabs Navigation
- ✅ Tooltips
- ✅ Color Palette Showcase
- ✅ 2-Color Combination System

## ♿️ Accessibility

- WCAG AA compliant contrast ratios (minimum 4.5:1 for text)
- Keyboard navigation support
- Screen reader friendly
- Focus indicators on all interactive elements
- Semantic HTML structure

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

Design inspiration from:
- [Linear](https://linear.app) - Clean, minimal design
- [Stripe](https://stripe.com) - Professional color usage
- [Vercel](https://vercel.com) - Modern UI patterns
- [Notion](https://notion.so) - Thoughtful interactions

## 📧 Support

For questions or support, please open an issue in the GitHub repository.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS