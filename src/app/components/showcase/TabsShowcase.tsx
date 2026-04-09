import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function TabsShowcase() {
  return (
    <div className="p-6 rounded-lg" style={{ 
      background: 'var(--rush-bg3)',
      border: '1px solid var(--rush-border)'
    }}>
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-[var(--rush-bg2)] border border-[var(--rush-border)]">
          <TabsTrigger 
            value="overview"
            className="data-[state=active]:bg-[var(--rush-teal)] data-[state=active]:text-[var(--rush-bg)] text-[var(--rush-text-3)]"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger 
            value="analytics"
            className="data-[state=active]:bg-[var(--rush-teal)] data-[state=active]:text-[var(--rush-bg)] text-[var(--rush-text-3)]"
          >
            Analytics
          </TabsTrigger>
          <TabsTrigger 
            value="reports"
            className="data-[state=active]:bg-[var(--rush-teal)] data-[state=active]:text-[var(--rush-bg)] text-[var(--rush-text-3)]"
          >
            Reports
          </TabsTrigger>
          <TabsTrigger 
            value="settings"
            className="data-[state=active]:bg-[var(--rush-teal)] data-[state=active]:text-[var(--rush-bg)] text-[var(--rush-text-3)]"
          >
            Settings
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-4 p-4 rounded-lg" style={{ background: 'var(--rush-bg2)' }}>
          <h3 className="mb-2" style={{ color: 'var(--rush-text-1)' }}>Overview</h3>
          <p style={{ color: 'var(--rush-text-3)' }}>
            Dashboard overview with key metrics and recent activity.
          </p>
        </TabsContent>

        <TabsContent value="analytics" className="mt-4 p-4 rounded-lg" style={{ background: 'var(--rush-bg2)' }}>
          <h3 className="mb-2" style={{ color: 'var(--rush-text-1)' }}>Analytics</h3>
          <p style={{ color: 'var(--rush-text-3)' }}>
            Detailed analytics and performance metrics for your account.
          </p>
        </TabsContent>

        <TabsContent value="reports" className="mt-4 p-4 rounded-lg" style={{ background: 'var(--rush-bg2)' }}>
          <h3 className="mb-2" style={{ color: 'var(--rush-text-1)' }}>Reports</h3>
          <p style={{ color: 'var(--rush-text-3)' }}>
            Generate and download various reports for your data.
          </p>
        </TabsContent>

        <TabsContent value="settings" className="mt-4 p-4 rounded-lg" style={{ background: 'var(--rush-bg2)' }}>
          <h3 className="mb-2" style={{ color: 'var(--rush-text-1)' }}>Settings</h3>
          <p style={{ color: 'var(--rush-text-3)' }}>
            Configure your account preferences and system settings.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
