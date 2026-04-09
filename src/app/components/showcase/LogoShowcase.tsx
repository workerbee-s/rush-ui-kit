import { Logo } from '../ui/logo';

export function LogoShowcase() {
  return (
    <div className="space-y-8">
      {/* Icon Variants */}
      <div>
        <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--rush-text-1)' }}>
          Icon Variants
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-lg text-center" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <Logo variant="icon" size="sm" className="mx-auto mb-2" />
            <p className="text-sm" style={{ color: 'var(--rush-text-3)' }}>Small</p>
          </div>
          
          <div className="p-6 rounded-lg text-center" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <Logo variant="icon" size="md" className="mx-auto mb-2" />
            <p className="text-sm" style={{ color: 'var(--rush-text-3)' }}>Medium</p>
          </div>
          
          <div className="p-6 rounded-lg text-center" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <Logo variant="icon" size="lg" className="mx-auto mb-2" />
            <p className="text-sm" style={{ color: 'var(--rush-text-3)' }}>Large</p>
          </div>
          
          <div className="p-6 rounded-lg text-center" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <Logo variant="icon" size="xl" className="mx-auto mb-2" />
            <p className="text-sm" style={{ color: 'var(--rush-text-3)' }}>Extra Large</p>
          </div>
        </div>
      </div>

      {/* Full Logo Variants */}
      <div>
        <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--rush-text-1)' }}>
          Full Logo with Text
        </h3>
        <div className="space-y-6">
          <div className="p-6 rounded-lg" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <div className="flex items-center justify-center">
              <Logo variant="full" size="sm" />
            </div>
            <p className="text-sm text-center mt-4" style={{ color: 'var(--rush-text-3)' }}>
              Small - Ideal for headers and navigation
            </p>
          </div>
          
          <div className="p-6 rounded-lg" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <div className="flex items-center justify-center">
              <Logo variant="full" size="md" />
            </div>
            <p className="text-sm text-center mt-4" style={{ color: 'var(--rush-text-3)' }}>
              Medium - Default size for most uses
            </p>
          </div>
          
          <div className="p-6 rounded-lg" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <div className="flex items-center justify-center">
              <Logo variant="full" size="lg" />
            </div>
            <p className="text-sm text-center mt-4" style={{ color: 'var(--rush-text-3)' }}>
              Large - Perfect for landing pages
            </p>
          </div>
          
          <div className="p-8 rounded-lg" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <div className="flex items-center justify-center">
              <Logo variant="full" size="xl" />
            </div>
            <p className="text-sm text-center mt-4" style={{ color: 'var(--rush-text-3)' }}>
              Extra Large - Hero sections and splash screens
            </p>
          </div>
        </div>
      </div>

      {/* Theme Awareness */}
      <div>
        <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--rush-text-1)' }}>
          Theme Awareness
        </h3>
        <div className="p-6 rounded-lg" style={{ 
          background: 'var(--rush-bg3)', 
          border: '1px solid var(--rush-border)' 
        }}>
          <div className="flex items-center justify-center mb-6">
            <Logo variant="full" size="lg" />
          </div>
          <div className="space-y-2">
            <p className="text-sm" style={{ color: 'var(--rush-text-2)' }}>
              ✨ <strong>Automatic Theme Detection:</strong> The logo automatically switches between light and dark variants based on the current theme.
            </p>
            <p className="text-sm" style={{ color: 'var(--rush-text-2)' }}>
              🌙 <strong>Dark Mode:</strong> Shows the light-colored logo (light text on dark background)
            </p>
            <p className="text-sm" style={{ color: 'var(--rush-text-2)' }}>
              ☀️ <strong>Light Mode:</strong> Shows the dark-colored logo (dark text on light background)
            </p>
            <p className="text-sm mt-4" style={{ color: 'var(--rush-text-3)' }}>
              Try toggling the theme to see the logo change automatically!
            </p>
          </div>
        </div>
      </div>

      {/* Usage Examples */}
      <div>
        <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--rush-text-1)' }}>
          Usage Examples
        </h3>
        <div className="space-y-4">
          <div className="p-4 rounded-lg font-mono text-sm" style={{ 
            background: 'var(--rush-bg-sunken)', 
            border: '1px solid var(--rush-border)',
            color: 'var(--rush-text-2)'
          }}>
            <div style={{ color: 'var(--rush-text-3)' }}>{'// Icon only'}</div>
            <div>&lt;Logo variant=&quot;icon&quot; size=&quot;md&quot; /&gt;</div>
          </div>
          
          <div className="p-4 rounded-lg font-mono text-sm" style={{ 
            background: 'var(--rush-bg-sunken)', 
            border: '1px solid var(--rush-border)',
            color: 'var(--rush-text-2)'
          }}>
            <div style={{ color: 'var(--rush-text-3)' }}>{'// Full logo with text'}</div>
            <div>&lt;Logo variant=&quot;full&quot; size=&quot;lg&quot; /&gt;</div>
          </div>
          
          <div className="p-4 rounded-lg font-mono text-sm" style={{ 
            background: 'var(--rush-bg-sunken)', 
            border: '1px solid var(--rush-border)',
            color: 'var(--rush-text-2)'
          }}>
            <div style={{ color: 'var(--rush-text-3)' }}>{'// With custom className'}</div>
            <div>&lt;Logo variant=&quot;icon&quot; size=&quot;md&quot; className=&quot;mx-auto&quot; /&gt;</div>
          </div>
        </div>
      </div>

      {/* Brand Identity */}
      <div>
        <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--rush-text-1)' }}>
          Brand Identity
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <h4 className="font-semibold mb-3" style={{ color: 'var(--rush-text-1)' }}>
              🚑 Rush
            </h4>
            <p className="text-sm mb-3" style={{ color: 'var(--rush-text-2)' }}>
              Emergency navigation and paramedic support system
            </p>
            <div className="space-y-1 text-sm" style={{ color: 'var(--rush-text-3)' }}>
              <p>• Teal (#00b4a6) - Primary brand color</p>
              <p>• Red (#e63946) - Emergency alerts</p>
              <p>• Ambulance icon - Core visual element</p>
            </div>
          </div>
          
          <div className="p-6 rounded-lg" style={{ 
            background: 'var(--rush-bg3)', 
            border: '1px solid var(--rush-border)' 
          }}>
            <h4 className="font-semibold mb-3" style={{ color: 'var(--rush-text-1)' }}>
              🎨 Design System
            </h4>
            <p className="text-sm mb-3" style={{ color: 'var(--rush-text-2)' }}>
              Complete UI component library built on Rush branding
            </p>
            <div className="space-y-1 text-sm" style={{ color: 'var(--rush-text-3)' }}>
              <p>• Dark/Light theme support</p>
              <p>• Accessible contrast ratios</p>
              <p>• Professional color combinations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
