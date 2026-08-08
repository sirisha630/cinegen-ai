import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  TrendingUp,
  LayoutGrid,
  Gavel,
  ArrowRight,
  Upload,
  ScanLine,
  Film,
  Users,
  Sparkles,
  Clock,
  Play,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StatCard } from '@/components/ui/StatCard';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  stories,
  dashboardStats,
  activityItems,
  scoreHistory,
  genreDistribution,
  analysisResults,
} from '@/data/mockData';

interface FeatureCardData {
  to: string;
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  iconBg: string;
  iconHover: string;
  cta: string;
}

const featureCards: FeatureCardData[] = [
  {
    to: '/upload',
    icon: Upload,
    title: 'Story Upload',
    description: 'Submit your screenplay or narrative — any length, any genre. Drag-and-drop or paste text to begin.',
    gradient: 'from-brand-500/15 to-brand-700/5',
    iconBg: 'from-brand-500 to-brand-700',
    iconHover: 'group-hover:shadow-brand-500/40',
    cta: 'Upload Story',
  },
  {
    to: '/analysis',
    icon: ScanLine,
    title: 'Story Analysis',
    description: 'AI evaluates narrative structure, pacing, character depth, and cinematic potential with dimensional scoring.',
    gradient: 'from-accent-500/15 to-accent-600/5',
    iconBg: 'from-accent-500 to-accent-600',
    iconHover: 'group-hover:shadow-accent-500/40',
    cta: 'Run Analysis',
  },
  {
    to: '/storyboard',
    icon: LayoutGrid,
    title: 'Storyboard',
    description: 'Generate visual frames for each scene. Arrange, refine, and sequence your story into a shot-by-shot board.',
    gradient: 'from-gold-400/15 to-gold-500/5',
    iconBg: 'from-gold-400 to-gold-500',
    iconHover: 'group-hover:shadow-gold-400/40',
    cta: 'Open Storyboard',
  },
  {
    to: '/characters',
    icon: Users,
    title: 'Characters',
    description: 'Build detailed character profiles with AI-extracted traits, arcs, relationships, and visual references.',
    gradient: 'from-success-500/15 to-success-600/5',
    iconBg: 'from-success-500 to-success-600',
    iconHover: 'group-hover:shadow-success-500/40',
    cta: 'View Characters',
  },
  {
    to: '/preview',
    icon: Film,
    title: 'Movie Preview',
    description: 'Watch your story assembled as a cinematic sequence with timed frames, transitions, and soundtrack.',
    gradient: 'from-brand-600/15 to-accent-600/5',
    iconBg: 'from-brand-600 to-accent-600',
    iconHover: 'group-hover:shadow-brand-600/40',
    cta: 'Preview Movie',
  },
  {
    to: '/judge',
    icon: Gavel,
    title: 'Judge Dashboard',
    description: 'Submit your work to the AI judge for green-light evaluation, budget tier assessment, and marketability scoring.',
    gradient: 'from-error-500/15 to-brand-600/5',
    iconBg: 'from-error-500 to-brand-600',
    iconHover: 'group-hover:shadow-error-500/40',
    cta: 'Go to Judge',
  },
];

const activityIcons = {
  upload: Upload,
  analysis: ScanLine,
  storyboard: LayoutGrid,
  judge: Gavel,
  preview: Film,
};

export function DashboardPage() {
  const topStories = [...stories]
    .filter((s) => analysisResults[s.id])
    .sort((a, b) => analysisResults[b.id].overallScore - analysisResults[a.id].overallScore)
    .slice(0, 3);

  const tagData = analysisResults['s-001']?.tagScores ?? [];

  return (
    <AppShell title="Dashboard" subtitle="Your story-to-screen overview">
      <PageHeader
        title="Dashboard"
        subtitle="Track your stories through the full CineGen pipeline"
        actions={
          <Link to="/upload">
            <Button>
              <Upload className="h-4 w-4" />
              New Story
            </Button>
          </Link>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i} />
        ))}
      </div>

      {/* Feature Cards */}
      <div className="mt-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 ring-1 ring-brand-500/20">
            <Sparkles className="h-4 w-4 text-brand-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Pipeline Tools</h2>
            <p className="text-sm text-base-500">Jump into any stage of your story-to-screen workflow</p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card className={`relative overflow-hidden p-6`}>
                  {/* Gradient wash */}
                  <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-60`} />
                  {/* Hover glow line */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${card.iconBg} shadow-lg ${card.iconHover} transition-shadow duration-300`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <span className="rounded-full bg-base-800/80 px-3 py-1 text-xs font-medium text-base-400 ring-1 ring-base-700/50">
                        Step {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white">{card.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-base-400">{card.description}</p>
                    </div>

                    <Link to={card.to} className="mt-auto">
                      <Button variant="secondary" size="sm" className="w-full group/btn">
                        {card.icon === Film ? <Play className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                        {card.cta}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Charts row */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Score Trend */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Analysis Score Trend</h3>
              <p className="text-sm text-base-400">Average story quality over time</p>
            </div>
            <Badge variant="success">
              <TrendingUp className="h-3 w-3" />
              +15 pts
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={scoreHistory}>
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f8392e" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#f8392e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e30" vertical={false} />
              <XAxis dataKey="month" stroke="#6b6b80" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b6b80" fontSize={12} tickLine={false} axisLine={false} domain={[60, 100]} />
              <Tooltip
                contentStyle={{
                  background: '#11111c',
                  border: '1px solid #2a2a42',
                  borderRadius: '12px',
                  fontSize: '13px',
                }}
                labelStyle={{ color: '#e7e7ee' }}
                itemStyle={{ color: '#e7e7ee' }}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="#f8392e"
                strokeWidth={2}
                fill="url(#scoreGradient)"
                dot={{ fill: '#f8392e', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Genre Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-white">Genre Distribution</h3>
          <p className="text-sm text-base-400">Your catalog by genre</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={genreDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
              >
                {genreDistribution.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#11111c',
                  border: '1px solid #2a2a42',
                  borderRadius: '12px',
                  fontSize: '13px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {genreDistribution.map((g) => (
              <div key={g.name} className="flex items-center gap-2 text-sm">
                <span className="h-3 w-3 rounded-full" style={{ background: g.color }} />
                <span className="text-base-300">{g.name}</span>
                <span className="text-base-500">{g.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Tag Scores + Activity */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Tag Scores */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="mb-1 text-lg font-semibold text-white">Top Story — Tag Breakdown</h3>
          <p className="mb-4 text-sm text-base-400">The Last Signal — dimensional scores</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={tagData} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e30" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} stroke="#6b6b80" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="tag" stroke="#6b6b80" fontSize={12} tickLine={false} axisLine={false} width={100} />
              <Tooltip
                contentStyle={{
                  background: '#11111c',
                  border: '1px solid #2a2a42',
                  borderRadius: '12px',
                  fontSize: '13px',
                }}
                cursor={{ fill: '#1e1e30' }}
              />
              <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                {tagData.map((_, i) => (
                  <Cell key={i} fill={i % 2 === 0 ? '#f8392e' : '#fbbf24'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Activity Feed */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">Recent Activity</h3>
          <div className="space-y-4">
            {activityItems.map((item, i) => {
              const Icon = activityIcons[item.type];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex gap-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-base-800 ring-1 ring-base-700/50">
                    <Icon className="h-4 w-4 text-brand-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="truncate text-xs text-base-400">{item.description}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-base-500">
                      <Clock className="h-3 w-3" />
                      {item.timestamp}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Top Stories */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400/10 ring-1 ring-gold-400/20">
              <BookOpen className="h-4 w-4 text-gold-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Top Performing Stories</h3>
          </div>
          <Link to="/analysis" className="text-sm text-brand-400 hover:text-brand-300">View all</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {topStories.map((story, i) => {
            const score = analysisResults[story.id]?.overallScore ?? 0;
            return (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link to={`/analysis/${story.id}`}>
                  <Card hover className="overflow-hidden">
                    <div className={`relative aspect-[3/2] bg-gradient-to-br ${story.coverGradient}`}>
                      <div className="absolute inset-0 bg-gradient-to-t from-base-900 to-transparent" />
                      <div className="absolute right-3 top-3 rounded-lg bg-black/40 px-2 py-1 text-xs font-bold text-gold-400 backdrop-blur-sm">
                        {score}/100
                      </div>
                      <div className="absolute bottom-3 left-3 right-3">
                        <Badge variant="neutral" className="mb-1.5">{story.genre}</Badge>
                        <p className="truncate text-sm font-bold text-white">{story.title}</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="mb-2 flex items-center gap-2 text-xs text-base-500">
                        <Sparkles className="h-3 w-3" />
                        {story.author}
                      </div>
                      <ProgressBar value={score} color="#34d399" height={6} />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
