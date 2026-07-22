import { GlassCard } from '@/components/shared/GlassCard';
import { generateEnergyData } from '@/lib/mockData';
import { Zap, Sun, Moon, ArrowUp, ArrowDown } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const energyData = generateEnergyData();

const recommendations = [
  { time: '9:00 AM', type: 'peak', message: 'Schedule complex coding tasks', icon: ArrowUp },
  { time: '1:00 PM', type: 'valley', message: 'Low energy — take a walk or nap', icon: ArrowDown },
  { time: '2:30 PM', type: 'peak', message: 'Second peak — schedule deep work', icon: ArrowUp },
  { time: '5:00 PM', type: 'valley', message: 'Wind down — admin tasks only', icon: ArrowDown },
];

const EnergyPlanner = () => (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold">Biological Prime Time</h1>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Energy Wave */}
      <GlassCard className="lg:col-span-2">
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Energy Wave</h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={energyData}>
            <defs>
              <linearGradient id="eGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(38, 92%, 55%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(38, 92%, 55%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} interval={3} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} domain={[0, 100]} />
            <ReferenceLine y={70} stroke="hsl(190,95%,55%)" strokeDasharray="4 4" label={{ value: 'Deep Work', fill: 'hsl(190,95%,55%)', fontSize: 10 }} />
            <ReferenceLine y={35} stroke="hsl(0,63%,45%)" strokeDasharray="4 4" label={{ value: 'Rest', fill: 'hsl(0,63%,45%)', fontSize: 10 }} />
            <Tooltip contentStyle={{ background: 'hsl(224,60%,7%)', border: '1px solid hsl(223,30%,15%)', borderRadius: '8px', fontSize: 12 }} />
            <Area type="monotone" dataKey="energy" stroke="hsl(38, 92%, 55%)" fill="url(#eGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Stats */}
      <div className="space-y-4">
        <GlassCard hover className="p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center"><Sun className="w-5 h-5 text-amber" /></div>
          <div><p className="text-xl font-bold mono">9:00 AM</p><p className="text-xs text-muted-foreground">Morning Peak</p></div>
        </GlassCard>
        <GlassCard hover className="p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><Zap className="w-5 h-5 text-primary" /></div>
          <div><p className="text-xl font-bold mono">2:30 PM</p><p className="text-xs text-muted-foreground">Afternoon Peak</p></div>
        </GlassCard>
        <GlassCard hover className="p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-violet/10 flex items-center justify-center"><Moon className="w-5 h-5 text-violet" /></div>
          <div><p className="text-xl font-bold mono">1:00 PM</p><p className="text-xs text-muted-foreground">Energy Valley</p></div>
        </GlassCard>
      </div>
    </div>

    {/* Recommendations */}
    <GlassCard>
      <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Recommendations</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {recommendations.map((r, i) => (
          <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${r.type === 'peak' ? 'bg-primary/5 border border-primary/10' : 'bg-muted/30 border border-border/50'}`}>
            <r.icon className={`w-4 h-4 ${r.type === 'peak' ? 'text-primary' : 'text-muted-foreground'}`} />
            <div>
              <p className="text-sm font-medium mono">{r.time}</p>
              <p className="text-xs text-muted-foreground">{r.message}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  </div>
);

export default EnergyPlanner;
