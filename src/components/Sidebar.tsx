import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Upload,
  ScanLine,
  LayoutGrid,
  Users,
  Gavel,
  Film,
  Sparkles,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
}

const navItems: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/upload', label: 'Story Upload', icon: Upload },
  { to: '/analysis', label: 'Story Analysis', icon: ScanLine },
  { to: '/storyboard', label: 'Storyboard', icon: LayoutGrid },
  { to: '/characters', label: 'Characters', icon: Users },
  { to: '/judge', label: 'Judge Dashboard', icon: Gavel },
  { to: '/preview', label: 'Movie Preview', icon: Film },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-base-700/60 bg-base-900/95 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-20 items-center justify-between border-b border-base-700/60 px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/30">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">CineGen</span>
              <span className="ml-1 text-lg font-bold text-gradient-brand">AI</span>
            </div>
          </Link>
          <button onClick={onClose} className="text-base-400 hover:text-white lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-thin px-4 py-6">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-base-500">
            Workspace
          </p>
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={cn(
                  'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-white'
                    : 'text-base-400 hover:bg-base-800/60 hover:text-white'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-500/20 to-brand-600/5 ring-1 ring-brand-500/30"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon
                  className={cn(
                    'relative h-5 w-5 shrink-0 transition-colors',
                    isActive ? 'text-brand-400' : 'text-base-500 group-hover:text-base-300'
                  )}
                />
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-base-700/60 p-4">
          <div className="rounded-2xl bg-gradient-to-br from-base-800 to-base-850 p-4 ring-1 ring-base-700/50">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-accent-600 text-sm font-bold text-white">
                MC
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">Maya Chen</p>
                <p className="truncate text-xs text-base-500">Studio Creator</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
