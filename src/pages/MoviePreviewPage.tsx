import { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Maximize,
  Music,
  ArrowRight,
  Clock,
  Sparkles,
  Repeat,
  MessageCircle,
  Clapperboard,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import {
  getDefaultStoryId,
  getPreviewStoryOptions,
  resolveCharacters,
  resolveMoviePreviewScenes,
  resolveStory,
} from '@/lib/storyService';

export function MoviePreviewPage() {
  const { storyId } = useParams();
  const storyOptions = useMemo(() => getPreviewStoryOptions(), []);
  const [selectedStory, setSelectedStory] = useState(() =>
    getDefaultStoryId(storyId, storyOptions),
  );
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const story = resolveStory(selectedStory);
  const scenes = resolveMoviePreviewScenes(selectedStory);
  const scene = scenes[currentScene];
  const totalDuration = scenes.reduce((sum, s) => sum + s.duration, 0);
  const storyChars = resolveCharacters(selectedStory);

  // Auto-advance scenes
  useEffect(() => {
    if (isPlaying && scene) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            if (currentScene < scenes.length - 1) {
              setCurrentScene((s) => s + 1);
              return 0;
            } else {
              setIsPlaying(false);
              return 100;
            }
          }
          return prev + 100 / (scene.duration * 10);
        });
      }, 100);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, currentScene, scene, scenes.length]);

  // Reset progress on scene change
  useEffect(() => {
    setProgress(0);
  }, [currentScene]);

  const handlePlayPause = () => {
    if (currentScene === scenes.length - 1 && progress >= 100) {
      setCurrentScene(0);
      setProgress(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handlePrev = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1);
    }
  };

  const handleNext = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1);
    }
  };

  const handleSceneClick = (index: number) => {
    setCurrentScene(index);
    setIsPlaying(false);
  };

  return (
    <AppShell title="Movie Preview" subtitle="Cinematic scene assembly">
      <PageHeader
        title="Movie Preview"
        subtitle="Watch your story assembled as a cinematic sequence"
        icon={<Film className="h-6 w-6 text-brand-400" />}
      />

      {/* Story selector */}
      <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar">
        {storyOptions.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              setSelectedStory(s.id);
              setCurrentScene(0);
              setProgress(0);
              setIsPlaying(false);
            }}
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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Player */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            {/* Animated cinematic screen */}
            <div className={`relative aspect-video overflow-hidden bg-gradient-to-br ${scene?.gradient || 'from-base-800 to-base-900'}`}>
              <AnimatePresence mode="wait">
                {scene && (
                  <motion.div
                    key={scene.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0"
                  >
                    {/* Moving cinematic layers */}
                    <motion.div
                      className="absolute -inset-24 bg-gradient-to-r from-white/5 via-transparent to-white/10"
                      animate={{ x: ['-18%', '18%'] }}
                      transition={{ duration: Math.max(5, scene.duration * 0.55), repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                    />
                    <motion.div
                      className="absolute -left-20 top-1/4 h-40 w-40 rounded-full bg-white/10 blur-3xl"
                      animate={{ x: [0, 420], y: [0, -30, 20, 0], opacity: [0.12, 0.28, 0.16, 0.12] }}
                      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                      className="absolute right-[-10%] top-[-20%] h-56 w-56 rounded-full bg-brand-400/10 blur-3xl"
                      animate={{ scale: [1, 1.25, 1], rotate: [0, 20, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    {/* Parallax "environment" cards — makes the preview feel animated without a video API */}
                    <motion.div
                      className="absolute inset-x-[8%] bottom-[18%] h-[24%] rounded-[30%] border border-white/10 bg-black/10"
                      animate={{ x: [-8, 8, -8], scaleX: [1, 1.03, 1] }}
                      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                      className="absolute left-[18%] top-[24%] h-2 w-2 rounded-full bg-white/70"
                      animate={{ x: [0, 90, 30, 0], y: [0, 35, -10, 0], opacity: [0.2, 1, 0.35, 0.2] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                      className="absolute left-[65%] top-[30%] h-1.5 w-1.5 rounded-full bg-gold-400/80"
                      animate={{ x: [0, -70, -20, 0], y: [0, 20, 55, 0], opacity: [0.1, 0.8, 0.2, 0.1] }}
                      transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                    />

                    {/* Camera movement simulation */}
                    <motion.div
                      className="absolute inset-0"
                      animate={{
                        scale: [1, 1.035, 1],
                        x: scene.cameraMotion?.includes('tracking') ? [-5, 5, -5] : [0, 0],
                        rotate: scene.cameraMotion?.includes('handheld') ? [-0.4, 0.4, -0.2, 0] : [0, 0],
                      }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-base-950/90 via-base-950/10 to-black/20" />

                    {/* Scene metadata */}
                    <span className="absolute right-6 top-6 z-10 text-7xl font-bold text-white/5">
                      {String(scene.order).padStart(2, '0')}
                    </span>

                    <div className="absolute left-5 top-5 z-20 flex flex-wrap gap-2">
                      <Badge variant="brand">
                        <Clapperboard className="mr-1 h-3 w-3" />
                        Scene {scene.order} of {scenes.length}
                      </Badge>
                      {scene.cameraMotion && (
                        <span className="rounded-full bg-black/35 px-3 py-1 text-[11px] text-white/70 backdrop-blur-sm">
                          {scene.cameraMotion}
                        </span>
                      )}
                    </div>

                    {/* Main animated scene card */}
                    <motion.div
                      initial={{ opacity: 0, y: 24, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.15, duration: 0.55 }}
                      className="absolute inset-0 z-10 flex flex-col items-center justify-center px-8 pb-20 text-center"
                    >
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <h2 className="mb-3 text-3xl font-bold text-white drop-shadow-2xl lg:text-4xl">
                          {scene.title}
                        </h2>
                      </motion.div>

                      <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/75 lg:text-base">
                        {scene.description}
                      </p>

                      {scene.animation && (
                        <div className="mt-4 rounded-full border border-white/10 bg-black/25 px-4 py-1.5 text-xs text-white/65 backdrop-blur-sm">
                          <span className="text-gold-400">Animation:</span> {scene.animation}
                        </div>
                      )}
                    </motion.div>

                    {/* Dialogue subtitle — displayed together with the animation */}
                    <AnimatePresence mode="wait">
                      {scene.dialogue && (
                        <motion.div
                          key={`${scene.id}-dialogue`}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 12 }}
                          transition={{ delay: 0.5, duration: 0.4 }}
                          className="absolute bottom-7 left-1/2 z-30 w-[88%] max-w-3xl -translate-x-1/2"
                        >
                          <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-black/65 px-5 py-3 backdrop-blur-md shadow-2xl">
                            <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                            <p className="text-sm font-medium leading-relaxed text-white lg:text-base">
                              “{scene.dialogue}”
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Animation/effects indicator */}
                    {isPlaying && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute bottom-6 left-6 z-30 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 text-xs text-white/75 backdrop-blur-sm"
                      >
                        <span className="h-2 w-2 rounded-full bg-success-400 shadow-[0_0_10px_currentColor]" />
                        Cinematic animation playing
                      </motion.div>
                    )}

                    {/* Music indicator */}
                    {isPlaying && !muted && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute bottom-6 right-6 z-30 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 backdrop-blur-sm"
                      >
                        <Music className="h-3.5 w-3.5 text-gold-400" />
                        <span className="text-xs text-white/80">{scene.music}</span>
                        <div className="ml-1 flex gap-0.5">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              animate={{ height: [4, 10, 4] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                              className="w-0.5 rounded-full bg-gold-400"
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 z-40 h-1 bg-black/40">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-500 to-gold-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between border-t border-base-700/60 p-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  disabled={currentScene === 0}
                  className="rounded-lg p-2 text-base-300 transition-colors hover:bg-base-800 hover:text-white disabled:opacity-30"
                >
                  <SkipBack className="h-5 w-5" />
                </button>
                <button
                  onClick={handlePlayPause}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-brand-500/40"
                >
                  {isPlaying ? <Pause className="h-5 w-5 fill-white" /> : <Play className="h-5 w-5 fill-white" />}
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentScene === scenes.length - 1}
                  className="rounded-lg p-2 text-base-300 transition-colors hover:bg-base-800 hover:text-white disabled:opacity-30"
                >
                  <SkipForward className="h-5 w-5" />
                </button>
              </div>

              <div className="hidden items-center gap-3 text-sm text-base-400 sm:flex">
                <Clock className="h-4 w-4" />
                <span>
                  {String(Math.floor((currentScene + 1) * 15 / 60)).padStart(2, '0')}:
                  {String(Math.floor((currentScene + 1) * 15 % 60)).padStart(2, '0')}
                </span>
                <span className="text-base-600">/</span>
                <span>
                  {String(Math.floor(totalDuration / 60)).padStart(2, '0')}:
                  {String(totalDuration % 60).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMuted(!muted)}
                  className="rounded-lg p-2 text-base-300 transition-colors hover:bg-base-800 hover:text-white"
                >
                  {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>
                <button className="rounded-lg p-2 text-base-300 transition-colors hover:bg-base-800 hover:text-white">
                  <Maximize className="h-5 w-5" />
                </button>
              </div>
            </div>
          </Card>

          {/* Scene details */}
          {scene && (
            <Card className="mt-4 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="brand">Scene {scene.order}</Badge>
                <Badge variant="gold">
                  <Clock className="h-3 w-3" />
                  {scene.duration}s
                </Badge>
                <Badge variant="accent">{scene.transition}</Badge>
              </div>
              <h3 className="mt-3 text-xl font-bold text-white">{scene.title}</h3>
              <p className="mt-1 text-sm text-base-400">{scene.description}</p>
              <div className="mt-3 flex items-center gap-2 text-sm text-base-400">
                <Music className="h-4 w-4 text-gold-400" />
                <span>{scene.music}</span>
              </div>
              {scene.dialogue && (
                <div className="mt-3 flex items-start gap-2 rounded-xl bg-base-800/60 p-3 text-sm text-base-200">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  <span><span className="text-base-500">Dialogue:</span> “{scene.dialogue}”</span>
                </div>
              )}
              {scene.animation && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl bg-base-800/50 p-3">
                    <p className="text-[11px] uppercase tracking-wider text-base-500">Animation</p>
                    <p className="mt-1 text-sm text-base-300">{scene.animation}</p>
                  </div>
                  <div className="rounded-xl bg-base-800/50 p-3">
                    <p className="text-[11px] uppercase tracking-wider text-base-500">Visual Effect</p>
                    <p className="mt-1 text-sm text-base-300">{scene.visualEffect}</p>
                  </div>
                </div>
              )}
            </Card>
          )}
        </div>

        {/* Scene list + info */}
        <div className="space-y-6">
          {/* Scene timeline */}
          <Card className="p-5">
            <h3 className="mb-3 text-base font-semibold text-white">Scene Timeline</h3>
            <div className="space-y-2">
              {scenes.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => handleSceneClick(i)}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition-all ${
                    i === currentScene
                      ? 'bg-brand-500/15 ring-1 ring-brand-500/30'
                      : 'hover:bg-base-800/50'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      i === currentScene
                        ? 'bg-brand-500 text-white'
                        : 'bg-base-700/50 text-base-400'
                    }`}
                  >
                    {s.order}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className={`truncate text-sm font-medium ${i === currentScene ? 'text-white' : 'text-base-300'}`}>
                      {s.title}
                    </p>
                    <p className="text-xs text-base-500">{s.duration}s</p>
                  </div>
                  {i === currentScene && isPlaying && (
                    <div className="flex gap-0.5">
                      {[0, 1, 2].map((j) => (
                        <motion.div
                          key={j}
                          animate={{ height: [3, 8, 3] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: j * 0.12 }}
                          className="w-0.5 rounded-full bg-brand-400"
                        />
                      ))}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </Card>

          {/* Story info */}
          <Card className="p-5">
            <h3 className="mb-3 text-base font-semibold text-white">Story Info</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-base-500">Title: </span>
                <span className="text-white">{story.title}</span>
              </div>
              <div>
                <span className="text-base-500">Author: </span>
                <span className="text-white">{story.author}</span>
              </div>
              <div>
                <span className="text-base-500">Genre: </span>
                <Badge variant="brand">{story.genre}</Badge>
              </div>
              <div>
                <span className="text-base-500">Scenes: </span>
                <span className="text-white">{scenes.length}</span>
              </div>
              <div>
                <span className="text-base-500">Runtime: </span>
                <span className="text-white">{totalDuration}s</span>
              </div>
              <div>
                <span className="text-base-500">Characters: </span>
                <span className="text-white">{storyChars.length}</span>
              </div>
            </div>
          </Card>

          {/* Export CTA */}
          <Card className="bg-gradient-to-br from-brand-500/10 to-gold-400/5 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-gold-400" />
              <h3 className="text-base font-semibold text-white">Export Preview</h3>
            </div>
            <p className="mb-4 text-sm text-base-400">Export this preview as a storyboard PDF or share with collaborators.</p>
            <Button className="w-full">
              <Repeat className="h-4 w-4" />
              Replay from Start
            </Button>
          </Card>
        </div>
      </div>

      {/* Bottom CTA */}
      <Card className="mt-6 p-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h3 className="text-lg font-semibold text-white">Want to refine the story?</h3>
            <p className="text-sm text-base-400">Go back to analysis or explore characters in depth</p>
          </div>
          <div className="flex gap-2">
            <Link to={`/analysis/${story.id}`}>
              <Button variant="secondary">
                <Sparkles className="h-4 w-4" />
                Re-analyze
              </Button>
            </Link>
            <Link to={`/characters/${story.id}`}>
              <Button>
                <ArrowRight className="h-4 w-4" />
                View Characters
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </AppShell>
  );
}
