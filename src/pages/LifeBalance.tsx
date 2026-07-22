import { GlassCard } from '@/components/shared/GlassCard';
import { generateLifeBalanceData } from '@/lib/mockData';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

const data = generateLifeBalanceData();
const radarData = [
  { dimension: 'Mental ', value: data.mental.score, fullMark: 100 },
  { dimension: 'Physical ', value: data.physical.score, fullMark: 100 },
  { dimension: 'Spiritual ', value: data.spiritual.score, fullMark: 100 },
];
const balanceScore = Math.round((data.mental.score + data.physical.score + data.spiritual.score) / 3);
const trendData = data.mental.trend.map((_, i) => ({
  day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
  mental: data.mental.trend[i],
  physical: data.physical.trend[i],
  spiritual: data.spiritual.trend[i],
}));
const weeklyComparison = [
  { dim: 'Mental', thisWeek: data.mental.score, lastWeek: data.mental.score - 5 },
  { dim: 'Physical', thisWeek: data.physical.score, lastWeek: data.physical.score - 3 },
  { dim: 'Spiritual', thisWeek: data.spiritual.score, lastWeek: data.spiritual.score + 2 },
];

const LifeBalance = () => (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold">Life Balance</h1>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Radar */}
      <GlassCard glow="violet">
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Balance Radar</h3>
        <ResponsiveContainer width="100%" height={250}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="hsl(223,30%,15%)" />
            <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: 'hsl(215,20%,55%)' }} />
            <Radar dataKey="value" stroke="hsl(270,76%,60%)" fill="hsl(270,76%,60%)" fillOpacity={0.2} />
          </RadarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Score */}
      <GlassCard className="flex flex-col items-center justify-center text-center">
        <div className="w-28 h-28 rounded-full border-4 border-violet flex items-center justify-center mb-4">
          <span className="text-4xl font-bold mono text-violet">{balanceScore}</span>
        </div>
        <p className="text-sm font-medium">Overall Balance</p>
        <p className="text-xs text-muted-foreground mt-2">
          {balanceScore > 65 ? 'Good balance — keep it up!' : 'Room for improvement in spiritual & physical areas'}
        </p>
      </GlassCard>

      {/* Dimension Breakdown */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Dimensions</h3>
        <div className="space-y-4">
          {[
            { label: 'Mental ', score: data.mental.score, hours: data.mental.hours, color: 'bg-primary' },
            { label: 'Physical ', score: data.physical.score, hours: data.physical.hours, color: 'bg-amber' },
            { label: 'Spiritual ', score: data.spiritual.score, hours: data.spiritual.hours, color: 'bg-violet' },
          ].map(d => (
            <div key={d.label}>
              <div className="flex justify-between text-sm mb-1">
                <span>{d.label}</span>
                <span className="mono">{d.score}/100</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div className={`h-full rounded-full ${d.color}`} style={{ width: `${d.score}%` }} />
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{d.hours}h logged today</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Trends */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Weekly Trends</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={trendData}>
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} domain={[0, 100]} />
            <Tooltip contentStyle={{ background: 'hsl(224,60%,7%)', border: '1px solid hsl(223,30%,15%)', borderRadius: '8px', fontSize: 12 }} />
            <Line type="monotone" dataKey="mental" stroke="hsl(190,95%,55%)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="physical" stroke="hsl(38,92%,55%)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="spiritual" stroke="hsl(270,76%,60%)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Weekly Comparison */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Week-over-Week</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={weeklyComparison}>
            <XAxis dataKey="dim" tick={{ fontSize: 10, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} domain={[0, 100]} />
            <Tooltip contentStyle={{ background: 'hsl(224,60%,7%)', border: '1px solid hsl(223,30%,15%)', borderRadius: '8px', fontSize: 12 }} />
            <Bar dataKey="lastWeek" fill="hsl(223,30%,20%)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="thisWeek" fill="hsl(270,76%,60%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  </div>
);

export default LifeBalance;
