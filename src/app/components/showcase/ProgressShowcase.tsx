import { Progress } from '../ui/progress';

export function ProgressShowcase() {
  return (
    <div className="p-6 rounded-lg space-y-6" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      {/* Default Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span style={{ color: 'var(--rush-text-2)' }}>Upload Progress</span>
          <span style={{ color: 'var(--rush-text-3)' }}>25%</span>
        </div>
        <Progress 
          value={25} 
          className="bg-[var(--rush-bg2)] [&>div]:bg-[var(--rush-teal)]"
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span style={{ color: 'var(--rush-text-2)' }}>Processing</span>
          <span style={{ color: 'var(--rush-text-3)' }}>50%</span>
        </div>
        <Progress 
          value={50} 
          className="bg-[var(--rush-bg2)] [&>div]:bg-[var(--rush-teal)]"
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span style={{ color: 'var(--rush-text-2)' }}>Completion</span>
          <span style={{ color: 'var(--rush-text-3)' }}>75%</span>
        </div>
        <Progress 
          value={75} 
          className="bg-[var(--rush-bg2)] [&>div]:bg-[var(--rush-teal)]"
        />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span style={{ color: 'var(--rush-text-2)' }}>Complete</span>
          <span style={{ color: 'var(--rush-teal)' }}>100%</span>
        </div>
        <Progress 
          value={100} 
          className="bg-[var(--rush-bg2)] [&>div]:bg-[var(--rush-teal)]"
        />
      </div>

      {/* Different Colors */}
      <div className="space-y-4 pt-4 border-t" style={{ borderColor: 'var(--rush-border)' }}>
        <h3 className="text-sm" style={{ color: 'var(--rush-text-3)' }}>Different States</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span style={{ color: 'var(--rush-text-2)' }}>Warning Level</span>
            <span style={{ color: 'var(--rush-amber)' }}>65%</span>
          </div>
          <Progress 
            value={65} 
            className="bg-[var(--rush-bg2)] [&>div]:bg-[var(--rush-amber)]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span style={{ color: 'var(--rush-text-2)' }}>Critical Level</span>
            <span style={{ color: 'var(--rush-red)' }}>90%</span>
          </div>
          <Progress 
            value={90} 
            className="bg-[var(--rush-bg2)] [&>div]:bg-[var(--rush-red)]"
          />
        </div>
      </div>

      {/* Indeterminate Loading */}
      <div className="space-y-2 pt-4 border-t" style={{ borderColor: 'var(--rush-border)' }}>
        <div className="text-sm" style={{ color: 'var(--rush-text-2)' }}>Loading...</div>
        <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'var(--rush-bg2)' }}>
          <div 
            className="h-full animate-pulse"
            style={{ 
              background: 'var(--rush-teal)',
              width: '30%',
              animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}
