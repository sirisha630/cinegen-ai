import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ScanLine,
  LayoutGrid,
  Users,
  Gavel,
  Film,
  Upload,
  Play,
  Star,
  Zap,
  Check,
} from 'lucide-react';
import { useRef } from 'react';

export function LandingPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const features = [
    { icon: ScanLine, title: 'Deep Story Analysis', description: 'AI evaluates pacing, character depth, dialogue, plot coherence, and emotional impact with scene-level precision.' },
    { icon: LayoutGrid, title: 'Visual Storyboarding', description: 'Auto-sequence your narrative into cinematic frames with shot types, camera angles, and mood boards.' },
    { icon: Users, title: 'Character Extraction', description: 'Pull every character into rich profiles with arcs, relationships, personality traits, and screen time.' },
    { icon: Gavel, title: 'Judge Dashboard', description: 'Multi-panel evaluation system scores your stories across categories with detailed notes and verdicts.' },
    { icon: Film, title: 'Movie Preview', description: 'Assemble your analyzed story into a scene-by-scene cinematic preview with music and transitions.' },
    { icon: Upload, title: 'Story Upload', description: 'Paste or upload any manuscript. CineGen ingests, parses, and prepares it for the full pipeline in seconds.' },
  ];

  const steps = [
    { num: '01', title: 'Upload', description: 'Submit your story — any length, any genre.', to: '/upload' },
    { num: '02', title: 'Analyze', description: 'AI scores narrative, characters, and cinematic potential.', to: '/analysis' },
    { num: '03', title: 'Storyboard', description: 'Generate visual frames and character profiles.', to: '/storyboard' },
    { num: '04', title: 'Preview', description: 'Watch your story assembled as a cinematic sequence.', to: '/preview' },
  ];

  return (
    <div className="min-h-screen bg-base-950 text-white">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full glass-strong border-b border-base-700/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/30">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold">CineGen<span className="text-gradient-brand">AI</span></span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-base-300 hover:text-white transition-colors">Features</a>
            <a href="#workflow" className="text-sm text-base-300 hover:text-white transition-colors">Workflow</a>
            <a href="#showcase" className="text-sm text-base-300 hover:text-white transition-colors">Showcase</a>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold shadow-lg shadow-brand-500/25 transition-all hover:shadow-brand-500/40 hover:from-brand-400 hover:to-brand-500"
          >
            Enter Studio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <div className="absolute inset-0 bg-mesh" />
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-brand-500/20 blur-[120px]" />
          <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-accent-500/15 blur-[120px]" />
          <div className="absolute left-1/2 top-1/3 h-72 w-72 rounded-full bg-gold-400/10 blur-[100px]" />
        </motion.div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-base-700 bg-base-850/60 px-4 py-2 text-sm backdrop-blur-sm"
          >
            <Zap className="h-4 w-4 text-gold-400" />
            <span className="text-base-300">AI-Powered Story-to-Screen Pipeline</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Turn your stories into
            <br />
            <span className="text-gradient-brand">cinematic experiences</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-base-300 sm:text-xl"
          >
            CineGen AI analyzes your scripts, extracts characters, builds storyboards, and previews your story as a film — all from a single upload.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-7 py-3.5 text-base font-semibold shadow-xl shadow-brand-500/30 transition-all hover:shadow-brand-500/50 hover:from-brand-400 hover:to-brand-500"
            >
              Launch Dashboard
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/preview/s-001"
              className="inline-flex items-center gap-2 rounded-xl border border-base-700 bg-base-850/60 px-7 py-3.5 text-base font-semibold backdrop-blur-sm transition-all hover:bg-base-800 hover:ring-1 hover:ring-brand-500/30"
            >
              <Play className="h-5 w-5 text-brand-400" />
              Watch Demo Preview
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16 flex items-center justify-center gap-8 text-sm text-base-400"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {['from-brand-500 to-brand-700', 'from-accent-500 to-accent-600', 'from-gold-400 to-gold-500', 'from-success-500 to-success-400'].map((g, i) => (
                  <div key={i} className={`h-8 w-8 rounded-full bg-gradient-to-br ${g} ring-2 ring-base-950`} />
                ))}
              </div>
              <span>2,400+ creators</span>
            </div>
            <div className="hidden items-center gap-1.5 sm:flex">
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
              <span className="ml-1">4.9/5</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">Everything you need</span>
            <h2 className="mt-3 text-4xl font-bold lg:text-5xl">A complete story-to-screen toolkit</h2>
            <p className="mt-4 text-lg text-base-400">From the first upload to the final preview, every stage of the creative pipeline lives in one place.</p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group rounded-2xl border border-base-700/60 bg-base-850/50 p-6 backdrop-blur-sm transition-all hover:border-brand-500/30 hover:bg-base-800/50"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-600/5 ring-1 ring-brand-500/20 transition-all group-hover:from-brand-500/30 group-hover:ring-brand-500/40">
                    <Icon className="h-6 w-6 text-brand-400" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-base-400">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="relative py-24 lg:py-32">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-accent-400">How it works</span>
            <h2 className="mt-3 text-4xl font-bold lg:text-5xl">Four steps from script to screen</h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <Link to={step.to} className="group block rounded-2xl border border-base-700/60 bg-base-850/60 p-6 backdrop-blur-sm transition-all hover:border-brand-500/30 hover:bg-base-800/60">
                  <span className="text-gradient-brand text-4xl font-bold">{step.num}</span>
                  <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-base-400">{step.description}</p>
                </Link>
                {i < steps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-base-600 md:block">
                    <ArrowRight className="h-6 w-6" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section id="showcase" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-gold-400">From the catalog</span>
            <h2 className="mt-3 text-4xl font-bold lg:text-5xl">Stories already in the pipeline</h2>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { id: 's-001', title: 'The Last Signal', genre: 'Sci-Fi', score: 87, gradient: 'from-brand-600 via-base-800 to-accent-600' },
              { id: 's-003', title: 'Paper Moons', genre: 'Drama', score: 91, gradient: 'from-gold-400 via-base-800 to-brand-500' },
              { id: 's-002', title: 'Crimson Harbor', genre: 'Thriller', score: 79, gradient: 'from-error-500 via-base-800 to-brand-700' },
            ].map((story, i) => (
              <motion.div
                key={story.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link to={`/analysis/${story.id}`} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl">
                  <div className={`absolute inset-0 bg-gradient-to-br ${story.gradient}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-base-950 via-base-950/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <span className="mb-2 inline-flex w-fit items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm">
                      {story.genre}
                    </span>
                    <h3 className="text-2xl font-bold text-white">{story.title}</h3>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex items-center gap-1 rounded-lg bg-success-500/20 px-2 py-1 text-xs font-semibold text-success-400 ring-1 ring-success-500/30">
                        <Star className="h-3 w-3 fill-success-400" />
                        {story.score}
                      </div>
                      <span className="text-xs text-white/60">Analysis Score</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-brand-500/0 transition-colors group-hover:bg-brand-500/10" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-base-700/60 bg-gradient-to-br from-base-850 to-base-900 p-10 text-center lg:p-16"
          >
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-500/20 blur-[100px]" />
            <div className="relative">
              <h2 className="text-3xl font-bold lg:text-4xl">Ready to bring your story to life?</h2>
              <p className="mx-auto mt-4 max-w-xl text-base-400">Join thousands of creators using CineGen AI to transform their scripts into cinematic experiences.</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-7 py-3.5 text-base font-semibold shadow-xl shadow-brand-500/30 transition-all hover:shadow-brand-500/50 hover:from-brand-400 hover:to-brand-500"
                >
                  Start Free <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/upload"
                  className="inline-flex items-center gap-2 rounded-xl border border-base-700 bg-base-800/60 px-7 py-3.5 text-base font-semibold transition-all hover:bg-base-700"
                >
                  <Upload className="h-5 w-5" />
                  Upload a Story
                </Link>
              </div>
              <div className="mt-6 flex items-center justify-center gap-6 text-sm text-base-500">
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-success-400" /> No credit card</span>
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-success-400" /> Instant access</span>
                <span className="flex items-center gap-1.5"><Check className="h-4 w-4 text-success-400" /> Cancel anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-base-700/40 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold">CineGen<span className="text-gradient-brand">AI</span></span>
          </div>
          <p className="text-sm text-base-500">© 2026 CineGen AI. Crafted for storytellers.</p>
        </div>
      </footer>
    </div>
  );
}
