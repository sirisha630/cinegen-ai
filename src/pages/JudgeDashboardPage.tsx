import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Gavel,
  FileText,
  TrendingUp,
  Award,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  resolveJudgeChartData,
  resolveJudgeEvaluations,
  resolveJudgeLeaderboard,
} from '@/lib/storyService';

const statusConfig = {
  scored: { label: 'Scored', icon: CheckCircle2, variant: 'success' as const, color: 'text-success-400' },
  pending: { label: 'Pending', icon: Clock, variant: 'warning' as const, color: 'text-warning-400' },
  disputed: { label: 'Disputed', icon: XCircle, variant: 'error' as const, color: 'text-error-400' },
};

export function JudgeDashboardPage() {
  const evaluations = useMemo(() => resolveJudgeEvaluations(), []);
  const chartData = useMemo(() => resolveJudgeChartData(), []);
  const leaderboard = useMemo(() => resolveJudgeLeaderboard(), []);

  const scored = evaluations.filter((e) => e.status === 'scored');
  const pending = evaluations.filter((e) => e.status === 'pending');
  const disputed = evaluations.filter((e) => e.status === 'disputed');

  const avgScore = scored.length > 0
    ? Math.round(scored.reduce((sum, e) => sum + e.score, 0) / scored.length)
    : 0;

  return (
    <AppShell title="Judge Dashboard" subtitle="Multi-panel evaluation and scoring">
      <PageHeader
        title="Judge Dashboard"
        subtitle="Track evaluations across the story catalog"
        icon={<Gavel className="h-6 w-6 text-brand-400" />}
      />

      {/* Top stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Total Evaluations', value: evaluations.length, icon: FileText, color: 'text-accent-400', bg: 'bg-accent-500/15' },
          { label: 'Avg. Score', value: avgScore, icon: TrendingUp, color: 'text-success-400', bg: 'bg-success-500/15' },
          { label: 'Pending', value: pending.length, icon: Clock, color: 'text-warning-400', bg: 'bg-warning-500/15' },
          { label: 'Disputed', value: disputed.length, icon: AlertCircle, color: 'text-error-400', bg: 'bg-error-500/15' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className="p-5">
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg} ring-1 ring-base-700/50`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-base-400">{stat.label}</p>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Chart + leaderboard */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Score comparison chart */}
        <Card className="p-6">
          <h3 className="mb-1 text-lg font-semibold text-white">Story Score Comparison</h3>
          <p className="mb-4 text-sm text-base-400">Overall scores across the catalog</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e30" vertical={false} />
              <XAxis dataKey="name" stroke="#6b6b80" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#6b6b80" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  background: '#11111c',
                  border: '1px solid #2a2a42',
                  borderRadius: '12px',
                  fontSize: '13px',
                }}
                cursor={{ fill: '#1e1e30' }}
              />
              <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.score >= 90 ? '#34d399' : entry.score >= 75 ? '#fbbf24' : '#ff6b62'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Leaderboard */}
        <Card className="p-6">
          <h3 className="mb-1 flex items-center gap-2 text-lg font-semibold text-white">
            <Award className="h-5 w-5 text-gold-400" />
            Story Leaderboard
          </h3>
          <p className="mb-4 text-sm text-base-400">Ranked by overall analysis score</p>
          <div className="space-y-3">
            {leaderboard.map((s, i) => {
              const score = s.score;
              const medal = i === 0 ? 'text-gold-400' : i === 1 ? 'text-base-300' : i === 2 ? 'text-brand-400' : 'text-base-500';
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-4 rounded-xl bg-base-800/40 p-3"
                >
                  <span className={`text-2xl font-bold ${medal}`}>{i + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">{s.title}</p>
                    <p className="text-xs text-base-500">{s.author}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-white">{score}</p>
                    <p className="text-xs text-base-500">/ 100</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Evaluations table */}
      <Card className="mt-6 overflow-hidden">
        <div className="border-b border-base-700/60 p-6">
          <h3 className="text-lg font-semibold text-white">All Evaluations</h3>
          <p className="text-sm text-base-400">Detailed judge feedback across stories</p>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full">
            <thead>
              <tr className="border-b border-base-700/60 text-left text-xs uppercase tracking-wider text-base-500">
                <th className="px-6 py-3 font-semibold">Story</th>
                <th className="px-6 py-3 font-semibold">Judge</th>
                <th className="px-6 py-3 font-semibold">Category</th>
                <th className="px-6 py-3 font-semibold">Score</th>
                <th className="hidden px-6 py-3 font-semibold lg:table-cell">Notes</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {evaluations.map((eval_, i) => {
                const status = statusConfig[eval_.status];
                const StatusIcon = status.icon;
                return (
                  <motion.tr
                    key={eval_.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b border-base-700/30 transition-colors hover:bg-base-800/40"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-white">{eval_.storyTitle}</p>
                      <p className="text-xs text-base-500">{eval_.date}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-base-300">{eval_.judgeName}</p>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="neutral">{eval_.category}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      {eval_.status === 'pending' ? (
                        <span className="text-sm text-base-500">—</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-white">{eval_.score}</span>
                          <span className="text-xs text-base-500">/{eval_.maxScore}</span>
                        </div>
                      )}
                    </td>
                    <td className="hidden px-6 py-4 lg:table-cell">
                      <p className="max-w-xs truncate text-sm text-base-400">{eval_.notes}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${status.color}`}>
                        <StatusIcon className="h-4 w-4" />
                        {status.label}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Disputed evaluations detail */}
      {disputed.length > 0 && (
        <Card className="mt-6 border-error-500/20 p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-error-400">
            <AlertCircle className="h-5 w-5" />
            Disputed Evaluations
          </h3>
          <div className="space-y-4">
            {disputed.map((eval_) => (
              <div key={eval_.id} className="rounded-xl border border-error-500/20 bg-error-500/5 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">{eval_.storyTitle}</p>
                    <p className="text-xs text-base-500">{eval_.judgeName} — {eval_.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-white">{eval_.score}</span>
                    <span className="text-xs text-base-500">/{eval_.maxScore}</span>
                  </div>
                </div>
                <p className="text-sm text-base-300">{eval_.notes}</p>
                <div className="mt-3">
                  <ProgressBar value={eval_.score} color="var(--color-error-500)" height={6} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </AppShell>
  );
}
