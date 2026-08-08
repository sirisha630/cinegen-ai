import { useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid,
  Film,
  Users,
  Camera,
  Clock,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Plus,
  ArrowRight,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import {
  getDefaultStoryId,
  getStoryboardStoryOptions,
  resolveStory,
  resolveStoryboardFrames,
} from '@/lib/storyService';
import type { StoryboardFrame } from '@/types';

const moodColors: Record<string, string> = {
  Isolated: 'text-accent-400',
  Desolate: 'text-base-400',
  Discovery: 'text-accent-400',
  Panic: 'text-error-400',
  Revelation: 'text-gold-400',
  Bittersweet: 'text-brand-400',
  Ominous: 'text-base-400',
  Dread: 'text-error-400',
  Recognition: 'text-warning-400',
  Tense: 'text-brand-400',
};

export function StoryboardPage() {
  const { storyId } = useParams();
  const navigate = useNavigate();
  const storyOptions = useMemo(() => getStoryboardStoryOptions(), []);
  const [selectedStory, setSelectedStory] = useState(() =>
    getDefaultStoryId(storyId, storyOptions),
  );
  const [selectedFrame, setSelectedFrame] = useState<StoryboardFrame | null>(null);
  const [frameIndex, setFrameIndex] = useState(0);

  const story = resolveStory(selectedStory);
  const frames = resolveStoryboardFrames(selectedStory);

  const openFrame = (frame: StoryboardFrame, index: number) => {
    setSelectedFrame(frame);
    setFrameIndex(index);
  };

  const nextFrame = () => {
    if (frameIndex < frames.length - 1) {
      setFrameIndex(frameIndex + 1);
      setSelectedFrame(frames[frameIndex + 1]);
    }
  };

  const prevFrame = () => {
    if (frameIndex > 0) {
      setFrameIndex(frameIndex - 1);
      setSelectedFrame(frames[frameIndex - 1]);
    }
  };

  const totalDuration = frames.reduce((sum, f) => sum + f.duration, 0);

  return (
    <AppShell title="Storyboard" subtitle="Visual scene sequencing">
      <PageHeader
        title="Storyboard"
        subtitle="Cinematic frame-by-frame scene breakdown"
        icon={<LayoutGrid className="h-6 w-6 text-brand-400" />}
        actions={
          <div className="flex gap-2">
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

      {/* Summary bar */}
      <Card className="mb-6 p-5">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/15 ring-1 ring-brand-500/20">
              <LayoutGrid className="h-5 w-5 text-brand-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{frames.length}</p>
              <p className="text-xs text-base-400">Total Frames</p>
            </div>
          </div>
          <div className="h-10 w-px bg-base-700/50" />
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400/15 ring-1 ring-gold-400/20">
              <Clock className="h-5 w-5 text-gold-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{totalDuration}s</p>
              <p className="text-xs text-base-400">Total Duration</p>
            </div>
          </div>
          <div className="h-10 w-px bg-base-700/50" />
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 ring-1 ring-accent-500/20">
              <Camera className="h-5 w-5 text-accent-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {new Set(frames.map((f) => f.shotType)).size}
              </p>
              <p className="text-xs text-base-400">Shot Types</p>
            </div>
          </div>
          <div className="ml-auto">
            <Button variant="secondary" size="sm">
              <Plus className="h-4 w-4" />
              Add Frame
            </Button>
          </div>
        </div>
      </Card>

      {/* Frames grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {frames.map((frame, i) => (
          <motion.div
            key={frame.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card hover className="group overflow-hidden" onClick={() => openFrame(frame, i)}>
              {/* Frame visual */}
              <div className={`relative aspect-video bg-gradient-to-br ${frame.gradient}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-base-900/80 to-transparent" />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/50 text-xs font-bold text-white backdrop-blur-sm">
                    {frame.sceneNumber}
                  </span>
                  <Badge variant="neutral" className="backdrop-blur-sm">{frame.shotType}</Badge>
                </div>
                <div className="absolute right-3 top-3 rounded-lg bg-black/40 px-2 py-1 text-xs text-white backdrop-blur-sm">
                  {frame.duration}s
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-lg font-bold text-white">{frame.title}</p>
                  <p className={`text-xs ${moodColors[frame.mood] || 'text-base-400'}`}>{frame.mood}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <Play className="h-5 w-5 fill-white text-white" />
                  </div>
                </div>
              </div>
              {/* Frame details */}
              <div className="p-4">
                <p className="line-clamp-2 text-sm text-base-400">{frame.description}</p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-base-500">{frame.cameraAngle}</span>
                  <span className="flex items-center gap-1 text-base-500">
                    <Camera className="h-3 w-3" />
                    {frame.shotType}
                  </span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        {/* Add new frame card */}
        <button className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-base-700 bg-base-850/30 text-base-500 transition-all hover:border-brand-500/40 hover:bg-base-800/40 hover:text-brand-400">
          <Plus className="h-8 w-8" />
          <span className="text-sm font-medium">Add New Frame</span>
        </button>
      </div>

      {/* Frame detail modal */}
      <AnimatePresence>
        {selectedFrame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedFrame(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-base-700 bg-base-850"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedFrame(null)}
                className="absolute right-4 top-4 z-10 rounded-lg bg-black/40 p-2 text-white backdrop-blur-sm hover:bg-black/60"
              >
                <X className="h-5 w-5" />
              </button>

              <div className={`relative aspect-video bg-gradient-to-br ${selectedFrame.gradient}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-base-850 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/50 text-sm font-bold text-white backdrop-blur-sm">
                      {selectedFrame.sceneNumber}
                    </span>
                    <Badge variant="brand">{selectedFrame.shotType}</Badge>
                    <Badge variant="gold">{selectedFrame.cameraAngle}</Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{selectedFrame.title}</h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-base leading-relaxed text-base-200">{selectedFrame.description}</p>

                {selectedFrame.dialogue && (
                  <div className="mt-4 rounded-xl border-l-2 border-brand-500 bg-base-800/50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">Dialogue</p>
                    <p className="mt-1 text-base italic text-base-200">"{selectedFrame.dialogue}"</p>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-4 text-sm">
                  <div>
                    <span className="text-base-500">Mood: </span>
                    <span className={moodColors[selectedFrame.mood] || 'text-white'}>{selectedFrame.mood}</span>
                  </div>
                  <div>
                    <span className="text-base-500">Duration: </span>
                    <span className="text-white">{selectedFrame.duration}s</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <Button variant="ghost" onClick={prevFrame} disabled={frameIndex === 0}>
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <span className="text-sm text-base-500">
                    Frame {frameIndex + 1} of {frames.length}
                  </span>
                  <Button variant="ghost" onClick={nextFrame} disabled={frameIndex === frames.length - 1}>
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <Card className="mt-8 p-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h3 className="text-lg font-semibold text-white">Assemble the full preview</h3>
            <p className="text-sm text-base-400">Combine all frames into a cinematic movie preview</p>
          </div>
          <Button onClick={() => navigate(`/preview/${story.id}`)}>
            <Film className="h-4 w-4" />
            Generate Movie Preview
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </AppShell>
  );
}
