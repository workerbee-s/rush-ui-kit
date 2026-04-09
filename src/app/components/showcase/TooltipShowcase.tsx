import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { Button } from '../ui/button';
import { Info, HelpCircle, Settings } from 'lucide-react';

export function TooltipShowcase() {
  return (
    <div className="p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      <TooltipProvider>
        <div className="flex flex-wrap gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button className="bg-[var(--rush-teal)] text-[var(--rush-bg)] hover:bg-[var(--rush-teal-light)]">
                Hover me
              </Button>
            </TooltipTrigger>
            <TooltipContent className="bg-[var(--rush-surface)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <p>This is a tooltip with helpful information</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="outline" 
                size="icon"
                className="border-[var(--rush-border)] text-[var(--rush-text-2)]"
              >
                <Info className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="bg-[var(--rush-surface)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <p>Click for more information</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="outline" 
                size="icon"
                className="border-[var(--rush-border)] text-[var(--rush-text-2)]"
              >
                <HelpCircle className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="bg-[var(--rush-surface)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <p>Need help? Click here</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="outline" 
                size="icon"
                className="border-[var(--rush-border)] text-[var(--rush-text-2)]"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="bg-[var(--rush-surface)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <p>Open settings panel</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <div className="inline-flex items-center gap-2 cursor-help">
                <span style={{ color: 'var(--rush-text-2)' }}>Hover text with tooltip</span>
                <Info className="w-4 h-4" style={{ color: 'var(--rush-teal)' }} />
              </div>
            </TooltipTrigger>
            <TooltipContent className="bg-[var(--rush-surface)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <p>Additional context appears here</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </div>
  );
}
