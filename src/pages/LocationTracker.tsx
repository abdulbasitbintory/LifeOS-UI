import { GlassCard } from '@/components/shared/GlassCard';
import { useLocationStore } from '@/stores/locationStore';
import { locationColors, locationIcons, generateWeeklyLocationData } from '@/lib/mockData';
import { MapPin, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

const weeklyData = generateWeeklyLocationData();

const LocationTracker = () => {
  const { currentLocation, currentLocationStart, todaysLocations, locationBreakdown } = useLocationStore();

  const elapsedMin = Math.round((Date.now() - currentLocationStart.getTime()) / 60000);
  const pieData = Object.entries(locationBreakdown).filter(([, v]) => v > 0).map(([k, v]) => ({
    name: k, value: v, color: locationColors[k],
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">Location Tracker</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current */}
        <GlassCard glow="cyan" className="flex flex-col items-center text-center">
          <div className="text-4xl mb-3">{locationIcons[currentLocation]}</div>
          <p className="text-lg font-semibold capitalize">{currentLocation}</p>
          <div className="flex items-center gap-1 mt-2 text-muted-foreground text-sm">
            <Clock className="w-4 h-4" />
            <span className="mono">{elapsedMin}min</span>
          </div>
        </GlassCard>

        {/* Donut */}
        <GlassCard>
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Today's Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'hsl(224,60%,7%)', border: '1px solid hsl(223,30%,15%)', borderRadius: '8px', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {pieData.map(p => (
              <span key={p.name} className="text-xs text-muted-foreground flex items-center gap-1">
                {locationIcons[p.name]} <span className="capitalize">{p.name}</span> <span className="mono text-foreground">{Math.round(p.value / 60)}h</span>
              </span>
            ))}
          </div>
        </GlassCard>

        {/* Timeline */}
        <GlassCard>
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Timeline</h3>
          <div className="space-y-2">
            {todaysLocations.map((loc, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 p-2 rounded-lg bg-muted/30"
              >
                <span className="text-lg">{locationIcons[loc.location]}</span>
                <div className="flex-1">
                  <p className="text-sm capitalize font-medium">{loc.location}</p>
                  <p className="text-xs text-muted-foreground mono">
                    {loc.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    {loc.endTime ? ` — ${loc.endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ' — now'}
                  </p>
                </div>
                <span className="text-xs mono text-muted-foreground">{loc.durationMin}m</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Weekly */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Weekly Trends</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weeklyData}>
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 10, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: 'hsl(224,60%,7%)', border: '1px solid hsl(223,30%,15%)', borderRadius: '8px', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="work" stackId="a" fill={locationColors.work} />
            <Bar dataKey="home" stackId="a" fill={locationColors.home} />
            <Bar dataKey="gym" stackId="a" fill={locationColors.gym} />
            <Bar dataKey="social" stackId="a" fill={locationColors.social} />
            <Bar dataKey="spiritual" stackId="a" fill={locationColors.spiritual} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
};

export default LocationTracker;
