import { Sparkles, Layers, Palette, Focus, Zap } from 'lucide-react';

export function EnhancedFeaturesShowcase() {
  return (
    <div className="p-6 rounded-lg space-y-8" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      {/* Glass Effect Demo */}
      <div>
        <h3 className="text-sm mb-4 flex items-center gap-2" style={{ color: 'var(--rush-text-3)' }}>
          <Sparkles className="w-4 h-4" />
          Glassmorphism
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass p-6 rounded-lg">
            <h4 className="mb-2" style={{ color: 'var(--rush-text-1)' }}>Glass Card</h4>
            <p className="text-sm" style={{ color: 'var(--rush-text-3)' }}>
              Uses backdrop blur and transparency for a modern, elevated aesthetic.
            </p>
          </div>
          <div 
            className="p-6 rounded-lg relative overflow-hidden"
            style={{ 
              background: 'linear-gradient(135deg, var(--rush-teal-700) 0%, var(--rush-teal-900) 100%)'
            }}
          >
            <div className="glass p-4 rounded">
              <p className="text-sm" style={{ color: 'var(--rush-text-1)' }}>
                Glass effect on gradient background
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Elevation System */}
      <div>
        <h3 className="text-sm mb-4 flex items-center gap-2" style={{ color: 'var(--rush-text-3)' }}>
          <Layers className="w-4 h-4" />
          Elevation & Shadows
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div 
            className="p-4 rounded-lg text-center"
            style={{ 
              background: 'var(--rush-bg-elevated)',
              boxShadow: 'var(--rush-shadow-sm)'
            }}
          >
            <p className="text-xs mb-1" style={{ color: 'var(--rush-text-3)' }}>Small</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>shadow-sm</p>
          </div>
          <div 
            className="p-4 rounded-lg text-center"
            style={{ 
              background: 'var(--rush-bg-elevated)',
              boxShadow: 'var(--rush-shadow-md)'
            }}
          >
            <p className="text-xs mb-1" style={{ color: 'var(--rush-text-3)' }}>Medium</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>shadow-md</p>
          </div>
          <div 
            className="p-4 rounded-lg text-center"
            style={{ 
              background: 'var(--rush-bg-elevated)',
              boxShadow: 'var(--rush-shadow-lg)'
            }}
          >
            <p className="text-xs mb-1" style={{ color: 'var(--rush-text-3)' }}>Large</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>shadow-lg</p>
          </div>
          <div 
            className="p-4 rounded-lg text-center"
            style={{ 
              background: 'var(--rush-bg-elevated)',
              boxShadow: 'var(--rush-shadow-xl)'
            }}
          >
            <p className="text-xs mb-1" style={{ color: 'var(--rush-text-3)' }}>XLarge</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>shadow-xl</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div 
            className="p-4 rounded-lg text-center shadow-teal"
            style={{ background: 'var(--rush-bg-elevated)' }}
          >
            <p className="text-xs mb-1" style={{ color: 'var(--rush-teal)' }}>Teal Shadow</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>Colored shadow</p>
          </div>
          <div 
            className="p-4 rounded-lg text-center shadow-red"
            style={{ background: 'var(--rush-bg-elevated)' }}
          >
            <p className="text-xs mb-1" style={{ color: 'var(--rush-red)' }}>Red Shadow</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>Colored shadow</p>
          </div>
          <div 
            className="p-4 rounded-lg text-center shadow-amber"
            style={{ background: 'var(--rush-bg-elevated)' }}
          >
            <p className="text-xs mb-1" style={{ color: 'var(--rush-amber)' }}>Amber Shadow</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>Colored shadow</p>
          </div>
        </div>
      </div>

      {/* Color Scales */}
      <div>
        <h3 className="text-sm mb-4 flex items-center gap-2" style={{ color: 'var(--rush-text-3)' }}>
          <Palette className="w-4 h-4" />
          Color Scales (50-950)
        </h3>
        <div className="space-y-3">
          {/* Teal Scale */}
          <div>
            <p className="text-xs mb-2" style={{ color: 'var(--rush-text-4)' }}>Teal Scale</p>
            <div className="flex rounded-lg overflow-hidden" style={{ boxShadow: 'var(--rush-shadow-md)' }}>
              {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((shade) => (
                <div
                  key={shade}
                  className="flex-1 h-12"
                  style={{ background: `var(--rush-teal-${shade})` }}
                  title={`teal-${shade}`}
                />
              ))}
            </div>
          </div>

          {/* Red Scale */}
          <div>
            <p className="text-xs mb-2" style={{ color: 'var(--rush-text-4)' }}>Red Scale</p>
            <div className="flex rounded-lg overflow-hidden" style={{ boxShadow: 'var(--rush-shadow-md)' }}>
              {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                <div
                  key={shade}
                  className="flex-1 h-12"
                  style={{ background: `var(--rush-red-${shade})` }}
                  title={`red-${shade}`}
                />
              ))}
            </div>
          </div>

          {/* Amber Scale */}
          <div>
            <p className="text-xs mb-2" style={{ color: 'var(--rush-text-4)' }}>Amber Scale</p>
            <div className="flex rounded-lg overflow-hidden" style={{ boxShadow: 'var(--rush-shadow-md)' }}>
              {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                <div
                  key={shade}
                  className="flex-1 h-12"
                  style={{ background: `var(--rush-amber-${shade})` }}
                  title={`amber-${shade}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interaction States */}
      <div>
        <h3 className="text-sm mb-4 flex items-center gap-2" style={{ color: 'var(--rush-text-3)' }}>
          <Zap className="w-4 h-4" />
          Interaction States
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <button 
            className="p-4 rounded-lg transition-all"
            style={{ 
              background: 'var(--rush-bg2)',
              border: '1px solid var(--rush-border)',
              color: 'var(--rush-text-2)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--rush-hover-bg)';
              e.currentTarget.style.borderColor = 'var(--rush-border-h)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--rush-bg2)';
              e.currentTarget.style.borderColor = 'var(--rush-border)';
            }}
          >
            <p className="text-sm font-medium mb-1">Hover State</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>Hover over me</p>
          </button>

          <button 
            className="p-4 rounded-lg"
            style={{ 
              background: 'var(--rush-active-bg)',
              border: '1px solid var(--rush-border-h)',
              color: 'var(--rush-text-1)'
            }}
          >
            <p className="text-sm font-medium mb-1">Active State</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>Currently active</p>
          </button>

          <button 
            className="p-4 rounded-lg"
            style={{ 
              background: 'var(--rush-selected-bg)',
              border: '1px solid var(--rush-teal)',
              color: 'var(--rush-text-1)'
            }}
          >
            <p className="text-sm font-medium mb-1">Selected State</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>Currently selected</p>
          </button>
        </div>
      </div>

      {/* Focus States */}
      <div>
        <h3 className="text-sm mb-4 flex items-center gap-2" style={{ color: 'var(--rush-text-3)' }}>
          <Focus className="w-4 h-4" />
          Accessibility - Focus States
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <button 
            className="p-4 rounded-lg text-left"
            style={{ 
              background: 'var(--rush-bg2)',
              border: '1px solid var(--rush-border)',
              color: 'var(--rush-text-2)'
            }}
          >
            <p className="text-sm font-medium mb-1">Keyboard Focusable</p>
            <p className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
              Tab to focus - shows outline ring
            </p>
          </button>

          <input 
            type="text"
            placeholder="Focus me with Tab key"
            className="p-4 rounded-lg"
            style={{ 
              background: 'var(--rush-bg2)',
              border: '1px solid var(--rush-border)',
              color: 'var(--rush-text-1)'
            }}
          />
        </div>
      </div>

      {/* Hover Lift Effect */}
      <div>
        <h3 className="text-sm mb-4" style={{ color: 'var(--rush-text-3)' }}>Hover Lift Effect</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div 
            className="p-6 rounded-lg hover-lift cursor-pointer"
            style={{ 
              background: 'var(--rush-bg-elevated)',
              border: '1px solid var(--rush-border)'
            }}
          >
            <p className="text-sm font-medium mb-1" style={{ color: 'var(--rush-text-1)' }}>
              Interactive Card
            </p>
            <p className="text-xs" style={{ color: 'var(--rush-text-3)' }}>
              Lifts on hover with smooth shadow transition
            </p>
          </div>

          <div 
            className="p-6 rounded-lg hover-lift cursor-pointer"
            style={{ 
              background: 'var(--rush-teal)',
              color: 'var(--rush-bg)'
            }}
          >
            <p className="text-sm font-medium mb-1">
              Teal Card
            </p>
            <p className="text-xs" style={{ opacity: 0.8 }}>
              Hover to see lift effect
            </p>
          </div>

          <div 
            className="p-6 rounded-lg hover-lift cursor-pointer glass"
          >
            <p className="text-sm font-medium mb-1" style={{ color: 'var(--rush-text-1)' }}>
              Glass + Lift
            </p>
            <p className="text-xs" style={{ color: 'var(--rush-text-3)' }}>
              Combines glass effect with hover lift
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
