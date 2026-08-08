import { Menu, Search, Bell, Sparkles } from 'lucide-react';

interface TopBarProps {
  onMenuClick: () => void;
  title: string;
  subtitle?: string;
}

export function TopBar({ onMenuClick, title, subtitle }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center gap-4 border-b border-base-700/60 glass-strong px-4 lg:px-8">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-base-400 hover:bg-base-800 hover:text-white lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-xl font-bold text-white lg:text-2xl">{title}</h1>
        {subtitle && <p className="truncate text-sm text-base-500">{subtitle}</p>}
      </div>

      <div className="hidden items-center gap-2 rounded-xl border border-base-700 bg-base-800/50 px-3 py-2 md:flex">
        <Search className="h-4 w-4 text-base-500" />
        <input
          type="text"
          placeholder="Search stories, characters..."
          className="w-48 bg-transparent text-sm text-white placeholder:text-base-500 focus:outline-none"
        />
      </div>

      <button className="relative rounded-lg p-2 text-base-400 hover:bg-base-800 hover:text-white">
        <Bell className="h-5 w-5" />
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-500" />
      </button>

      <div className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500/10 to-gold-400/10 px-3 py-2 ring-1 ring-brand-500/20">
        <Sparkles className="h-4 w-4 text-gold-400" />
        <span className="text-sm font-medium text-white">Pro</span>
      </div>
    </header>
  );
}
