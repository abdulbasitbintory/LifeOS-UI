import { memo } from 'react';
import { GlassCard } from '@/components/shared/GlassCard';
import { useFlowStore } from '@/stores/flowStore';
import { useLocationStore } from '@/stores/locationStore';
import { generateEnergyData, generateLifeBalanceData, locationColors, locationIcons } from '@/lib/mockData';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts';
import { Timer, Shuffle, Zap, Coffee } from 'lucide-react';

const energyData = generateEnergyData();
const balanceData = generateLifeBalanceData();

const radarData = [
  { dimension: 'Mental', value: balanceData.mental.score },
  { dimension: 'Physical', value: balanceData.physical.score },
  { dimension: 'Spiritual', value: balanceData.spiritual.score },
];

const QuickStat = memo(({ icon: Icon, label, value, sub, color }: {
  icon: typeof Timer; label: string; value: string; sub?: string; color?: string;
}) => (
  <GlassCard hover className="p-4 flex items-center gap-4">
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color || 'bg-primary/10 text-primary'}`}>
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-2xl font-bold text-foreground mono">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
      {sub && <p className="text-xs text-primary mt-0.5">{sub}</p>}
    </div>
  </GlassCard>
));

QuickStat.displayName = 'QuickStat';

const Dashboard = () => {
  const { todaysSessions, isInFlow, deepWorkStreak } = useFlowStore();
  const { currentLocation, locationBreakdown } = useLocationStore();

  const totalFlowMin = todaysSessions.reduce((acc, s) => acc + s.durationMin, 0);
  const avgDepth = todaysSessions.length > 0
    ? Math.round(todaysSessions.reduce((a, s) => a + s.depthScore, 0) / todaysSessions.length)
    : 0;

  const pieData = Object.entries(locationBreakdown).map(([key, value]) => ({
    name: key,
    value,
    color: locationColors[key],
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Mission Control</h1>
        <p className="text-sm text-muted-foreground mt-1">Sunday, February 15, 2026</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickStat icon={Timer} label="Flow Sessions" value={todaysSessions.length.toString()} sub={`${totalFlowMin}min total`} color="bg-primary/10 text-primary" />
        <QuickStat icon={Shuffle} label="Context Switches" value="9" sub="Mental Tax: 34" color="bg-amber/10 text-amber" />
        <QuickStat icon={Zap} label="Focus Score" value={`${avgDepth}%`} sub={`${deepWorkStreak}-day streak`} color="bg-violet/10 text-violet" />
        <QuickStat icon={Coffee} label="Break Quality" value="7.2" sub="Optimal recovery" color="bg-muted text-foreground" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Energy Curve */}
        <GlassCard className="lg:col-span-2">
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Energy Curve</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={energyData}>
              <defs>
                <linearGradient id="energyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(190, 95%, 55%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(190, 95%, 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'hsl(215, 20%, 55%)' }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(215, 20%, 55%)' }} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: 'hsl(224, 60%, 7%)', border: '1px solid hsl(223, 30%, 15%)', borderRadius: '8px', fontSize: 12 }}
                labelStyle={{ color: 'hsl(213, 31%, 91%)' }}
              />
              <Area type="monotone" dataKey="energy" stroke="hsl(190, 95%, 55%)" fill="url(#energyGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Location Breakdown */}
        <GlassCard>
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Location Today</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3}>
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'hsl(224, 60%, 7%)', border: '1px solid hsl(223, 30%, 15%)', borderRadius: '8px', fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {pieData.map(p => (
              <div key={p.name} className="flex items-center gap-1 text-xs text-muted-foreground">
                <span>{locationIcons[p.name]}</span>
                <span className="capitalize">{p.name}</span>
                <span className="mono text-foreground">{Math.round(p.value / 60)}h</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Life Balance Radar */}
        <GlassCard>
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Life Balance</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(223, 30%, 15%)" />
              <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: 'hsl(215, 20%, 55%)' }} />
              <Radar dataKey="value" stroke="hsl(270, 76%, 60%)" fill="hsl(270, 76%, 60%)" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Flow Status */}
        <GlassCard glow={isInFlow ? 'cyan' : 'none'} className="flex flex-col items-center justify-center text-center">
          <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center mb-4 ${
            isInFlow ? 'border-primary animate-pulse-ring' : 'border-border'
          }`}>
            <span className="text-3xl font-bold mono text-primary">{avgDepth}</span>
          </div>
          <p className="text-sm font-medium text-foreground">Focus Score</p>
          <p className="text-xs text-muted-foreground mt-1">
            {isInFlow ? 'Deep work in progress...' : 'Ready to focus'}
          </p>
        </GlassCard>

        {/* Current Status */}
        <GlassCard>
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Current Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Location</span>
              <span className="text-sm capitalize">{locationIcons[currentLocation]} {currentLocation}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Flow State</span>
              <span className={`text-sm ${isInFlow ? 'text-primary' : 'text-muted-foreground'}`}>
                {isInFlow ? '🟢 Active' : '⚪ Idle'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Streak</span>
              <span className="text-sm mono">{deepWorkStreak} days</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Balance</span>
              <div className="flex gap-1">
                <span className="text-xs"> {balanceData.mental.score}</span>
                <span className="text-xs"> {balanceData.physical.score}</span>
                <span className="text-xs"> {balanceData.spiritual.score}</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Dashboard;
