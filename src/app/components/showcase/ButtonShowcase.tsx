import { Button } from '../ui/button';
import { ChevronRight, Download, Trash2, Plus } from 'lucide-react';

export function ButtonShowcase() {
  return (
    <div className="p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      <div className="grid gap-6">
        {/* Primary Buttons */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Primary (Teal)</h3>
          <div className="flex flex-wrap gap-3">
            <Button className="bg-[var(--rush-teal)] text-[var(--rush-bg)] hover:bg-[var(--rush-teal-light)]">
              Primary Button
            </Button>
            <Button className="bg-[var(--rush-teal)] text-[var(--rush-bg)] hover:bg-[var(--rush-teal-light)]">
              <Plus className="w-4 h-4 mr-2" />
              With Icon
            </Button>
            <Button className="bg-[var(--rush-teal)] text-[var(--rush-bg)] hover:bg-[var(--rush-teal-light)]">
              Download
              <Download className="w-4 h-4 ml-2" />
            </Button>
            <Button disabled className="bg-[var(--rush-teal)] text-[var(--rush-bg)] opacity-50">
              Disabled
            </Button>
          </div>
        </div>

        {/* Emergency/CTA Buttons */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Emergency CTA (Red)</h3>
          <div className="flex flex-wrap gap-3">
            <Button className="bg-[var(--rush-red)] text-white hover:brightness-110">
              Emergency Action
            </Button>
            <Button className="bg-[var(--rush-red)] text-white hover:brightness-110">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Item
            </Button>
            <Button disabled className="bg-[var(--rush-red)] text-white opacity-50">
              Disabled
            </Button>
          </div>
        </div>

        {/* Warning Buttons */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Warning (Amber)</h3>
          <div className="flex flex-wrap gap-3">
            <Button className="bg-[var(--rush-amber)] text-[var(--rush-bg)] hover:brightness-110">
              Warning Action
            </Button>
            <Button className="bg-[var(--rush-amber)] text-[var(--rush-bg)] hover:brightness-110">
              Proceed with Caution
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Outline Buttons */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Outline</h3>
          <div className="flex flex-wrap gap-3">
            <Button 
              variant="outline" 
              className="border-[var(--rush-border)] text-[var(--rush-text-2)] hover:border-[var(--rush-border-h)] hover:bg-[var(--rush-bg2)]"
            >
              Outline Button
            </Button>
            <Button 
              variant="outline" 
              className="border-[var(--rush-teal)] text-[var(--rush-teal)] hover:bg-[var(--rush-teal)] hover:text-[var(--rush-bg)]"
            >
              Teal Outline
            </Button>
            <Button 
              variant="outline" 
              className="border-[var(--rush-red)] text-[var(--rush-red)] hover:bg-[var(--rush-red)] hover:text-white"
            >
              Red Outline
            </Button>
          </div>
        </div>

        {/* Ghost Buttons */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Ghost</h3>
          <div className="flex flex-wrap gap-3">
            <Button 
              variant="ghost" 
              className="text-[var(--rush-text-2)] hover:bg-[var(--rush-bg2)]"
            >
              Ghost Button
            </Button>
            <Button 
              variant="ghost" 
              className="text-[var(--rush-teal)] hover:bg-[var(--rush-bg2)]"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </div>
        </div>

        {/* Secondary Buttons */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Secondary</h3>
          <div className="flex flex-wrap gap-3">
            <Button 
              variant="secondary" 
              className="bg-[var(--rush-bg2)] text-[var(--rush-text-1)] hover:bg-[var(--rush-surface)]"
            >
              Secondary Button
            </Button>
            <Button 
              variant="secondary" 
              className="bg-[var(--rush-bg2)] text-[var(--rush-text-1)] hover:bg-[var(--rush-surface)]"
            >
              Cancel
            </Button>
          </div>
        </div>

        {/* Sizes */}
        <div>
          <h3 className="text-sm mb-3" style={{ color: 'var(--rush-text-3)' }}>Sizes</h3>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm" className="bg-[var(--rush-teal)] text-[var(--rush-bg)] hover:bg-[var(--rush-teal-light)]">
              Small
            </Button>
            <Button className="bg-[var(--rush-teal)] text-[var(--rush-bg)] hover:bg-[var(--rush-teal-light)]">
              Default
            </Button>
            <Button size="lg" className="bg-[var(--rush-teal)] text-[var(--rush-bg)] hover:bg-[var(--rush-teal-light)]">
              Large
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
