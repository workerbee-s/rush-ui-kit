import { Badge } from '../ui/badge';

export function BadgeShowcase() {
  return (
    <div className="p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      <div className="space-y-6">
        {/* Default Badges */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Default</h3>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-[var(--rush-teal)] text-[var(--rush-bg)]">
              Primary
            </Badge>
            <Badge className="bg-[var(--rush-teal-light)] text-[var(--rush-bg)]">
              Teal Light
            </Badge>
            <Badge className="bg-[var(--rush-teal-dark)] text-white">
              Teal Dark
            </Badge>
          </div>
        </div>

        {/* Status Badges */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Status</h3>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-[var(--rush-teal)] text-[var(--rush-bg)]">
              Active
            </Badge>
            <Badge className="bg-[var(--rush-amber)] text-[var(--rush-bg)]">
              Pending
            </Badge>
            <Badge className="bg-[var(--rush-red)] text-white">
              Emergency
            </Badge>
            <Badge className="bg-[var(--rush-bg2)] text-[var(--rush-text-3)] border border-[var(--rush-border)]">
              Inactive
            </Badge>
          </div>
        </div>

        {/* Outline Badges */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Outline</h3>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="border-[var(--rush-teal)] text-[var(--rush-teal)]">
              Teal Outline
            </Badge>
            <Badge variant="outline" className="border-[var(--rush-red)] text-[var(--rush-red)]">
              Red Outline
            </Badge>
            <Badge variant="outline" className="border-[var(--rush-amber)] text-[var(--rush-amber)]">
              Amber Outline
            </Badge>
            <Badge variant="outline" className="border-[var(--rush-border)] text-[var(--rush-text-3)]">
              Default Outline
            </Badge>
          </div>
        </div>

        {/* Different Sizes */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Sizes</h3>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-[var(--rush-teal)] text-[var(--rush-bg)] text-xs px-2 py-0.5">
              Small
            </Badge>
            <Badge className="bg-[var(--rush-teal)] text-[var(--rush-bg)]">
              Default
            </Badge>
            <Badge className="bg-[var(--rush-teal)] text-[var(--rush-bg)] text-base px-3 py-1">
              Large
            </Badge>
          </div>
        </div>

        {/* With Dots */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>With Indicators</h3>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-[var(--rush-teal)] text-[var(--rush-bg)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              Live
            </Badge>
            <Badge className="bg-[var(--rush-red)] text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              Critical
            </Badge>
            <Badge className="bg-[var(--rush-amber)] text-[var(--rush-bg)] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              Warning
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
