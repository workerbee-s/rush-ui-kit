# Rush UI Kit - Project Structure

Complete overview of the project organization for easy navigation and adaptation.

## 📂 Directory Structure

```
rush-ui-kit/
│
├── 📄 README.md                     # Main documentation
├── 📄 SETUP_GUIDE.md                # Integration guide for other projects
├── 📄 CHANGELOG.md                  # Version history and changes
├── 📄 GIT_SETUP.md                  # Git workflow and commands
├── 📄 PROJECT_STRUCTURE.md          # This file
├── 📄 LICENSE                       # MIT License
├── 📄 .gitignore                    # Git ignore rules
├── 📄 package.json                  # Project dependencies
│
├── 📁 src/
│   ├── 📁 app/
│   │   │
│   │   ├── 📄 App.tsx               # Main application component
│   │   │                            # - Theme switcher
│   │   │                            # - All showcases
│   │   │                            # - Layout structure
│   │   │
│   │   └── 📁 components/
│   │       │
│   │       ├── 📁 ui/               # ⭐ CORE UI COMPONENTS
│   │       │   │                    # Copy this folder to use in other projects
│   │       │   │
│   │       │   ├── 📄 index.ts      # Centralized exports
│   │       │   │
│   │       │   ├── 📄 button.tsx    # Button component
│   │       │   │                    # Variants: default, outline, ghost, secondary, destructive
│   │       │   │                    # Sizes: default, sm, lg, icon
│   │       │   │
│   │       │   ├── 📄 input.tsx     # Input component
│   │       │   │                    # Types: text, email, password, search, number
│   │       │   │
│   │       │   ├── 📄 checkbox.tsx  # Checkbox component
│   │       │   │                    # Accessible with Radix UI
│   │       │   │
│   │       │   ├── 📄 radio-group.tsx # Radio button group
│   │       │   │                    # Multiple selection component
│   │       │   │
│   │       │   ├── 📄 switch.tsx    # Toggle switch
│   │       │   │                    # On/off state component
│   │       │   │
│   │       │   ├── 📄 label.tsx     # Form label
│   │       │   │                    # Accessible labels for inputs
│   │       │   │
│   │       │   ├── 📄 select.tsx    # Dropdown select
│   │       │   │                    # Full-featured select menu
│   │       │   │
│   │       │   ├── 📄 card.tsx      # Card container
│   │       │   │                    # Parts: Card, CardHeader, CardTitle,
│   │       │   │                    #        CardDescription, CardContent, CardFooter
│   │       │   │
│   │       │   ├── 📄 badge.tsx     # Badge/Tag component
│   │       │   │                    # Variants: default, secondary, destructive, outline
│   │       │   │
│   │       │   ├── 📄 alert.tsx     # Alert/Notification
│   │       │   │                    # Parts: Alert, AlertTitle, AlertDescription
│   │       │   │
│   │       │   ├── 📄 table.tsx     # Table component
│   │       │   │                    # Parts: Table, TableHeader, TableBody, TableRow,
│   │       │   │                    #        TableHead, TableCell, TableCaption
│   │       │   │
│   │       │   ├── 📄 progress.tsx  # Progress bar
│   │       │   │                    # Animated progress indicator
│   │       │   │
│   │       │   ├── 📄 tabs.tsx      # Tabs navigation
│   │       │   │                    # Parts: Tabs, TabsList, TabsTrigger, TabsContent
│   │       │   │
│   │       │   └── 📄 tooltip.tsx   # Tooltip component
│   │       │                        # Parts: TooltipProvider, Tooltip,
│   │       │                        #        TooltipTrigger, TooltipContent
│   │       │
│   │       └── 📁 showcase/         # ⭐ EXAMPLE COMPONENTS
│   │           │                    # Reference these for usage patterns
│   │           │
│   │           ├── 📄 ButtonShowcase.tsx          # All button examples
│   │           ├── 📄 InputShowcase.tsx           # All input examples
│   │           ├── 📄 CheckboxRadioShowcase.tsx   # Selection controls
│   │           ├── 📄 SwitchShowcase.tsx          # Toggle examples
│   │           ├── 📄 SelectDropdownShowcase.tsx  # Dropdown examples
│   │           ├── 📄 NotificationShowcase.tsx    # Alert examples
│   │           ├── 📄 BadgeShowcase.tsx           # Badge examples
│   │           ├── 📄 CardShowcase.tsx            # Card layouts
│   │           ├── 📄 TableShowcase.tsx           # Table styles
│   │           ├── 📄 ProgressShowcase.tsx        # Progress indicators
│   │           ├── 📄 TabsShowcase.tsx            # Tab navigation
│   │           ├── 📄 TooltipShowcase.tsx         # Tooltip examples
│   │           ├── 📄 ColorPalette.tsx            # Complete color reference
│   │           ├── 📄 ColorCombinations.tsx       # 2-color pairings
│   │           ├── 📄 EnhancedFeaturesShowcase.tsx # Advanced patterns
│   │           └── 📄 ThemeDocumentation.tsx      # Theme usage guide
│   │
│   └── 📁 styles/                   # ⭐ THEME SYSTEM
│       │                            # Copy these for theme support
│       │
│       ├── 📄 theme.css             # Complete theme system
│       │                            # - Color variables (dark & light)
│       │                            # - Background hierarchy
│       │                            # - Text hierarchy
│       │                            # - Shadows & elevation
│       │                            # - 2-color combinations
│       │
│       ├── 📄 fonts.css             # Font imports
│       │                            # Add custom fonts here
│       │
│       └── 📄 globals.css           # Global styles
│                                    # Tailwind CSS base imports
│
└── 📁 node_modules/                 # Dependencies (not in git)
```

## 🎯 Key Files for Adaptation

When integrating Rush UI Kit into your project, these are the essential files:

### Must Copy

1. **`/src/styles/theme.css`** - The entire theme system
2. **`/src/app/components/ui/*`** - All UI components
3. **`/src/styles/globals.css`** - Global styles and Tailwind imports

### Optional but Recommended

4. **`/src/app/components/showcase/*`** - Usage examples (for reference)
5. **`/README.md`** - Documentation
6. **`/SETUP_GUIDE.md`** - Integration instructions

## 📦 Component Categories

### Form Components (7)
```
✓ Button       - Primary interaction element
✓ Input        - Text input fields
✓ Checkbox     - Boolean selection
✓ Radio        - Single choice from options
✓ Switch       - Toggle on/off
✓ Label        - Accessible form labels
✓ Select       - Dropdown selection
```

### Display Components (3)
```
✓ Card         - Content container
✓ Badge        - Status indicators
✓ Alert        - Notifications and messages
```

### Data Components (1)
```
✓ Table        - Data tables with headers and rows
```

### Feedback Components (2)
```
✓ Progress     - Loading/progress indication
✓ Tooltip      - Contextual help
```

### Navigation Components (1)
```
✓ Tabs         - Content organization
```

**Total: 14 Core Components**

## 🎨 Theme System Architecture

### Color Variables Structure

```css
:root {
  /* Backgrounds - 4 levels */
  --rush-bg           /* Base layer */
  --rush-bg2          /* Elevated layer */
  --rush-bg3          /* Top layer */
  --rush-bg-sunken    /* Inset/recessed */
  
  /* Text - 4 levels */
  --rush-text-1       /* Highest contrast (headings) */
  --rush-text-2       /* Body text */
  --rush-text-3       /* Secondary text */
  --rush-text-4       /* Muted text */
  
  /* Interactions */
  --rush-border       /* Border color */
  --rush-hover-bg     /* Hover states */
  
  /* Brand Colors */
  --rush-teal         /* Primary brand */
  --rush-red          /* Emergency/critical */
  --rush-amber        /* Warning/important */
  
  /* Shadows - 5 levels */
  --rush-shadow-sm    /* Subtle */
  --rush-shadow-md    /* Standard */
  --rush-shadow-lg    /* Prominent */
  --rush-shadow-xl    /* Strong */
  --rush-shadow-2xl   /* Dramatic */
}
```

### Color Scales (Complete Palettes)

Each color has a full scale (50-950):
- Teal (50-950)
- Red (50-950)
- Amber (50-950)
- Purple (50-950)
- Blue (50-950)
- Emerald (50-950)
- Coral (50-950)

### 2-Color Combinations

6 curated pairs with primary and secondary:
```css
--combo-tech-primary        /* Teal */
--combo-tech-secondary      /* Purple */

--combo-pro-primary         /* Teal */
--combo-pro-secondary       /* Blue */

--combo-eco-primary         /* Teal */
--combo-eco-secondary       /* Emerald */

--combo-energy-primary      /* Teal */
--combo-energy-secondary    /* Coral */

--combo-warm-primary        /* Teal */
--combo-warm-secondary      /* Amber */

--combo-mono-primary        /* Teal Dark */
--combo-mono-secondary      /* Teal Light */
```

## 🔄 Import Paths

### If Using Default Structure

```tsx
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
```

### If Using Centralized Exports

```tsx
import { Button, Input, Card, Table } from '@/components/ui';
```

### Showcase Components

```tsx
import { ButtonShowcase } from '@/components/showcase/ButtonShowcase';
import { ColorPalette } from '@/components/showcase/ColorPalette';
```

## 🎯 Usage Patterns

### Pattern 1: Themed Button

```tsx
<Button style={{ 
  background: 'var(--rush-teal)', 
  color: 'white' 
}}>
  Primary Action
</Button>
```

### Pattern 2: Themed Card

```tsx
<Card style={{ 
  background: 'var(--rush-bg3)',
  borderColor: 'var(--rush-border)',
  boxShadow: 'var(--rush-shadow-md)'
}}>
  <CardHeader>
    <CardTitle style={{ color: 'var(--rush-text-1)' }}>
      Title
    </CardTitle>
  </CardHeader>
  <CardContent>
    Content
  </CardContent>
</Card>
```

### Pattern 3: Themed Table

```tsx
<Table>
  <TableHeader>
    <TableRow style={{ background: 'var(--rush-bg2)' }}>
      <TableHead style={{ color: 'var(--rush-text-1)' }}>
        Name
      </TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow style={{ background: 'var(--rush-bg3)' }}>
      <TableCell style={{ color: 'var(--rush-text-2)' }}>
        John Doe
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## 📝 File Size Reference

### Component Files
- Small: ~50-100 lines (Label, Badge)
- Medium: ~100-200 lines (Button, Input, Checkbox)
- Large: ~200-500 lines (Select, Table, Tabs)

### Showcase Files
- Small: ~100-200 lines (Simple showcases)
- Medium: ~200-400 lines (Standard showcases)
- Large: ~400+ lines (ColorCombinations, TableShowcase)

### Style Files
- `theme.css`: ~500 lines (complete color system)
- `globals.css`: ~50 lines (Tailwind imports)
- `fonts.css`: ~20 lines (font imports)

## 🚀 Quick Copy Commands

### Copy UI Components to Your Project

```bash
# Copy all UI components
cp -r rush-ui-kit/src/app/components/ui your-project/src/components/

# Copy theme system
cp rush-ui-kit/src/styles/theme.css your-project/src/styles/

# Copy showcase components (for reference)
cp -r rush-ui-kit/src/app/components/showcase your-project/src/components/
```

### Selective Copy

```bash
# Copy only specific components
cp rush-ui-kit/src/app/components/ui/button.tsx your-project/src/components/ui/
cp rush-ui-kit/src/app/components/ui/input.tsx your-project/src/components/ui/
cp rush-ui-kit/src/app/components/ui/card.tsx your-project/src/components/ui/
```

## 🧩 Dependencies

### Required Packages

```json
{
  "dependencies": {
    "react": "^18.x",
    "lucide-react": "latest",
    "class-variance-authority": "latest",
    "clsx": "latest",
    "tailwind-merge": "latest"
  }
}
```

### Radix UI Packages

```json
{
  "dependencies": {
    "@radix-ui/react-checkbox": "latest",
    "@radix-ui/react-select": "latest",
    "@radix-ui/react-switch": "latest",
    "@radix-ui/react-tabs": "latest",
    "@radix-ui/react-tooltip": "latest",
    "@radix-ui/react-progress": "latest"
  }
}
```

## 📊 Component Dependency Map

```
Button         → (none - standalone)
Input          → (none - standalone)
Label          → (none - standalone)
Checkbox       → @radix-ui/react-checkbox
Radio          → @radix-ui/react-radio-group
Switch         → @radix-ui/react-switch
Select         → @radix-ui/react-select
Card           → (none - standalone)
Badge          → class-variance-authority
Alert          → class-variance-authority
Table          → (none - standalone)
Progress       → @radix-ui/react-progress
Tabs           → @radix-ui/react-tabs
Tooltip        → @radix-ui/react-tooltip
```

## 🎓 Learning Path

### For Beginners

1. Start with **Button** and **Input** components
2. Understand the theme system in `theme.css`
3. Study **ButtonShowcase** and **InputShowcase** for patterns
4. Practice with **Card** and **Badge** components

### For Intermediate

1. Explore **Select** and **Checkbox** components
2. Study the color combination system
3. Build custom themed components
4. Experiment with **Table** layouts

### For Advanced

1. Customize the entire theme system
2. Create new color combinations
3. Build complex layouts with multiple components
4. Extend components with new variants

---

**Navigate with confidence! Every file has a purpose.** 🎯
