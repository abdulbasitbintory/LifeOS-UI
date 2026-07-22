import { GlassCard } from '@/components/shared/GlassCard';
import { useFlowStore } from '@/stores/flowStore';
import { Button } from '@/components/ui/button';
import { Timer, Play, Square, Flame, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const FlowState = () => {
  const { isInFlow, todaysSessions, focusHeatmap, deepWorkStreak, timeToFlowMin, startFlow, stopFlow } = useFlowStore();

  const heatmapData = focusHeatmap.map((val, i) => ({
    hour: `${i.toString().padStart(2, '0')}`,
    focus: val,
  }));

  const totalFlowMin = todaysSessions.reduce((a, s) => a + s.durationMin, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">Flow State Chronometer</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Flow Control */}
        <GlassCard glow={isInFlow ? 'cyan' : 'none'} className="flex flex-col items-center justify-center text-center lg:col-span-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={isInFlow ? 'active' : 'idle'}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="mb-6"
            >
              <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center mx-auto ${
                isInFlow ? 'border-primary animate-pulse-ring' : 'border-border'
              }`}>
                <Timer className={`w-12 h-12 ${isInFlow ? 'text-primary' : 'text-muted-foreground'}`} />
              </div>
            </motion.div>
          </AnimatePresence>

          <p className="text-lg font-semibold mb-2">{isInFlow ? 'Deep Work Active' : 'Ready to Focus'}</p>
          <p className="text-xs text-muted-foreground mb-6">Time-to-Flow: {timeToFlowMin}min</p>

          <Button
            onClick={isInFlow ? stopFlow : startFlow}
            className={isInFlow ? 'bg-destructive hover:bg-destructive/80' : 'bg-primary hover:bg-primary/80'}
            size="lg"
          >
            {isInFlow ? <><Square className="w-4 h-4 mr-2" /> Stop Session</> : <><Play className="w-4 h-4 mr-2" /> Start Flow</>}
          </Button>
        </GlassCard>

        {/* Stats */}
        <div className="space-y-4">
          <GlassCard hover className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center"><Flame className="w-5 h-5 text-amber" /></div>
            <div><p className="text-2xl font-bold mono">{deepWorkStreak}</p><p className="text-xs text-muted-foreground">Day Streak</p></div>
          </GlassCard>
          <GlassCard hover className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center"><Zap className="w-5 h-5 text-primary" /></div>
            <div><p className="text-2xl font-bold mono">{totalFlowMin}m</p><p className="text-xs text-muted-foreground">Total Flow Today</p></div>
          </GlassCard>
          <GlassCard hover className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-violet/10 flex items-center justify-center"><Timer className="w-5 h-5 text-violet" /></div>
            <div><p className="text-2xl font-bold mono">{todaysSessions.length}</p><p className="text-xs text-muted-foreground">Sessions Today</p></div>
          </GlassCard>
        </div>

        {/* Focus Heatmap */}
        <GlassCard>
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Focus Heatmap</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={heatmapData}>
              <XAxis dataKey="hour" tick={{ fontSize: 9, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize: 9, fill: 'hsl(215,20%,55%)' }} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: 'hsl(224,60%,7%)', border: '1px solid hsl(223,30%,15%)', borderRadius: '8px', fontSize: 12 }} />
              <Bar dataKey="focus" radius={[4, 4, 0, 0]}>
                {heatmapData.map((entry, i) => (
                  <Cell key={i} fill={entry.focus > 70 ? 'hsl(190,95%,55%)' : entry.focus > 40 ? 'hsl(270,76%,60%)' : 'hsl(223,30%,20%)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Session History */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Session History</h3>
        <div className="space-y-2">
          {todaysSessions.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm">{s.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="mono">{s.durationMin}min</span>
                <span>Depth: <span className="text-primary">{s.depthScore}</span></span>
                <span>Interruptions: {s.interruptions}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default FlowState;
