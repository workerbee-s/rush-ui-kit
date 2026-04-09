import { CheckCircle2, Lightbulb } from 'lucide-react';

export function ThemeDocumentation() {
  const improvements = [
    {
      title: 'Softer Dark Mode',
      description: 'Reduced eye strain with softer backgrounds (#0a1419 instead of pure black)',
      benefit: 'Comfortable for extended use, inspired by Discord and VS Code'
    },
    {
      title: 'Warmer Light Mode',
      description: 'Subtle teal tint in backgrounds for brand consistency',
      benefit: 'More inviting than stark white, following Notion and Linear patterns'
    },
    {
      title: 'Color Scales (50-950)',
      description: 'Complete color palettes for teal, red, and amber',
      benefit: 'Flexible for any use case, similar to Tailwind and Material Design'
    },
    {
      title: 'Elevation System',
      description: 'Standardized shadows (sm, md, lg, xl, 2xl) with colored variants',
      benefit: 'Creates clear visual hierarchy and depth'
    },
    {
      title: 'Glassmorphism',
      description: 'Backdrop blur and transparency effects',
      benefit: 'Modern, premium aesthetic seen in macOS and Vercel'
    },
    {
      title: 'Interaction States',
      description: 'Dedicated tokens for hover, active, and selected states',
      benefit: 'Consistent feedback across all interactive elements'
    },
    {
      title: 'Enhanced Accessibility',
      description: 'WCAG AAA contrast ratios and focus ring indicators',
      benefit: 'Inclusive design for all users'
    },
    {
      title: 'Auto Theme Detection',
      description: 'Respects system dark/light mode preference',
      benefit: 'Seamless user experience like Twitter and YouTube'
    },
    {
      title: 'Smooth Transitions',
      description: 'Theme switching with motion (respects prefers-reduced-motion)',
      benefit: 'Polished, professional feel without sacrificing accessibility'
    },
    {
      title: 'Performance Optimized',
      description: 'GPU-accelerated transforms with will-change hints',
      benefit: 'Smooth animations without performance degradation'
    }
  ];

  const designSystems = [
    { name: 'Linear', inspiration: 'Dark mode with subtle grays' },
    { name: 'Stripe', inspiration: 'Professional light mode contrast' },
    { name: 'Vercel', inspiration: 'Glass effects and blur' },
    { name: 'GitHub', inspiration: 'Color scales and semantic tokens' },
    { name: 'Notion', inspiration: 'Warm light theme' },
    { name: 'Discord', inspiration: 'Comfortable dark mode' },
    { name: 'Raycast', inspiration: 'Elevation and depth' }
  ];

  return (
    <div className="mb-12 p-6 rounded-lg space-y-8" style={{ 
      background: 'var(--rush-bg2)',
      border: '1px solid var(--rush-border)',
      boxShadow: 'var(--rush-shadow-md)'
    }}>
      {/* Header */}
      <div>
        <h2 className="flex items-center gap-2 mb-2" style={{ color: 'var(--rush-text-1)' }}>
          <Lightbulb className="w-5 h-5" style={{ color: 'var(--rush-teal)' }} />
          Real-World Design Improvements
        </h2>
        <p className="text-sm" style={{ color: 'var(--rush-text-3)' }}>
          Enhanced with best practices from modern design systems and enterprise applications
        </p>
      </div>

      {/* Improvements Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {improvements.map((item) => (
          <div
            key={item.title}
            className="p-4 rounded-lg"
            style={{
              background: 'var(--rush-bg3)',
              border: '1px solid var(--rush-border)'
            }}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--rush-teal)' }} />
              <div>
                <h3 className="text-sm font-medium mb-1" style={{ color: 'var(--rush-text-1)' }}>
                  {item.title}
                </h3>
                <p className="text-xs mb-2" style={{ color: 'var(--rush-text-3)' }}>
                  {item.description}
                </p>
                <p className="text-xs italic" style={{ color: 'var(--rush-text-4)' }}>
                  ✨ {item.benefit}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Inspiration Section */}
      <div className="pt-6 border-t" style={{ borderColor: 'var(--rush-border)' }}>
        <h3 className="text-sm mb-4" style={{ color: 'var(--rush-text-2)' }}>
          Inspired By Industry Leaders
        </h3>
        <div className="flex flex-wrap gap-3">
          {designSystems.map((system) => (
            <div
              key={system.name}
              className="px-4 py-2 rounded-lg"
              style={{
                background: 'var(--rush-bg3)',
                border: '1px solid var(--rush-border)'
              }}
            >
              <div className="text-sm font-medium mb-0.5" style={{ color: 'var(--rush-text-1)' }}>
                {system.name}
              </div>
              <div className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                {system.inspiration}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Features */}
      <div className="pt-6 border-t" style={{ borderColor: 'var(--rush-border)' }}>
        <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-2)' }}>
          What Makes This Special
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg text-center" style={{ background: 'var(--rush-teal-900)' }}>
            <div className="text-2xl font-bold mb-1" style={{ color: 'var(--rush-teal-300)' }}>11</div>
            <div className="text-xs" style={{ color: 'var(--rush-teal-100)' }}>Color Scales</div>
            <div className="text-xs mt-1" style={{ color: 'var(--rush-teal-400)' }}>Per brand color</div>
          </div>
          <div className="p-4 rounded-lg text-center" style={{ background: 'var(--rush-red-900)' }}>
            <div className="text-2xl font-bold mb-1" style={{ color: 'var(--rush-red-300)' }}>60+</div>
            <div className="text-xs" style={{ color: 'var(--rush-red-100)' }}>CSS Variables</div>
            <div className="text-xs mt-1" style={{ color: 'var(--rush-red-400)' }}>Design tokens</div>
          </div>
          <div className="p-4 rounded-lg text-center" style={{ background: 'var(--rush-amber-900)' }}>
            <div className="text-2xl font-bold mb-1" style={{ color: 'var(--rush-amber-300)' }}>AAA</div>
            <div className="text-xs" style={{ color: 'var(--rush-amber-100)' }}>WCAG Rating</div>
            <div className="text-xs mt-1" style={{ color: 'var(--rush-amber-400)' }}>Accessible</div>
          </div>
        </div>
      </div>
    </div>
  );
}
