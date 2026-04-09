import { Label } from '../ui/label';
import { Switch } from '../ui/switch';

export function SwitchShowcase() {
  return (
    <div className="p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="flex items-center justify-between">
          <Label htmlFor="switch1" style={{ color: 'var(--rush-text-2)' }}>
            Enable notifications
          </Label>
          <Switch 
            id="switch1" 
            defaultChecked
            className="data-[state=checked]:bg-[var(--rush-teal)]"
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="switch2" style={{ color: 'var(--rush-text-2)' }}>
            Dark mode
          </Label>
          <Switch 
            id="switch2"
            className="data-[state=checked]:bg-[var(--rush-teal)]"
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="switch3" style={{ color: 'var(--rush-text-2)' }}>
            Auto-save
          </Label>
          <Switch 
            id="switch3" 
            defaultChecked
            className="data-[state=checked]:bg-[var(--rush-teal)]"
          />
        </div>

        <div className="flex items-center justify-between opacity-50">
          <Label htmlFor="switch4" style={{ color: 'var(--rush-text-2)' }}>
            Disabled switch
          </Label>
          <Switch id="switch4" disabled />
        </div>
      </div>
    </div>
  );
}
