# Rush UI Kit - Quick Reference Card

Fast lookup for common tasks and patterns. Bookmark this page!

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development
npm run dev

# Build for production
npm run build
```

## 📦 Install in New Project

```bash
# Install required packages
npm install lucide-react class-variance-authority clsx tailwind-merge
npm install @radix-ui/react-checkbox @radix-ui/react-select @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-tooltip @radix-ui/react-progress

# Copy theme and components
cp -r rush-ui-kit/src/styles/theme.css your-project/src/styles/
cp -r rush-ui-kit/src/app/components/ui your-project/src/components/
```

## 🎨 Theme Colors

### CSS Variables

```css
/* Backgrounds */
var(--rush-bg)          /* Main background */
var(--rush-bg2)         /* Raised surface */
var(--rush-bg3)         /* Elevated surface */
var(--rush-bg-sunken)   /* Inset/sunken */

/* Text */
var(--rush-text-1)      /* Primary (highest contrast) */
var(--rush-text-2)      /* Secondary */
var(--rush-text-3)      /* Tertiary */
var(--rush-text-4)      /* Muted (lowest contrast) */

/* Brand */
var(--rush-teal)        /* Primary brand color */
var(--rush-red)         /* Emergency/critical */
var(--rush-amber)       /* Warning/important */

/* Borders */
var(--rush-border)      /* Standard border */
var(--rush-hover-bg)    /* Hover background */

/* Shadows */
var(--rush-shadow-sm)   /* Subtle */
var(--rush-shadow-md)   /* Standard */
var(--rush-shadow-lg)   /* Prominent */
var(--rush-shadow-xl)   /* Strong */
var(--rush-shadow-2xl)  /* Dramatic */
```

## 🧩 Component Quick Reference

### Button

```tsx
import { Button } from '@/components/ui/button';

// Primary
<Button style={{ background: 'var(--rush-teal)', color: 'white' }}>
  Click me
</Button>

// Outline
<Button variant="outline">Click me</Button>

// Destructive
<Button style={{ background: 'var(--rush-red)', color: 'white' }}>
  Delete
</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
```

### Input

```tsx
import { Input } from '@/components/ui/input';

// Text
<Input type="text" placeholder="Enter text" />

// Email
<Input type="email" placeholder="you@example.com" />

// Password
<Input type="password" placeholder="••••••••" />

// With theming
<Input 
  style={{
    background: 'var(--rush-bg3)',
    borderColor: 'var(--rush-border)',
    color: 'var(--rush-text-1)'
  }}
/>
```

### Checkbox

```tsx
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

<div className="flex items-center gap-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms</Label>
</div>
```

### Select

```tsx
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Choose option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="1">Option 1</SelectItem>
    <SelectItem value="2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

### Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

<Card style={{ 
  background: 'var(--rush-bg3)',
  borderColor: 'var(--rush-border)'
}}>
  <CardHeader>
    <CardTitle style={{ color: 'var(--rush-text-1)' }}>
      Card Title
    </CardTitle>
    <CardDescription style={{ color: 'var(--rush-text-3)' }}>
      Description
    </CardDescription>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
</Card>
```

### Badge

```tsx
import { Badge } from '@/components/ui/badge';

// Status badges
<Badge style={{ background: 'var(--rush-teal)', color: 'white' }}>
  Active
</Badge>

<Badge style={{ background: 'var(--rush-amber)', color: 'white' }}>
  Warning
</Badge>

<Badge style={{ background: 'var(--rush-red)', color: 'white' }}>
  Critical
</Badge>

// Variants
<Badge variant="outline">Outline</Badge>
<Badge variant="secondary">Secondary</Badge>
```

### Table

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';

<Table>
  <TableHeader>
    <TableRow style={{ background: 'var(--rush-bg2)' }}>
      <TableHead style={{ color: 'var(--rush-text-1)' }}>Name</TableHead>
      <TableHead style={{ color: 'var(--rush-text-1)' }}>Email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow style={{ background: 'var(--rush-bg3)' }}>
      <TableCell style={{ color: 'var(--rush-text-1)' }}>John</TableCell>
      <TableCell style={{ color: 'var(--rush-text-2)' }}>john@example.com</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Alert

```tsx
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Info, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

// Info
<Alert style={{ borderColor: 'var(--rush-teal)' }}>
  <Info className="h-4 w-4" style={{ color: 'var(--rush-teal)' }} />
  <AlertTitle>Info</AlertTitle>
  <AlertDescription>Information message</AlertDescription>
</Alert>

// Success
<Alert style={{ borderColor: 'var(--rush-teal)' }}>
  <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--rush-teal)' }} />
  <AlertTitle>Success</AlertTitle>
  <AlertDescription>Success message</AlertDescription>
</Alert>

// Warning
<Alert style={{ borderColor: 'var(--rush-amber)' }}>
  <AlertTriangle className="h-4 w-4" style={{ color: 'var(--rush-amber)' }} />
  <AlertTitle>Warning</AlertTitle>
  <AlertDescription>Warning message</AlertDescription>
</Alert>

// Error
<Alert style={{ borderColor: 'var(--rush-red)' }}>
  <XCircle className="h-4 w-4" style={{ color: 'var(--rush-red)' }} />
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Error message</AlertDescription>
</Alert>
```

### Tabs

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

### Progress

```tsx
import { Progress } from '@/components/ui/progress';

<Progress value={60} />
```

### Tooltip

```tsx
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>Hover me</TooltipTrigger>
    <TooltipContent>
      <p>Tooltip content</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

### Switch

```tsx
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

<div className="flex items-center gap-2">
  <Switch id="notifications" />
  <Label htmlFor="notifications">Enable notifications</Label>
</div>
```

## 🎨 2-Color Combinations

```css
/* Tech & Sophisticated (Teal + Purple) */
var(--combo-tech-primary)
var(--combo-tech-secondary)

/* Professional (Teal + Blue) */
var(--combo-pro-primary)
var(--combo-pro-secondary)

/* Natural (Teal + Emerald) */
var(--combo-eco-primary)
var(--combo-eco-secondary)

/* Energetic (Teal + Coral) */
var(--combo-energy-primary)
var(--combo-energy-secondary)

/* Balanced (Teal + Amber) */
var(--combo-warm-primary)
var(--combo-warm-secondary)

/* Minimal (Teal Mono) */
var(--combo-mono-primary)
var(--combo-mono-secondary)
```

## 🌓 Theme Switcher

```tsx
import { useState, useEffect } from 'react';

const [theme, setTheme] = useState<'dark' | 'light' | 'auto'>('auto');

useEffect(() => {
  const effectiveTheme = theme === 'auto' 
    ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    : theme;
    
  if (effectiveTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}, [theme]);

const toggleTheme = () => {
  const themes = ['dark', 'light', 'auto'];
  const next = themes[(themes.indexOf(theme) + 1) % 3];
  setTheme(next);
};
```

## 📁 Import Shortcuts

```tsx
// Individual imports
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Centralized import (if using index.ts)
import { Button, Input, Card, Badge } from '@/components/ui';

// Showcase components
import { ButtonShowcase } from '@/components/showcase/ButtonShowcase';
```

## ✅ Color Usage Rules

| Element | Color Variable | Usage |
|---------|---------------|-------|
| Primary CTA | `--rush-teal` | Main buttons, links |
| Emergency | `--rush-red` | Delete, errors, critical |
| Warning | `--rush-amber` | Warnings, alerts |
| Main BG | `--rush-bg` | Page background |
| Card BG | `--rush-bg3` | Cards, panels |
| Heading | `--rush-text-1` | H1-H6 |
| Body Text | `--rush-text-2` | Paragraphs |
| Meta Text | `--rush-text-3` | Timestamps, labels |
| Borders | `--rush-border` | All borders |

## 🎯 Common Patterns

### Themed Container

```tsx
<div style={{
  background: 'var(--rush-bg3)',
  border: '1px solid var(--rush-border)',
  boxShadow: 'var(--rush-shadow-md)',
  borderRadius: '0.5rem',
  padding: '1.5rem'
}}>
  Content
</div>
```

### Status Badge

```tsx
const getStatusBadge = (status: string) => {
  const styles = {
    active: { background: 'var(--rush-teal)', color: 'white' },
    warning: { background: 'var(--rush-amber)', color: 'white' },
    error: { background: 'var(--rush-red)', color: 'white' },
  };
  
  return <Badge style={styles[status]}>{status}</Badge>;
};
```

### Form Field

```tsx
<div className="space-y-2">
  <Label htmlFor="email" style={{ color: 'var(--rush-text-2)' }}>
    Email
  </Label>
  <Input 
    id="email" 
    type="email"
    style={{
      background: 'var(--rush-bg3)',
      borderColor: 'var(--rush-border)',
      color: 'var(--rush-text-1)'
    }}
  />
</div>
```

## 🛠 Customization

### Change Brand Color

```css
/* In theme.css */
:root {
  --rush-teal-500: #your-color;
  --rush-teal: var(--rush-teal-500);
}
```

### Add Custom Shadow

```css
:root {
  --rush-shadow-custom: 0 20px 40px rgba(0, 180, 166, 0.3);
}
```

### Create Custom Combo

```css
:root {
  --combo-custom-primary: #color1;
  --combo-custom-secondary: #color2;
}
```

## 📚 File Locations

| What | Where |
|------|-------|
| Components | `/src/app/components/ui/` |
| Theme | `/src/styles/theme.css` |
| Examples | `/src/app/components/showcase/` |
| Docs | `/*.md` files |

## 🔗 Useful Links

- Full README: `/README.md`
- Setup Guide: `/SETUP_GUIDE.md`
- Git Guide: `/GIT_SETUP.md`
- Structure: `/PROJECT_STRUCTURE.md`

---

**Pro Tip**: Use `Ctrl+F` to search this page for what you need! 🔍
