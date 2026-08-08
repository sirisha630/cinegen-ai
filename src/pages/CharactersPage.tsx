import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Film,
  LayoutGrid,
  X,
  MessageSquare,
  Clock,
  Heart,
  Sparkles,
  UserCircle,
  ArrowRight,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProgressBar } from '@/components/ui/ProgressBar';
import {
  getCharactersStoryOptions,
  getDefaultStoryId,
  resolveCharacters,
  resolveStory,
} from '@/lib/storyService';
import type { Character } from '@/types';

export function CharactersPage() {
  const { storyId } = useParams();
  const storyOptions = useMemo(() => getCharactersStoryOptions(), []);
  const [selectedStory, setSelectedStory] = useState(() =>
    getDefaultStoryId(storyId, storyOptions),
  );
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);

  const story = resolveStory(selectedStory);
  const chars = resolveCharacters(selectedStory);

  return (
    <AppShell title="Characters" subtitle="Extracted character profiles and arcs">
      <PageHeader
        title="Characters"
        subtitle="AI-extracted character profiles, relationships, and arcs"
        icon={<Users className="h-6 w-6 text-brand-400" />}
        actions={
          <div className="flex gap-2">
            <Link to={`/storyboard/${story.id}`}>
              <Button variant="secondary" size="sm">
                <LayoutGrid className="h-4 w-4" />
                Storyboard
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

      {/* Character cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {chars.map((char, i) => (
          <motion.div
            key={char.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card hover className="overflow-hidden" onClick={() => setSelectedChar(char)}>
              {/* Character visual */}
              <div className={`relative aspect-[4/3] bg-gradient-to-br ${char.gradient}`}>
                <div className="absolute inset-0 flex items-center justify-center">
  <div className="relative h-32 w-24">
    {/* head */}
    <div className="absolute left-1/2 top-2 h-14 w-14 -translate-x-1/2 rounded-full border-2 border-white/30 bg-orange-200">
      <div className="absolute left-2 top-1 h-5 w-10 rounded-t-full bg-slate-900" />
      <div className="absolute left-3 top-7 h-1.5 w-1.5 rounded-full bg-slate-900" />
      <div className="absolute right-3 top-7 h-1.5 w-1.5 rounded-full bg-slate-900" />
      <div className="absolute left-5 top-10 h-1 w-4 rounded-full bg-red-700/70" />
    </div>

    {/* body */}
    <div className="absolute left-1/2 top-16 h-14 w-12 -translate-x-1/2 rounded-xl bg-brand-500/80" />

    {/* legs */}
    <div className="absolute bottom-0 left-7 h-10 w-3 rounded-full bg-slate-800" />
    <div className="absolute bottom-0 right-7 h-10 w-3 rounded-full bg-slate-800" />
  </div>
</div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <Badge variant="brand" className="mb-2">{char.role}</Badge>
                  <h3 className="text-xl font-bold text-white">{char.name}</h3>
                </div>
                <div className="absolute right-3 top-3 rounded-lg bg-black/40 px-2.5 py-1 text-xs font-bold text-gold-400 backdrop-blur-sm">
                  {char.significance}
                </div>
              </div>

              {/* Character info */}
              <div className="p-5">
                <p className="line-clamp-2 text-sm text-base-400">{char.description}</p>

                <div className="mt-4">
                  <ProgressBar
                    value={char.significance}
                    color="var(--color-brand-500)"
                    height={6}
                    label="Significance"
                  >
                    <span className="text-xs font-semibold text-white">{char.significance}%</span>
                  </ProgressBar>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {char.personalityTraits.slice(0, 3).map((trait) => (
                    <Badge key={trait} variant="neutral">{trait}</Badge>
                  ))}
                  {char.personalityTraits.length > 3 && (
                    <Badge variant="neutral">+{char.personalityTraits.length - 3}</Badge>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-4 text-xs text-base-500">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-3 w-3" />
                    {char.dialogueLines} lines
                  </span>
                  {char.screenTime > 0 && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {char.screenTime}% screen
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Character detail modal */}
      <AnimatePresence>
        {selectedChar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedChar(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-base-700 bg-base-850"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedChar(null)}
                className="absolute right-4 top-4 z-10 rounded-lg bg-black/40 p-2 text-white backdrop-blur-sm hover:bg-black/60"
              >
                <X className="h-5 w-5" />
              </button>

              <div className={`relative h-40 bg-gradient-to-br ${selectedChar.gradient}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-base-850 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <Badge variant="brand" className="mb-2">{selectedChar.role}</Badge>
                  <h2 className="text-3xl font-bold text-white">{selectedChar.name}</h2>
                </div>
              </div>

              <div className="max-h-[60vh] overflow-y-auto scrollbar-thin p-6">
                {/* Description */}
                <div className="mb-5">
                  <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-base-500">Description</h4>
                  <p className="text-sm leading-relaxed text-base-200">{selectedChar.description}</p>
                </div>

                {/* Arc */}
                <div className="mb-5 rounded-xl border-l-2 border-gold-400 bg-base-800/50 p-4">
                  <h4 className="mb-1 flex items-center gap-2 text-sm font-semibold text-gold-400">
                    <Sparkles className="h-4 w-4" />
                    Character Arc
                  </h4>
                  <p className="text-sm leading-relaxed text-base-200">{selectedChar.arc}</p>
                </div>

                {/* Appearance */}
                <div className="mb-5">
                  <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-base-500">Appearance</h4>
                  <p className="text-sm leading-relaxed text-base-300">{selectedChar.appearance}</p>
                </div>

                {/* Personality */}
                <div className="mb-5">
                  <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-base-500">Personality Traits</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedChar.personalityTraits.map((trait) => (
                      <Badge key={trait} variant="accent">{trait}</Badge>
                    ))}
                  </div>
                </div>

                {/* Relationships */}
                <div className="mb-5">
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-base-500">
                    <Heart className="h-4 w-4 text-brand-400" />
                    Relationships
                  </h4>
                  <div className="space-y-2">
                    {selectedChar.relationships.map((rel) => (
                      <div key={rel.name} className="flex items-center gap-3 rounded-xl bg-base-800/50 p-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-base-600 to-base-700 text-xs font-bold text-white">
                          {rel.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{rel.name}</p>
                          <p className="text-xs text-base-400">{rel.relation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-base-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-white">{selectedChar.significance}</p>
                    <p className="text-xs text-base-500">Significance</p>
                  </div>
                  <div className="rounded-xl bg-base-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-white">{selectedChar.dialogueLines}</p>
                    <p className="text-xs text-base-500">Dialogue Lines</p>
                  </div>
                  <div className="rounded-xl bg-base-800/50 p-3 text-center">
                    <p className="text-2xl font-bold text-white">{selectedChar.screenTime}%</p>
                    <p className="text-xs text-base-500">Screen Time</p>
                  </div>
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
            <h3 className="text-lg font-semibold text-white">Characters ready for the screen</h3>
            <p className="text-sm text-base-400">Preview how these characters come together in the final cut</p>
          </div>
          <Link to={`/preview/${story.id}`}>
            <Button>
              <Film className="h-4 w-4" />
              Generate Preview
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </Card>
    </AppShell>
  );
}
