import { Sparkles, Briefcase, Leaf, Zap, Sun, Droplet } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

export function ColorCombinations() {
  const combinations = [
    {
      id: 'tech',
      name: 'Tech & Sophisticated',
      primary: 'var(--combo-tech-primary)',
      secondary: 'var(--combo-tech-secondary)',
      gradient: 'var(--combo-tech-gradient)',
      primaryName: 'Teal',
      secondaryName: 'Purple',
      icon: Sparkles,
      description: 'Modern tech products, SaaS platforms',
      useCase: 'Primary actions + Premium features',
      examples: 'Stripe, Vercel, Linear'
    },
    {
      id: 'pro',
      name: 'Professional & Trustworthy',
      primary: 'var(--combo-pro-primary)',
      secondary: 'var(--combo-pro-secondary)',
      gradient: 'var(--combo-pro-gradient)',
      primaryName: 'Teal',
      secondaryName: 'Blue',
      icon: Briefcase,
      description: 'Corporate dashboards, finance apps',
      useCase: 'Primary data + Secondary metrics',
      examples: 'LinkedIn, PayPal, Salesforce'
    },
    {
      id: 'eco',
      name: 'Natural & Harmonious',
      primary: 'var(--combo-eco-primary)',
      secondary: 'var(--combo-eco-secondary)',
      gradient: 'var(--combo-eco-gradient)',
      primaryName: 'Teal',
      secondaryName: 'Emerald',
      icon: Leaf,
      description: 'Health, wellness, sustainability',
      useCase: 'Success states + Growth indicators',
      examples: 'Headspace, Calm, Notion'
    },
    {
      id: 'energy',
      name: 'Energetic & Modern',
      primary: 'var(--combo-energy-primary)',
      secondary: 'var(--combo-energy-secondary)',
      gradient: 'var(--combo-energy-gradient)',
      primaryName: 'Teal',
      secondaryName: 'Coral',
      icon: Zap,
      description: 'Creative tools, entertainment',
      useCase: 'Primary CTA + Highlights',
      examples: 'Figma, Dribbble, Behance'
    },
    {
      id: 'warm',
      name: 'Balanced & Warm',
      primary: 'var(--combo-warm-primary)',
      secondary: 'var(--combo-warm-secondary)',
      gradient: 'var(--combo-warm-gradient)',
      primaryName: 'Teal',
      secondaryName: 'Amber',
      icon: Sun,
      description: 'E-commerce, hospitality',
      useCase: 'Primary actions + Warnings/Alerts',
      examples: 'Shopify, Airbnb, Uber'
    },
    {
      id: 'mono',
      name: 'Clean & Minimal',
      primary: 'var(--combo-mono-primary)',
      secondary: 'var(--combo-mono-secondary)',
      gradient: 'var(--combo-mono-gradient)',
      primaryName: 'Teal Dark',
      secondaryName: 'Teal Light',
      icon: Droplet,
      description: 'Documentation, minimal interfaces',
      useCase: 'Monochromatic hierarchy',
      examples: 'Apple, Microsoft, Google'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div className="p-6 rounded-lg" style={{ 
        background: 'var(--rush-bg2)',
        border: '1px solid var(--rush-border)'
      }}>
        <h2 className="mb-2" style={{ color: 'var(--rush-text-1)' }}>
          2-Color Tone Combinations
        </h2>
        <p className="text-sm" style={{ color: 'var(--rush-text-3)' }}>
          Professionally curated color pairs that work beautifully in both dark and light themes. 
          Each combination is optimized for specific use cases and maintains perfect harmony across themes.
        </p>
      </div>

      {/* Combinations Grid */}
      {combinations.map((combo, index) => {
        const Icon = combo.icon;
        return (
          <div
            key={combo.id}
            className="p-6 rounded-lg space-y-6"
            style={{
              background: 'var(--rush-bg3)',
              border: '1px solid var(--rush-border)',
              boxShadow: 'var(--rush-shadow-md)'
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: combo.primary }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 style={{ color: 'var(--rush-text-1)' }}>{combo.name}</h3>
                  <p className="text-sm" style={{ color: 'var(--rush-text-3)' }}>
                    {combo.description}
                  </p>
                </div>
              </div>
              <Badge 
                variant="outline" 
                className="text-xs"
                style={{ 
                  borderColor: combo.primary,
                  color: combo.primary
                }}
              >
                #{index + 1}
              </Badge>
            </div>

            {/* Color Swatches */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div 
                  className="h-24 rounded-lg mb-2"
                  style={{ background: combo.primary }}
                />
                <p className="text-xs font-medium" style={{ color: 'var(--rush-text-2)' }}>
                  Primary
                </p>
                <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                  {combo.primaryName}
                </p>
              </div>

              <div>
                <div 
                  className="h-24 rounded-lg mb-2"
                  style={{ background: combo.secondary }}
                />
                <p className="text-xs font-medium" style={{ color: 'var(--rush-text-2)' }}>
                  Secondary
                </p>
                <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                  {combo.secondaryName}
                </p>
              </div>
            </div>

            {/* Usage Examples */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* Buttons Example */}
              <div className="p-4 rounded-lg" style={{ background: 'var(--rush-bg2)' }}>
                <p className="text-xs mb-3 uppercase tracking-wider" style={{ color: 'var(--rush-text-4)' }}>
                  Button Pair
                </p>
                <div className="flex gap-2">
                  <Button 
                    size="sm"
                    style={{ 
                      background: combo.primary,
                      color: 'white'
                    }}
                  >
                    Primary
                  </Button>
                  <Button 
                    size="sm"
                    variant="outline"
                    style={{ 
                      borderColor: combo.secondary,
                      color: combo.secondary
                    }}
                  >
                    Secondary
                  </Button>
                </div>
              </div>

              {/* Badge Pair */}
              <div className="p-4 rounded-lg" style={{ background: 'var(--rush-bg2)' }}>
                <p className="text-xs mb-3 uppercase tracking-wider" style={{ color: 'var(--rush-text-4)' }}>
                  Badge Pair
                </p>
                <div className="flex gap-2">
                  <Badge style={{ background: combo.primary, color: 'white' }}>
                    Active
                  </Badge>
                  <Badge style={{ background: combo.secondary, color: 'white' }}>
                    Featured
                  </Badge>
                </div>
              </div>
            </div>

            {/* Card with Gradient Header */}
            <div className="rounded-lg overflow-hidden" style={{ border: '1px solid var(--rush-border)' }}>
              <div 
                className="p-4"
                style={{ background: combo.primary }}
              >
                <h4 className="text-white mb-1">Card with Primary Color Header</h4>
                <p className="text-xs text-white/80">Clean solid color background</p>
              </div>
              <div className="p-4" style={{ background: 'var(--rush-bg2)' }}>
                <p className="text-sm" style={{ color: 'var(--rush-text-2)' }}>
                  This demonstrates how the color combination works in a practical card component.
                </p>
              </div>
            </div>

            {/* Use Case & Examples */}
            <div className="grid md:grid-cols-2 gap-4 pt-4 border-t" style={{ borderColor: 'var(--rush-border)' }}>
              <div>
                <p className="text-xs font-medium mb-2" style={{ color: 'var(--rush-text-3)' }}>
                  Best Used For
                </p>
                <p className="text-sm" style={{ color: 'var(--rush-text-2)' }}>
                  {combo.useCase}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium mb-2" style={{ color: 'var(--rush-text-3)' }}>
                  Inspired By
                </p>
                <p className="text-sm" style={{ color: 'var(--rush-text-2)' }}>
                  {combo.examples}
                </p>
              </div>
            </div>

            {/* CSS Variables */}
            <div className="p-4 rounded font-mono text-xs" style={{ background: 'var(--rush-bg-sunken)' }}>
              <div className="space-y-1">
                <div style={{ color: 'var(--rush-text-3)' }}>
                  <span style={{ color: 'var(--rush-text-4)' }}>--combo-{combo.id}-primary:</span>{' '}
                  <span style={{ color: combo.primary }}>{combo.primaryName}</span>
                </div>
                <div style={{ color: 'var(--rush-text-3)' }}>
                  <span style={{ color: 'var(--rush-text-4)' }}>--combo-{combo.id}-secondary:</span>{' '}
                  <span style={{ color: combo.secondary }}>{combo.secondaryName}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Usage Guide */}
      <div className="p-6 rounded-lg" style={{ 
        background: 'var(--rush-bg2)',
        border: '1px solid var(--rush-border)'
      }}>
        <h3 className="mb-4" style={{ color: 'var(--rush-text-1)' }}>
          How to Use These Combinations
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <h4 className="text-sm mb-1" style={{ color: 'var(--rush-text-2)' }}>
                1. Choose Based on Industry
              </h4>
              <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                Match the combination to your app's purpose and audience
              </p>
            </div>
            <div>
              <h4 className="text-sm mb-1" style={{ color: 'var(--rush-text-2)' }}>
                2. Apply Primary Consistently
              </h4>
              <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                Use primary color for main CTAs and brand elements
              </p>
            </div>
            <div>
              <h4 className="text-sm mb-1" style={{ color: 'var(--rush-text-2)' }}>
                3. Secondary for Accents
              </h4>
              <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                Use secondary for highlights, badges, and secondary actions
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <h4 className="text-sm mb-1" style={{ color: 'var(--rush-text-2)' }}>
                4. Pair Colors Strategically
              </h4>
              <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                Use both colors together to create visual hierarchy and balance
              </p>
            </div>
            <div>
              <h4 className="text-sm mb-1" style={{ color: 'var(--rush-text-2)' }}>
                5. Test in Both Themes
              </h4>
              <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                Always verify colors work well in dark and light modes
              </p>
            </div>
            <div>
              <h4 className="text-sm mb-1" style={{ color: 'var(--rush-text-2)' }}>
                6. Maintain Contrast
              </h4>
              <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                Ensure WCAG AA minimum (4.5:1) for text readability
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}