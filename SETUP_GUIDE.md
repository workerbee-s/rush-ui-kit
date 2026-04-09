# Rush UI Kit - Setup Guide

This guide will help you integrate the Rush UI Kit into your existing project or start a new one.

## 📋 Table of Contents

1. [New Project Setup](#new-project-setup)
2. [Existing Project Integration](#existing-project-integration)
3. [Component Usage Patterns](#component-usage-patterns)
4. [Theme Customization](#theme-customization)
5. [Best Practices](#best-practices)

---

## 🆕 New Project Setup

### Option 1: Clone and Modify

```bash
# Clone the repository
git clone <your-repo-url> my-project
cd my-project

# Install dependencies
npm install

# Start development
npm run dev
```

### Option 2: Create New Project with Rush UI Kit

```bash
# Create a new React + TypeScript project
npm create vite@latest my-project -- --template react-ts
cd my-project

# Install required dependencies
npm install lucide-react class-variance-authority clsx tailwind-merge

# Install Radix UI components
npm install @radix-ui/react-checkbox @radix-ui/react-select @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-tooltip @radix-ui/react-progress

# Copy Rush UI Kit files (see next section)
```

---

## 🔄 Existing Project Integration

### Step 1: Copy Core Files

Copy these essential files to your project:

```bash
# Create directories
mkdir -p src/components/ui
mkdir -p src/styles

# Copy theme system
cp rush-ui-kit/src/styles/theme.css your-project/src/styles/
cp rush-ui-kit/src/styles/globals.css your-project/src/styles/

# Copy UI components
cp -r rush-ui-kit/src/app/components/ui/* your-project/src/components/ui/
```

### Step 2: Install Dependencies

```bash
npm install lucide-react class-variance-authority clsx tailwind-merge
npm install @radix-ui/react-checkbox @radix-ui/react-select @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-tooltip @radix-ui/react-progress
```

### Step 3: Import Theme in Your App

```tsx
// In your main.tsx or App.tsx
import './styles/theme.css';
import './styles/globals.css';
```

### Step 4: Update Import Paths (if needed)

If your project structure differs, update the import paths in the UI components:

```tsx
// Change from:
import { cn } from '@/lib/utils';

// To (if needed):
import { cn } from '../../lib/utils';
```

---

## 🎯 Component Usage Patterns

### Basic Button Usage

```tsx
import { Button } from '@/components/ui/button';

function MyComponent() {
  return (
    <div>
      {/* Primary button with teal background */}
      <Button style={{ background: 'var(--rush-teal)', color: 'white' }}>
        Primary Action
      </Button>

      {/* Outline button */}
      <Button 
        variant="outline" 
        style={{ borderColor: 'var(--rush-teal)', color: 'var(--rush-teal)' }}
      >
        Secondary
      </Button>

      {/* Destructive button */}
      <Button style={{ background: 'var(--rush-red)', color: 'white' }}>
        Delete
      </Button>
    </div>
  );
}
```

### Form Inputs

```tsx
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function LoginForm() {
  return (
    <div className="space-y-4">
      <div>
        <Label style={{ color: 'var(--rush-text-2)' }}>Email</Label>
        <Input 
          type="email" 
          placeholder="you@example.com"
          style={{
            background: 'var(--rush-bg3)',
            borderColor: 'var(--rush-border)',
            color: 'var(--rush-text-1)'
          }}
        />
      </div>
    </div>
  );
}
```

### Data Tables

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

function UserTable() {
  return (
    <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--rush-border)' }}>
      <Table>
        <TableHeader>
          <TableRow style={{ background: 'var(--rush-bg2)' }}>
            <TableHead style={{ color: 'var(--rush-text-1)' }}>Name</TableHead>
            <TableHead style={{ color: 'var(--rush-text-1)' }}>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow style={{ background: 'var(--rush-bg3)' }}>
            <TableCell style={{ color: 'var(--rush-text-1)' }}>John Doe</TableCell>
            <TableCell>
              <Badge style={{ background: 'var(--rush-teal)', color: 'white' }}>
                Active
              </Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
```

### Cards with Theme Colors

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

function StatsCard() {
  return (
    <Card style={{ 
      background: 'var(--rush-bg3)', 
      borderColor: 'var(--rush-border)',
      boxShadow: 'var(--rush-shadow-md)'
    }}>
      <CardHeader>
        <CardTitle style={{ color: 'var(--rush-text-1)' }}>
          Total Users
        </CardTitle>
        <CardDescription style={{ color: 'var(--rush-text-3)' }}>
          Active users this month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold" style={{ color: 'var(--rush-teal)' }}>
          1,234
        </p>
      </CardContent>
    </Card>
  );
}
```

---

## 🎨 Theme Customization

### Implementing Theme Switcher

```tsx
import { useState, useEffect } from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'auto'>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = localStorage.getItem('app-theme');
      return (saved as 'dark' | 'light' | 'auto') || 'auto';
    }
    return 'auto';
  });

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

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = () => {
      if (theme === 'auto') {
        applyTheme('auto');
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
  }, [theme]);

  const toggleTheme = () => {
    const themes: Array<'dark' | 'light' | 'auto'> = ['dark', 'light', 'auto'];
    const currentIndex = themes.indexOf(theme);
    const newTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(newTheme);
    localStorage.setItem('app-theme', newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg"
      style={{
        background: 'var(--rush-bg3)',
        color: 'var(--rush-text-2)',
        border: '1px solid var(--rush-border)'
      }}
    >
      {theme === 'dark' && <Moon className="w-4 h-4" />}
      {theme === 'light' && <Sun className="w-4 h-4" />}
      {theme === 'auto' && <Monitor className="w-4 h-4" />}
    </button>
  );
}
```

### Customizing Brand Colors

Edit `src/styles/theme.css`:

```css
:root {
  /* Change primary brand color */
  --rush-teal-500: #0066ff;  /* Your brand color */
  --rush-teal: var(--rush-teal-500);
  
  /* Adjust other teal shades if needed */
  --rush-teal-400: #3385ff;
  --rush-teal-600: #0052cc;
}
```

### Creating Custom Color Combinations

```css
:root {
  /* Your custom color combination */
  --combo-brand-primary: var(--rush-teal-500);
  --combo-brand-secondary: #ff6b6b;  /* Your accent color */
}
```

Then use in components:

```tsx
<Button style={{ background: 'var(--combo-brand-primary)', color: 'white' }}>
  Primary
</Button>
<Button style={{ background: 'var(--combo-brand-secondary)', color: 'white' }}>
  Accent
</Button>
```

---

## ✅ Best Practices

### 1. Always Use Theme Variables

❌ **Don't:**
```tsx
<div style={{ background: '#1a1a1a', color: '#ffffff' }}>
  Content
</div>
```

✅ **Do:**
```tsx
<div style={{ background: 'var(--rush-bg2)', color: 'var(--rush-text-1)' }}>
  Content
</div>
```

### 2. Text Hierarchy

Use the text color hierarchy for proper visual structure:

```tsx
<div>
  <h1 style={{ color: 'var(--rush-text-1)' }}>Main Heading</h1>
  <p style={{ color: 'var(--rush-text-2)' }}>Important description</p>
  <p style={{ color: 'var(--rush-text-3)' }}>Secondary info</p>
  <p style={{ color: 'var(--rush-text-4)' }}>Muted text</p>
</div>
```

### 3. Background Layers

Use background variables for proper depth:

```tsx
<div style={{ background: 'var(--rush-bg)' }}>         {/* Base layer */}
  <div style={{ background: 'var(--rush-bg2)' }}>      {/* Raised layer */}
    <div style={{ background: 'var(--rush-bg3)' }}>    {/* Top layer */}
      Content
    </div>
  </div>
</div>
```

### 4. Consistent Color Usage

- **Teal**: Primary actions, links, active states
- **Red**: Errors, destructive actions, urgent items
- **Amber**: Warnings, important notifications
- **Borders**: Always use `var(--rush-border)`

### 5. Shadows for Depth

```tsx
<div style={{ 
  background: 'var(--rush-bg3)',
  boxShadow: 'var(--rush-shadow-md)',
  border: '1px solid var(--rush-border)'
}}>
  Card with elevation
</div>
```

### 6. Interactive States

```tsx
<button
  className="transition-colors"
  style={{
    background: 'var(--rush-bg3)',
    color: 'var(--rush-text-1)'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = 'var(--rush-hover-bg)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = 'var(--rush-bg3)';
  }}
>
  Hover me
</button>
```

Or use Tailwind classes:
```tsx
<button className="hover:bg-[var(--rush-hover-bg)] transition-colors">
  Hover me
</button>
```

---

## 🚀 Quick Integration Checklist

- [ ] Install required npm packages
- [ ] Copy `theme.css` to your project
- [ ] Copy UI components to your project
- [ ] Import theme CSS in main file
- [ ] Update import paths if needed
- [ ] Implement theme switcher (optional)
- [ ] Test components in both dark and light themes
- [ ] Customize brand colors if needed

---

## 📚 Additional Resources

- **Component Examples**: Check `/src/app/components/showcase/` for full examples
- **Color Palette**: See `ColorPalette.tsx` for all available colors
- **2-Color Combinations**: See `ColorCombinations.tsx` for pairing strategies
- **Enhanced Features**: Check `EnhancedFeaturesShowcase.tsx` for advanced patterns

---

## 🆘 Troubleshooting

### Theme not switching?

Make sure you're applying the `data-theme="light"` attribute to `document.documentElement`:

```tsx
document.documentElement.setAttribute('data-theme', 'light');
```

### Colors not showing?

Verify that `theme.css` is imported before any component files.

### Components not rendering?

Check that all Radix UI peer dependencies are installed.

---

**Need Help?** Open an issue on GitHub or refer to the showcase components for working examples.
