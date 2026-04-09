import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';

export function CheckboxRadioShowcase() {
  return (
    <div className="p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Checkboxes */}
        <div className="space-y-4">
          <h3 className="text-sm mb-4" style={{ color: 'var(--rush-text-3)' }}>Checkboxes</h3>
          
          <div className="flex items-center space-x-3">
            <Checkbox 
              id="check1" 
              defaultChecked
              className="border-[var(--rush-border)] data-[state=checked]:bg-[var(--rush-teal)] data-[state=checked]:border-[var(--rush-teal)]"
            />
            <Label htmlFor="check1" style={{ color: 'var(--rush-text-2)' }}>
              Accept terms and conditions
            </Label>
          </div>

          <div className="flex items-center space-x-3">
            <Checkbox 
              id="check2"
              className="border-[var(--rush-border)] data-[state=checked]:bg-[var(--rush-teal)] data-[state=checked]:border-[var(--rush-teal)]"
            />
            <Label htmlFor="check2" style={{ color: 'var(--rush-text-2)' }}>
              Subscribe to newsletter
            </Label>
          </div>

          <div className="flex items-center space-x-3">
            <Checkbox 
              id="check3"
              className="border-[var(--rush-border)] data-[state=checked]:bg-[var(--rush-teal)] data-[state=checked]:border-[var(--rush-teal)]"
            />
            <Label htmlFor="check3" style={{ color: 'var(--rush-text-2)' }}>
              Enable notifications
            </Label>
          </div>

          <div className="flex items-center space-x-3">
            <Checkbox 
              id="check4" 
              disabled
              className="border-[var(--rush-border)] opacity-50"
            />
            <Label htmlFor="check4" className="opacity-50" style={{ color: 'var(--rush-text-2)' }}>
              Disabled option
            </Label>
          </div>
        </div>

        {/* Radio Buttons */}
        <div className="space-y-4">
          <h3 className="text-sm mb-4" style={{ color: 'var(--rush-text-3)' }}>Radio Buttons</h3>
          
          <RadioGroup defaultValue="option1">
            <div className="flex items-center space-x-3">
              <RadioGroupItem 
                value="option1" 
                id="radio1"
                className="border-[var(--rush-border)] text-[var(--rush-teal)]"
              />
              <Label htmlFor="radio1" style={{ color: 'var(--rush-text-2)' }}>
                Option 1
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <RadioGroupItem 
                value="option2" 
                id="radio2"
                className="border-[var(--rush-border)] text-[var(--rush-teal)]"
              />
              <Label htmlFor="radio2" style={{ color: 'var(--rush-text-2)' }}>
                Option 2
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <RadioGroupItem 
                value="option3" 
                id="radio3"
                className="border-[var(--rush-border)] text-[var(--rush-teal)]"
              />
              <Label htmlFor="radio3" style={{ color: 'var(--rush-text-2)' }}>
                Option 3
              </Label>
            </div>

            <div className="flex items-center space-x-3">
              <RadioGroupItem 
                value="option4" 
                id="radio4" 
                disabled
                className="border-[var(--rush-border)] opacity-50"
              />
              <Label htmlFor="radio4" className="opacity-50" style={{ color: 'var(--rush-text-2)' }}>
                Disabled option
              </Label>
            </div>
          </RadioGroup>
        </div>
      </div>
    </div>
  );
}
