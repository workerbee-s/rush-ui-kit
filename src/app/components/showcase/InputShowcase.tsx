import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Search, Mail, Lock } from 'lucide-react';

export function InputShowcase() {
  return (
    <div className="p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Text Input */}
        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Text Input</Label>
          <Input 
            type="text" 
            placeholder="Enter text..." 
            className="bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)] placeholder:text-[var(--rush-text-4)]"
          />
        </div>

        {/* Email Input */}
        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Email Input</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--rush-text-4)' }} />
            <Input 
              type="email" 
              placeholder="email@example.com" 
              className="pl-10 bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)] placeholder:text-[var(--rush-text-4)]"
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Password Input</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--rush-text-4)' }} />
            <Input 
              type="password" 
              placeholder="Enter password..." 
              className="pl-10 bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)] placeholder:text-[var(--rush-text-4)]"
            />
          </div>
        </div>

        {/* Search Input */}
        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Search Input</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--rush-text-4)' }} />
            <Input 
              type="search" 
              placeholder="Search..." 
              className="pl-10 bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)] placeholder:text-[var(--rush-text-4)]"
            />
          </div>
        </div>

        {/* Disabled Input */}
        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Disabled Input</Label>
          <Input 
            type="text" 
            placeholder="Disabled..." 
            disabled
            className="bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)] opacity-50"
          />
        </div>

        {/* Input with Error */}
        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Input with Error</Label>
          <Input 
            type="text" 
            placeholder="Invalid input" 
            className="bg-[var(--rush-bg2)] border-[var(--rush-red)] text-[var(--rush-text-1)]"
          />
          <p className="text-xs" style={{ color: 'var(--rush-red)' }}>This field is required</p>
        </div>

        {/* Textarea */}
        <div className="space-y-2 md:col-span-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Textarea</Label>
          <Textarea 
            placeholder="Enter longer text here..." 
            rows={4}
            className="bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)] placeholder:text-[var(--rush-text-4)]"
          />
        </div>
      </div>
    </div>
  );
}
