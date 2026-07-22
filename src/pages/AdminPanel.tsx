import { GlassCard } from '@/components/shared/GlassCard';
import { Shield, Users, BarChart3, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const mockUsers = [
  { name: 'Ali Chohan', role: 'Admin', flowSessions: 12, focusScore: 87 },
  { name: 'Jameel Lohaar', role: 'User', flowSessions: 8, focusScore: 72 },
  { name: 'Sameer Rizwaan', role: 'User', flowSessions: 15, focusScore: 91 },
  { name: 'Abdullah Irfan', role: 'User', flowSessions: 6, focusScore: 65 },
];

const AdminPanel = () => (
  <div className="space-y-6 animate-fade-in">
    <div className="flex items-center gap-2">
      <Shield className="w-6 h-6 text-primary" />
      <h1 className="text-2xl font-bold">Admin Panel</h1>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <GlassCard hover className="p-4 text-center">
        <Users className="w-6 h-6 text-primary mx-auto mb-2" />
        <p className="text-2xl font-bold mono">4</p>
        <p className="text-xs text-muted-foreground">Total Users</p>
      </GlassCard>
      <GlassCard hover className="p-4 text-center">
        <BarChart3 className="w-6 h-6 text-amber mx-auto mb-2" />
        <p className="text-2xl font-bold mono">78.8</p>
        <p className="text-xs text-muted-foreground">Avg Focus Score</p>
      </GlassCard>
      <GlassCard hover className="p-4 text-center">
        <p className="text-2xl font-bold mono text-primary">41</p>
        <p className="text-xs text-muted-foreground">Total Flow Sessions</p>
      </GlassCard>
    </div>

    {/* User Table */}
    <GlassCard>
      <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Team Members</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/50 text-muted-foreground text-xs uppercase tracking-wider">
              <th className="text-left py-3 px-2">Name</th>
              <th className="text-left py-3 px-2">Role</th>
              <th className="text-right py-3 px-2">Flow Sessions</th>
              <th className="text-right py-3 px-2">Focus Score</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((u, i) => (
              <tr key={i} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                <td className="py-3 px-2 font-medium">{u.name}</td>
                <td className="py-3 px-2"><span className={`text-xs px-2 py-0.5 rounded-full ${u.role === 'Admin' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>{u.role}</span></td>
                <td className="py-3 px-2 text-right mono">{u.flowSessions}</td>
                <td className="py-3 px-2 text-right mono">{u.focusScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>

    <Button variant="outline"><Download className="w-4 h-4 mr-2" /> Export Team Report</Button>
  </div>
);

export default AdminPanel;
