export function ColorPalette() {
  const colorSections = [
    {
      title: 'Brand Colors',
      colors: [
        { name: 'Rush Teal', var: '--rush-teal', desc: 'Primary brand accent' },
        { name: 'Teal Light', var: '--rush-teal-light', desc: 'Teal highlight/hover' },
        { name: 'Teal Dark', var: '--rush-teal-dark', desc: 'Teal pressed/dark bg' },
        { name: 'Rush Red', var: '--rush-red', desc: 'Emergency alerts, CTAs' },
        { name: 'Rush Amber', var: '--rush-amber', desc: 'Warning alerts' },
      ]
    },
    {
      title: 'Backgrounds',
      colors: [
        { name: 'BG', var: '--rush-bg', desc: 'Page background' },
        { name: 'BG2', var: '--rush-bg2', desc: 'Section alt background' },
        { name: 'BG3', var: '--rush-bg3', desc: 'Card/surface background' },
        { name: 'Surface', var: '--rush-surface', desc: 'Elevated surface' },
        { name: 'BG Elevated', var: '--rush-bg-elevated', desc: 'Modal/popover background' },
        { name: 'BG Sunken', var: '--rush-bg-sunken', desc: 'Recessed areas' },
      ]
    },
    {
      title: 'Text Colors',
      colors: [
        { name: 'Text 1', var: '--rush-text-1', desc: 'Primary text' },
        { name: 'Text 2', var: '--rush-text-2', desc: 'Body/secondary text' },
        { name: 'Text 3', var: '--rush-text-3', desc: 'Muted/labels' },
        { name: 'Text 4', var: '--rush-text-4', desc: 'Faintest/hints' },
      ]
    },
    {
      title: 'Borders & States',
      colors: [
        { name: 'Border', var: '--rush-border', desc: 'Default border' },
        { name: 'Border Hover', var: '--rush-border-h', desc: 'Hover/emphasis border' },
        { name: 'Border Subtle', var: '--rush-border-subtle', desc: 'Minimal separation' },
        { name: 'Border Strong', var: '--rush-border-strong', desc: 'Strong emphasis' },
      ]
    },
    {
      title: 'Interaction States',
      colors: [
        { name: 'Hover BG', var: '--rush-hover-bg', desc: 'Hover background' },
        { name: 'Active BG', var: '--rush-active-bg', desc: 'Active/pressed background' },
        { name: 'Selected BG', var: '--rush-selected-bg', desc: 'Selected state' },
      ]
    }
  ];

  return (
    <div className="mb-12 p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg2)',
      border: '1px solid var(--rush-border)',
      boxShadow: 'var(--rush-shadow-lg)'
    }}>
      <div className="mb-6">
        <h2 style={{ color: 'var(--rush-text-1)' }}>Enhanced Color System</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--rush-text-3)' }}>
          Complete color tokens with improved contrast and accessibility
        </p>
      </div>
      
      <div className="grid gap-8">
        {colorSections.map((section) => (
          <div key={section.title}>
            <h3 className="mb-4 text-sm uppercase tracking-wider" style={{ color: 'var(--rush-text-3)' }}>
              {section.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.colors.map((color) => (
                <div
                  key={color.var}
                  className="rounded-lg p-4 hover-lift cursor-pointer"
                  style={{
                    background: 'var(--rush-bg3)',
                    border: '1px solid var(--rush-border)'
                  }}
                >
                  <div
                    className="h-16 rounded mb-3"
                    style={{ 
                      background: `var(${color.var})`,
                      boxShadow: 'var(--rush-shadow-sm)'
                    }}
                  />
                  <div className="text-sm font-medium mb-1" style={{ color: 'var(--rush-text-1)' }}>
                    {color.name}
                  </div>
                  <div className="text-xs mb-2 font-mono" style={{ color: 'var(--rush-text-3)' }}>
                    {color.var}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--rush-text-4)' }}>
                    {color.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}