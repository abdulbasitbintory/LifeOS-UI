import { GlassCard } from '@/components/shared/GlassCard';
import { generateContextSwitchData } from '@/lib/mockData';
import { Shuffle, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const switchData = generateContextSwitchData();
const mentalTaxScore = 34;

const frictionColors: Record<string, string> = {
  low: 'bg-green-500/20 text-green-400 border-green-500/30',
  medium: 'bg-amber/20 text-amber border-amber/30',
  high: 'bg-destructive/20 text-destructive border-destructive/30',
};

const ContextAuditor = () => {
  const activeContexts = ['Life Analytics', 'Email', 'Slack'];

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">Context-Switch Auditor</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mental Tax */}
        <GlassCard glow={mentalTaxScore > 50 ? 'amber' : 'none'} className="flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 rounded-full border-4 border-amber flex items-center justify-center mb-4">
            <span className="text-3xl font-bold mono text-amber">{mentalTaxScore}</span>
          </div>
          <p className="text-sm font-medium">Mental Tax Score</p>
          <p className="text-xs text-muted-foreground mt-1">Moderate cognitive load</p>
        </GlassCard>

        {/* Active Contexts */}
        <GlassCard>
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Active Contexts</h3>
          <div className="flex flex-wrap gap-3">
            {activeContexts.map((ctx, i) => (
              <motion.div
                key={ctx}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary"
              >
                {ctx}
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Alerts */}
        <GlassCard>
          <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">High Friction Alerts</h3>
          <div className="space-y-2">
            {switchData.filter(s => s.friction === 'high').map((s, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-destructive/10 text-xs">
                <AlertTriangle className="w-4 h-4 text-destructive" />
                <span>{s.time} — {s.project}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Switch Timeline */}
      <GlassCard>
        <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Switch Timeline</h3>
        <div className="space-y-2">
          {switchData.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center justify-between p-3 rounded-lg border ${frictionColors[s.friction]}`}
            >
              <div className="flex items-center gap-3">
                <Shuffle className="w-4 h-4" />
                <span className="text-sm font-medium">{s.project}</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="mono">{s.time}</span>
                <span className="capitalize px-2 py-0.5 rounded-full bg-current/10">{s.friction}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default ContextAuditor;
