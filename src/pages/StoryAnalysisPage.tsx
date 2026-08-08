import { useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ScanLine,
  Clock,
  Layers,
  ThumbsUp,
  AlertTriangle,
  ArrowRight,
  Film,
  LayoutGrid,
  Users,
  Quote,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ScoreRing } from '@/components/ui/ScoreRing';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  getAnalysisStoryOptions,
  getDefaultStoryId,
  resolveAnalysis,
  resolveStory,
} from '@/lib/storyService';

export function StoryAnalysisPage() {
  const { storyId } = useParams();
  const navigate = useNavigate();

  const storyOptions = useMemo(() => getAnalysisStoryOptions(), []);
  const [selectedStory, setSelectedStory] = useState(() =>
    getDefaultStoryId(storyId, storyOptions),
  );

  const story = resolveStory(selectedStory);
  const analysis = resolveAnalysis(selectedStory);

  const radarData = analysis
    ? [
        { metric: 'Pacing', value: analysis.pacing },
        { metric: 'Characters', value: analysis.characterDepth },
        { metric: 'Dialogue', value: analysis.dialogueQuality },
        { metric: 'Plot', value: analysis.plotCoherence },
        { metric: 'Emotion', value: analysis.emotionalImpact },
        { metric: 'Originality', value: analysis.originality },
      ]
    : [];

  const scoreColor = (score: number) =>
    score >= 90 ? '#34d399' : score >= 75 ? '#fbbf24' : '#ff6b62';

  return (
    <AppShell title="Story Analysis" subtitle="AI-powered narrative evaluation">
      <PageHeader
        title="Story Analysis"
        subtitle="Deep evaluation of narrative quality and cinematic potential"
        icon={<ScanLine className="h-6 w-6 text-brand-400" />}
        actions={
          analysis && (
            <div className="flex gap-2">
              <Link to={`/storyboard/${story.id}`}>
                <Button variant="secondary" size="sm">
                  <LayoutGrid className="h-4 w-4" />
                  Storyboard
                </Button>
              </Link>
              <Link to={`/characters/${story.id}`}>
                <Button variant="secondary" size="sm">
                  <Users className="h-4 w-4" />
                  Characters
                </Button>
              </Link>
              <Link to={`/preview/${story.id}`}>
                <Button size="sm">
                  <Film className="h-4 w-4" />
                  Preview
                </Button>
              </Link>
            </div>
          )
        }
      />

      {/* Story selector */}
      <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar">
        {storyOptions.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedStory(s.id)}
            className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              s.id === story.id
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/20'
                : 'bg-base-800 text-base-300 ring-1 ring-base-700/50 hover:text-white'
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      {analysis ? (
        <motion.div
          key={story.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Hero card */}
          <Card className="mb-6 overflow-hidden">
            <div className={`relative h-40 bg-gradient-to-br ${story.coverGradient}`}>
              <div className="absolute inset-0 bg-gradient-to-t from-base-850 via-base-850/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <Badge variant="brand">{story.genre}</Badge>
                    <Badge variant="neutral">{analysis.structure}</Badge>
                    <Badge variant="gold">
                      <Clock className="h-3 w-3" />
                      {analysis.estimatedRuntime} min
                    </Badge>
                  </div>
                  <h2 className="text-3xl font-bold text-white">{story.title}</h2>
                  <p className="mt-1 text-sm text-base-400">by {story.author}</p>
                </div>
                <div className="hidden sm:block">
                  <ScoreRing score={analysis.overallScore} label="Overall" size={100} />
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-base leading-relaxed text-base-300">{story.synopsis}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {analysis.themes.map((theme) => (
                  <Badge key={theme} variant="accent">{theme}</Badge>
                ))}
              </div>
            </div>
          </Card>

          {/* Score grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: 'Pacing', value: analysis.pacing },
              { label: 'Characters', value: analysis.characterDepth },
              { label: 'Dialogue', value: analysis.dialogueQuality },
              { label: 'Plot', value: analysis.plotCoherence },
              { label: 'Emotion', value: analysis.emotionalImpact },
              { label: 'Originality', value: analysis.originality },
            ].map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-4 text-center">
                  <p className="text-3xl font-bold" style={{ color: scoreColor(metric.value) }}>
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-base-400">{metric.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Radar + Sentiment */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="p-6">
              <h3 className="mb-1 text-lg font-semibold text-white">Dimensional Radar</h3>
              <p className="mb-4 text-sm text-base-400">Multi-axis quality profile</p>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#2a2a42" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: '#9b9bb0', fontSize: 12 }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={{ fill: '#6b6b80', fontSize: 10 }} stroke="#2a2a42" />
                  <Radar dataKey="value" stroke="#f8392e" fill="#f8392e" fillOpacity={0.3} strokeWidth={2} />
                  <Tooltip
                    contentStyle={{
                      background: '#11111c',
                      border: '1px solid #2a2a42',
                      borderRadius: '12px',
                      fontSize: '13px',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="mb-1 text-lg font-semibold text-white">Sentiment Timeline</h3>
              <p className="mb-4 text-sm text-base-400">Emotional arc across scenes</p>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={analysis.sentimentTimeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e1e30" />
                  <XAxis dataKey="scene" stroke="#6b6b80" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b6b80" fontSize={11} tickLine={false} axisLine={false} domain={[-60, 70]} />
                  <ReferenceLine y={0} stroke="#2a2a42" />
                  <Tooltip
                    contentStyle={{
                      background: '#11111c',
                      border: '1px solid #2a2a42',
                      borderRadius: '12px',
                      fontSize: '13px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="sentiment"
                    stroke="#fbbf24"
                    strokeWidth={2}
                    dot={{ fill: '#fbbf24', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Key Scenes */}
          <Card className="mt-6 p-6">
            <h3 className="mb-1 flex items-center gap-2 text-lg font-semibold text-white">
              <Layers className="h-5 w-5 text-brand-400" />
              Key Scene Significance
            </h3>
            <p className="mb-4 text-sm text-base-400">Most impactful scenes ranked by narrative weight</p>
            <div className="space-y-4">
              {analysis.keyScenes.map((scene, i) => (
                <motion.div
                  key={scene.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <ProgressBar
                    value={scene.significance}
                    color={scoreColor(scene.significance)}
                    label={scene.title}
                    height={10}
                  >
                    <span className="text-sm font-semibold text-white">{scene.significance}%</span>
                  </ProgressBar>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Verdict + Strengths/Weaknesses */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card className="p-6 lg:col-span-2">
              <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-white">
                <Sparkles className="h-5 w-5 text-gold-400" />
                AI Verdict
              </h3>
              <div className="rounded-xl border border-base-700/50 bg-base-800/40 p-5">
                <Quote className="mb-2 h-5 w-5 text-brand-400" />
                <p className="text-base leading-relaxed text-base-200">{analysis.verdict}</p>
              </div>
              <div className="mt-4">
                <p className="mb-2 text-sm text-base-400">Tone: <span className="text-white">{analysis.tone}</span></p>
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-success-400">
                  <ThumbsUp className="h-4 w-4" />
                  Strengths
                </h3>
                <ul className="space-y-2">
                  {analysis.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-base-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success-400" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-warning-400">
                  <AlertTriangle className="h-4 w-4" />
                  Weaknesses
                </h3>
                <ul className="space-y-2">
                  {analysis.weaknesses.map((w, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-base-300">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning-400" />
                      {w}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>

          {/* Next steps CTA */}
          <Card className="mt-6 p-6">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div>
                <h3 className="text-lg font-semibold text-white">Ready for the next stage?</h3>
                <p className="text-sm text-base-400">Generate a visual storyboard from this analysis</p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => navigate(`/characters/${story.id}`)}>
                  <Users className="h-4 w-4" />
                  Characters
                </Button>
                <Button onClick={() => navigate(`/storyboard/${story.id}`)}>
                  <LayoutGrid className="h-4 w-4" />
                  Build Storyboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      ) : (
        <Card className="p-12 text-center">
          <ScanLine className="mx-auto mb-4 h-12 w-12 text-base-600" />
          <h3 className="text-lg font-semibold text-white">Analysis in progress</h3>
          <p className="mt-1 text-sm text-base-400">This story is still being evaluated. Check back soon.</p>
        </Card>
      )}
    </AppShell>
  );
}
