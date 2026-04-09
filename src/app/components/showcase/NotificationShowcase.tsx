import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Info, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export function NotificationShowcase() {
  return (
    <div className="p-6 rounded-lg space-y-4" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      {/* Info Alert */}
      <Alert className="bg-[var(--rush-bg2)] border-[var(--rush-teal)]">
        <Info className="h-4 w-4" style={{ color: 'var(--rush-teal)' }} />
        <AlertTitle style={{ color: 'var(--rush-text-1)' }}>Information</AlertTitle>
        <AlertDescription style={{ color: 'var(--rush-text-3)' }}>
          This is an informational message using the Rush teal brand color.
        </AlertDescription>
      </Alert>

      {/* Success Alert */}
      <Alert className="bg-[var(--rush-bg2)] border-[var(--rush-teal)]">
        <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--rush-teal)' }} />
        <AlertTitle style={{ color: 'var(--rush-text-1)' }}>Success</AlertTitle>
        <AlertDescription style={{ color: 'var(--rush-text-3)' }}>
          Your changes have been saved successfully.
        </AlertDescription>
      </Alert>

      {/* Warning Alert */}
      <Alert className="bg-[var(--rush-bg2)] border-[var(--rush-amber)]">
        <AlertTriangle className="h-4 w-4" style={{ color: 'var(--rush-amber)' }} />
        <AlertTitle style={{ color: 'var(--rush-text-1)' }}>Warning</AlertTitle>
        <AlertDescription style={{ color: 'var(--rush-text-3)' }}>
          Please review your settings before proceeding. This action requires attention.
        </AlertDescription>
      </Alert>

      {/* Error/Emergency Alert */}
      <Alert className="bg-[var(--rush-bg2)] border-[var(--rush-red)]">
        <XCircle className="h-4 w-4" style={{ color: 'var(--rush-red)' }} />
        <AlertTitle style={{ color: 'var(--rush-text-1)' }}>Error</AlertTitle>
        <AlertDescription style={{ color: 'var(--rush-text-3)' }}>
          An error occurred while processing your request. Please try again.
        </AlertDescription>
      </Alert>

      {/* Compact Notifications */}
      <div className="grid md:grid-cols-2 gap-3 mt-6">
        <div className="p-3 rounded-lg flex items-center gap-3" style={{ 
          background: 'var(--rush-bg2)',
          border: '1px solid var(--rush-teal)'
        }}>
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--rush-teal)' }} />
          <span className="text-sm" style={{ color: 'var(--rush-text-2)' }}>Compact success notification</span>
        </div>

        <div className="p-3 rounded-lg flex items-center gap-3" style={{ 
          background: 'var(--rush-bg2)',
          border: '1px solid var(--rush-red)'
        }}>
          <AlertTriangle className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--rush-red)' }} />
          <span className="text-sm" style={{ color: 'var(--rush-text-2)' }}>Compact warning notification</span>
        </div>
      </div>
    </div>
  );
}
