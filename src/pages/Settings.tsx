import { GlassCard } from '@/components/shared/GlassCard';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Download, User, Bell, Palette } from 'lucide-react';

const SettingsPage = () => {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* Profile */}
      <GlassCard>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary text-lg font-bold">
            {user?.avatar}
          </div>
          <div>
            <p className="text-lg font-semibold">{user?.name}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <span className="text-xs capitalize px-2 py-0.5 rounded-full bg-primary/10 text-primary mt-1 inline-block">{user?.role}</span>
          </div>
        </div>
      </GlassCard>

      {/* Preferences */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
          <Palette className="w-4 h-4" /> Preferences
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Dark Mode</Label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-sm">Compact Layout</Label>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-sm">Animations</Label>
            <Switch defaultChecked />
          </div>
        </div>
      </GlassCard>

      {/* Notifications */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
          <Bell className="w-4 h-4" /> Notifications
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Flow state reminders</Label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-sm">High friction alerts</Label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-sm">Energy peak notifications</Label>
            <Switch />
          </div>
        </div>
      </GlassCard>

      {/* Export */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
          <Download className="w-4 h-4" /> Data Export
        </h3>
        <Button variant="outline" className="w-full"><Download className="w-4 h-4 mr-2" /> Export All Data (JSON)</Button>
      </GlassCard>
    </div>
  );
};

export default SettingsPage;
