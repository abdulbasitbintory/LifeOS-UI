import { useLocation } from 'react-router-dom';
import { NavLink } from '@/components/NavLink';
import {
  LayoutDashboard, Timer, Shuffle, Zap, Brain, MapPin, Scale, Settings, Shield,
  ChevronLeft, ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/stores/authStore';
import { useState } from 'react';
import ChatBot from 'react-chatbotify';

const navItems = [
  { title: 'Dashboard', url: '/', icon: LayoutDashboard },
  { title: 'Flow State', url: '/flow', icon: Timer },
  { title: 'Context Auditor', url: '/context', icon: Shuffle },
  { title: 'Energy Planner', url: '/energy', icon: Zap },
  { title: 'Mental Inbox', url: '/inbox', icon: Brain },
  { title: 'Location', url: '/location', icon: MapPin },
  { title: 'Life Balance', url: '/balance', icon: Scale },
  { title: 'Settings', url: '/settings', icon: Settings },
  { title: 'Chat Bot', url: '/chatbot', icon: ChatBot },
];

const adminItems = [
  { title: 'Admin Panel', url: '/admin', icon: Shield },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useAuthStore();
  const location = useLocation();

  const items = user?.role === 'admin' ? [...navItems, ...adminItems] : navItems;

  return (
    <aside
      className={cn(
        'h-screen sticky top-0 flex flex-col border-r border-border/50 bg-sidebar transition-all duration-300',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border/50">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
          LA
        </div>
        {!collapsed && (
          <span className="font-semibold text-foreground text-sm tracking-tight">Life Analytics</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const isActive = location.pathname === item.url;
          return (
            <NavLink
              key={item.url}
              to={item.url}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
                'text-muted-foreground hover:text-foreground hover:bg-muted/50',
                isActive && 'bg-primary/10 text-primary font-medium'
              )}
            >
              <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'text-primary')} />
              {!collapsed && <span>{item.title}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-12 border-t border-border/50 text-muted-foreground hover:text-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
