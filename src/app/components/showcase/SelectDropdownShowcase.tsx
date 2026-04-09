import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

export function SelectDropdownShowcase() {
  return (
    <div className="p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Country</Label>
          <Select>
            <SelectTrigger className="bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <SelectValue placeholder="Select a country" />
            </SelectTrigger>
            <SelectContent className="bg-[var(--rush-surface)] border-[var(--rush-border)]">
              <SelectItem value="us" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                United States
              </SelectItem>
              <SelectItem value="uk" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                United Kingdom
              </SelectItem>
              <SelectItem value="ca" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                Canada
              </SelectItem>
              <SelectItem value="au" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                Australia
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Priority</Label>
          <Select>
            <SelectTrigger className="bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent className="bg-[var(--rush-surface)] border-[var(--rush-border)]">
              <SelectItem value="low" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                Low
              </SelectItem>
              <SelectItem value="medium" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                Medium
              </SelectItem>
              <SelectItem value="high" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                High
              </SelectItem>
              <SelectItem value="urgent" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                Urgent
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Status</Label>
          <Select defaultValue="active">
            <SelectTrigger className="bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[var(--rush-surface)] border-[var(--rush-border)]">
              <SelectItem value="active" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                Active
              </SelectItem>
              <SelectItem value="pending" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                Pending
              </SelectItem>
              <SelectItem value="inactive" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                Inactive
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label style={{ color: 'var(--rush-text-2)' }}>Timezone</Label>
          <Select>
            <SelectTrigger className="bg-[var(--rush-bg2)] border-[var(--rush-border)] text-[var(--rush-text-1)]">
              <SelectValue placeholder="Select timezone" />
            </SelectTrigger>
            <SelectContent className="bg-[var(--rush-surface)] border-[var(--rush-border)]">
              <SelectItem value="pst" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                PST (UTC-8)
              </SelectItem>
              <SelectItem value="mst" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                MST (UTC-7)
              </SelectItem>
              <SelectItem value="cst" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                CST (UTC-6)
              </SelectItem>
              <SelectItem value="est" className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]">
                EST (UTC-5)
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
