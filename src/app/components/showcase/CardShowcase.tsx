import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { TrendingUp, Users, Activity, Sparkles } from 'lucide-react';

export function CardShowcase() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Basic Card */}
      <Card className="bg-[var(--rush-bg3)] border-[var(--rush-border)]">
        <CardHeader>
          <CardTitle style={{ color: 'var(--rush-text-1)' }}>Basic Card</CardTitle>
          <CardDescription style={{ color: 'var(--rush-text-3)' }}>
            A simple card with header and content
          </CardDescription>
        </CardHeader>
        <CardContent style={{ color: 'var(--rush-text-2)' }}>
          This is the card content area where you can place any information or components.
        </CardContent>
      </Card>

      {/* Card with Footer */}
      <Card className="bg-[var(--rush-bg3)] border-[var(--rush-border)]">
        <CardHeader>
          <CardTitle style={{ color: 'var(--rush-text-1)' }}>Card with Footer</CardTitle>
          <CardDescription style={{ color: 'var(--rush-text-3)' }}>
            Includes action buttons in footer
          </CardDescription>
        </CardHeader>
        <CardContent style={{ color: 'var(--rush-text-2)' }}>
          Card content with footer actions below.
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button size="sm" className="bg-[var(--rush-teal)] text-[var(--rush-bg)] hover:bg-[var(--rush-teal-light)]">
            Confirm
          </Button>
          <Button size="sm" variant="outline" className="border-[var(--rush-border)] text-[var(--rush-text-2)]">
            Cancel
          </Button>
        </CardFooter>
      </Card>

      {/* Stats Card */}
      <Card className="bg-[var(--rush-bg3)] border-[var(--rush-border)]">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium" style={{ color: 'var(--rush-text-3)' }}>
            Total Revenue
          </CardTitle>
          <TrendingUp className="w-4 h-4" style={{ color: 'var(--rush-teal)' }} />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-semibold mb-1" style={{ color: 'var(--rush-text-1)' }}>
            $45,231
          </div>
          <p className="text-xs flex items-center gap-1" style={{ color: 'var(--rush-teal)' }}>
            +20.1% from last month
          </p>
        </CardContent>
      </Card>

      {/* Card with Badge */}
      <Card className="bg-[var(--rush-bg3)] border-[var(--rush-border)]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle style={{ color: 'var(--rush-text-1)' }}>Project Status</CardTitle>
            <Badge className="bg-[var(--rush-teal)] text-[var(--rush-bg)]">Active</Badge>
          </div>
          <CardDescription style={{ color: 'var(--rush-text-3)' }}>
            Current project overview
          </CardDescription>
        </CardHeader>
        <CardContent style={{ color: 'var(--rush-text-2)' }}>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>75%</span>
            </div>
            <div className="w-full h-2 rounded-full" style={{ background: 'var(--rush-bg2)' }}>
              <div className="h-2 rounded-full" style={{ background: 'var(--rush-teal)', width: '75%' }}></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Card with Hover Lift */}
      <Card className="bg-[var(--rush-bg3)] border-[var(--rush-border)] hover:border-[var(--rush-border-h)] hover-lift cursor-pointer">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--rush-teal)' }}>
              <Users className="w-5 h-5" style={{ color: 'var(--rush-bg)' }} />
            </div>
            <div>
              <CardTitle style={{ color: 'var(--rush-text-1)' }}>Team Members</CardTitle>
              <CardDescription style={{ color: 'var(--rush-text-3)' }}>
                248 active users
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Alert Card */}
      <Card className="bg-[var(--rush-bg3)] border-[var(--rush-red)] shadow-red">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5" style={{ color: 'var(--rush-red)' }} />
            <CardTitle style={{ color: 'var(--rush-text-1)' }}>Alert</CardTitle>
          </div>
          <CardDescription style={{ color: 'var(--rush-text-3)' }}>
            Critical system notification
          </CardDescription>
        </CardHeader>
        <CardContent style={{ color: 'var(--rush-text-2)' }}>
          High memory usage detected. Please review system resources.
        </CardContent>
        <CardFooter>
          <Button size="sm" className="bg-[var(--rush-red)] text-white hover:brightness-110">
            View Details
          </Button>
        </CardFooter>
      </Card>

      {/* Elevated Glass Card */}
      <Card className="glass shadow-teal">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5" style={{ color: 'var(--rush-teal)' }} />
            <CardTitle style={{ color: 'var(--rush-text-1)' }}>Glass Effect</CardTitle>
          </div>
          <CardDescription style={{ color: 'var(--rush-text-3)' }}>
            Modern glassmorphism design
          </CardDescription>
        </CardHeader>
        <CardContent style={{ color: 'var(--rush-text-2)' }}>
          This card uses blur and transparency for a premium elevated look.
        </CardContent>
      </Card>
    </div>
  );
}