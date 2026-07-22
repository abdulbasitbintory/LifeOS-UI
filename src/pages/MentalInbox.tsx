import { useState } from 'react';
import { GlassCard } from '@/components/shared/GlassCard';
import { useMentalInboxStore, ThoughtCategory } from '@/stores/mentalInboxStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Lightbulb, CheckSquare, AlertCircle, FileText } from 'lucide-react';

const categoryConfig: Record<ThoughtCategory, { icon: typeof Lightbulb; color: string; bg: string }> = {
  idea: { icon: Lightbulb, color: 'text-amber', bg: 'bg-amber/10 border-amber/20' },
  task: { icon: CheckSquare, color: 'text-primary', bg: 'bg-primary/10 border-primary/20' },
  worry: { icon: AlertCircle, color: 'text-destructive', bg: 'bg-destructive/10 border-destructive/20' },
  note: { icon: FileText, color: 'text-violet', bg: 'bg-violet/10 border-violet/20' },
};

const MentalInbox = () => {
  const { thoughts, addThought, removeThought } = useMentalInboxStore();
  const [text, setText] = useState('');
  const [category, setCategory] = useState<ThoughtCategory>('idea');

  const handleAdd = () => {
    if (!text.trim()) return;
    addThought(text, category, 3);
    setText('');
  };

  const getDecayOpacity = (t: typeof thoughts[0]) => {
    const elapsed = (Date.now() - t.createdAt.getTime()) / 60000;
    return Math.max(0.3, 1 - elapsed / t.decayMinutes);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold">Mental Inbox</h1>

      {/* Quick Capture */}
      <GlassCard>
        <div className="flex gap-3">
          <Input
            placeholder="Capture a thought..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            className="bg-muted/50 border-border/50"
          />
          <div className="flex gap-1">
            {(Object.keys(categoryConfig) as ThoughtCategory[]).map(cat => {
              const cfg = categoryConfig[cat];
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`p-2 rounded-lg border transition-all ${
                    category === cat ? cfg.bg + ' border-current' : 'border-transparent hover:bg-muted/50'
                  }`}
                >
                  <cfg.icon className={`w-4 h-4 ${category === cat ? cfg.color : 'text-muted-foreground'}`} />
                </button>
              );
            })}
          </div>
          <Button onClick={handleAdd} size="icon" className="bg-primary hover:bg-primary/80">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </GlassCard>

      {/* Thought Bubbles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {thoughts.map((t) => {
            const cfg = categoryConfig[t.category];
            const opacity = getDecayOpacity(t);
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                style={{ filter: `blur(${(1 - opacity) * 2}px)` }}
              >
                <GlassCard hover className={`relative border ${cfg.bg}`}>
                  <button
                    onClick={() => removeThought(t.id)}
                    className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-2 mb-2">
                    <cfg.icon className={`w-4 h-4 ${cfg.color}`} />
                    <span className="text-xs capitalize text-muted-foreground">{t.category}</span>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: t.priority }).map((_, i) => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-foreground">{t.text}</p>
                  <p className="text-xs text-muted-foreground mt-2 mono">
                    {Math.round((Date.now() - t.createdAt.getTime()) / 60000)}min ago
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MentalInbox;
