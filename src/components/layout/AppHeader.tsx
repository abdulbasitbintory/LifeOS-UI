import { useAuthStore } from '@/stores/authStore';
import { useFlowStore } from '@/stores/flowStore';
import { useLocationStore } from '@/stores/locationStore';
import { locationIcons } from '@/lib/mockData';
import { LogOut, User, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function AppHeader() {
  const { user, logout, switchRole } = useAuthStore();
  const { isInFlow } = useFlowStore();
  const { currentLocation } = useLocationStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 border-b border-border/50 bg-card/40 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Left: Status indicators */}
      <div className="flex items-center gap-4">
        {/* Flow status */}
        <div className="flex items-center gap-2">
          <div className={cn(
            'w-2.5 h-2.5 rounded-full',
            isInFlow ? 'bg-primary animate-pulse-ring glow-cyan' : 'bg-muted-foreground/30'
          )} />
          <span className="text-xs text-muted-foreground">
            {isInFlow ? 'In Flow' : 'Idle'}
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/50 text-xs">
          <span>{locationIcons[currentLocation]}</span>
          <span className="capitalize text-muted-foreground">{currentLocation}</span>
        </div>
      </div>

      {/* Right: Role & Profile */}
      <div className="flex items-center gap-3">
        {/* Role switcher */}
        <button
          onClick={() => switchRole(user?.role === 'admin' ? 'user' : 'admin')}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/50 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {user?.role === 'admin' ? <Shield className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
          <span className="capitalize">{user?.role}</span>
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-semibold">
          {user?.avatar}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
