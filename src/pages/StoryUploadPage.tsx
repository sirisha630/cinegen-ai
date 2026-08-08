import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  FileText,
  Sparkles,
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Type,
  Tag,
  User,
  Wand2,
  X,
  FileUp,
  Loader2,
  Clock,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { stories } from '@/data/mockData';
import { saveUploadedStory } from '@/lib/storyService';
import type { Genre } from '@/types';

const genres: Genre[] = ['Action', 'Drama', 'Thriller', 'Sci-Fi', 'Romance', 'Horror', 'Comedy', 'Mystery'];

const sampleText = `The radio crackled to life at 3:47 AM, station time. Kael had been staring at the same dial for six years, and in that time he had learned to hear silence the way a musician hears music — in layers, in texture, in the spaces between.

But this was not silence.

A pattern emerged from the static, faint but deliberate. Three short pulses. Three long. Three short. SOS. Ancient, human, and impossible.

Kael leaned forward. His fingers found the recording switch without looking. Outside the porthole, the dying star pulsed red, as if answering back.`;

const ACCEPTED_TYPES = ['.txt', '.md'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

interface UploadedFile {
  name: string;
  size: number;
  content: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function StoryUploadPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState<Genre>('Drama');
  const [logline, setLogline] = useState('');
  const [content, setContent] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragDepth, setDragDepth] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const canProceedStep1 = title.trim() && author.trim();
  const canProceedStep2 = genre && logline.trim();
  const canSubmit = content.trim().length > 50;

  const processFile = useCallback((file: File) => {
    setUploadError(null);

    const ext = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!ACCEPTED_TYPES.includes(ext)) {
      setUploadError('Only .txt and .md files are supported.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setUploadError('File too large. Maximum size is 10 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setUploadedFile({ name: file.name, size: file.size, content: text });
      setContent(text);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2500);
    };
    reader.onerror = () => setUploadError('Could not read the file. Please try again.');
    reader.readAsText(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragDepth(0);
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragDepth((d) => d + 1);
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragDepth((d) => {
      const next = d - 1;
      if (next <= 0) setIsDragging(false);
      return next;
    });
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const clearFile = () => {
    setUploadedFile(null);
    setContent('');
    setUploadError(null);
  };
  const handleAnalyze = () => {
    setUploading(true);

    saveUploadedStory({ title, author, genre, logline, content });

    setTimeout(() => {
      navigate('/analysis/uploaded-story');
    }, 2000);
  };

  return (
    <AppShell title="Story Upload" subtitle="Submit a new story to the CineGen pipeline">
      <PageHeader
        title="Upload a Story"
        subtitle="Three steps to bring your story into the studio"
        icon={<Upload className="h-6 w-6 text-brand-400" />}
      />

      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-2">
        {[
          { num: 1, label: 'Details', icon: Type },
          { num: 2, label: 'Genre & Logline', icon: Tag },
          { num: 3, label: 'Manuscript', icon: FileText },
        ].map((s, i) => {
          const Icon = s.icon;
          const isActive = step === s.num;
          const isDone = step > s.num;
          return (
            <div key={s.num} className="flex flex-1 items-center gap-2">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                    isDone
                      ? 'bg-success-500/20 text-success-400 ring-1 ring-success-500/30'
                      : isActive
                      ? 'bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/30'
                      : 'bg-base-800 text-base-500 ring-1 ring-base-700/50'
                  }`}
                >
                  {isDone ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <span className={`hidden text-sm font-medium sm:block ${isActive || isDone ? 'text-white' : 'text-base-500'}`}>
                  {s.label}
                </span>
              </div>
              {i < 2 && (
                <div className={`h-px flex-1 ${isDone ? 'bg-success-500/30' : 'bg-base-700/50'}`} />
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Details */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="mx-auto max-w-2xl p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">Story Details</h3>
                <p className="text-sm text-base-400">Tell us about your story</p>
              </div>
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-base-300">Story Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="The Last Signal"
                    className="w-full rounded-xl border border-base-700 bg-base-800/50 px-4 py-3 text-white placeholder:text-base-500 focus:border-brand-500/50 focus:outline-none focus:ring-1 focus:ring-brand-500/30"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-base-300">Author Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-base-500" />
                    <input
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="Maya Chen"
                      className="w-full rounded-xl border border-base-700 bg-base-800/50 py-3 pl-11 pr-4 text-white placeholder:text-base-500 focus:border-brand-500/50 focus:outline-none focus:ring-1 focus:ring-brand-500/30"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <Button onClick={() => setStep(2)} disabled={!canProceedStep1}>
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Step 2: Genre & Logline */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="mx-auto max-w-2xl p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">Genre & Logline</h3>
                <p className="text-sm text-base-400">Classify your story and capture its essence</p>
              </div>
              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-base-300">Genre</label>
                  <div className="flex flex-wrap gap-2">
                    {genres.map((g) => (
                      <button
                        key={g}
                        onClick={() => setGenre(g)}
                        className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                          genre === g
                            ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/25'
                            : 'bg-base-800 text-base-300 ring-1 ring-base-700/50 hover:bg-base-700 hover:text-white'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-base-300">Logline</label>
                  <textarea
                    value={logline}
                    onChange={(e) => setLogline(e.target.value)}
                    placeholder="A lone radio operator on a dying space station must decode a transmission that could save humanity — or end it."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-base-700 bg-base-800/50 px-4 py-3 text-white placeholder:text-base-500 focus:border-brand-500/50 focus:outline-none focus:ring-1 focus:ring-brand-500/30"
                  />
                  <p className="mt-1 text-xs text-base-500">{logline.length}/250 characters</p>
                </div>
              </div>
              <div className="mt-8 flex justify-between">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                <Button onClick={() => setStep(3)} disabled={!canProceedStep2}>
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Step 3: Manuscript */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card className="mx-auto max-w-3xl p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Upload Your Manuscript</h3>
                  <p className="text-sm text-base-400">Drag and drop a file, or paste your text below</p>
                </div>
                <Badge variant="accent">{wordCount.toLocaleString()} words</Badge>
              </div>

              {/* Drag & Drop Zone */}
              <div
                onDrop={handleDrop}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
    className={`relative overflow-hidden rounded-2xl border-2 border-dashed p-8 transition-all duration-300 ${
                  isDragging
                    ? 'border-brand-500 bg-brand-500/10 scale-[1.01]'
                    : 'border-base-600 bg-base-800/30 hover:border-base-500'
                }`}
              >
                {/* Animated glow when dragging */}
                <AnimatePresence>
                  {isDragging && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/10 via-transparent to-accent-500/10"
                    />
                  )}
                </AnimatePresence>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,text/plain,text/markdown"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                <div className="relative flex flex-col items-center text-center">
                  <motion.div
                    animate={isDragging ? { scale: 1.15, y: -4 } : { scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-colors ${
                      isDragging
                        ? 'bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-500/40'
                        : 'bg-base-700/60'
                    }`}
                  >
                    <FileUp className={`h-8 w-8 ${isDragging ? 'text-white' : 'text-base-400'}`} />
                  </motion.div>

                  <p className="mt-4 text-base font-semibold text-white">
                    {isDragging ? 'Drop your file to upload' : 'Drag and drop your manuscript'}
                  </p>
                  <p className="mt-1 text-sm text-base-400">
                    or{' '}
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="font-medium text-brand-400 underline-offset-2 hover:text-brand-300 hover:underline"
                    >
                      browse files
                    </button>
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    {ACCEPTED_TYPES.map((t) => (
                      <span key={t} className="rounded-md bg-base-700/60 px-2 py-0.5 text-xs font-medium text-base-400 ring-1 ring-base-600/50">
                        {t}
                      </span>
                    ))}
                    <span className="text-xs text-base-500">Max 10 MB</span>
                  </div>
                </div>
              </div>

              {/* Error message */}
              <AnimatePresence>
                {uploadError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 flex items-center gap-2 rounded-xl bg-error-500/10 px-4 py-2.5 text-sm text-error-400 ring-1 ring-error-500/20"
                  >
                    <X className="h-4 w-4 shrink-0" />
                    {uploadError}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Uploaded file card with success animation */}
              <AnimatePresence>
                {uploadedFile && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    className="mt-4"
                  >
                    <div className="relative flex items-center gap-3 overflow-hidden rounded-xl border border-success-500/30 bg-success-500/10 p-4">
                      {/* Success sweep animation */}
                      <AnimatePresence>
                        {showSuccess && (
                          <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: '100%' }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.2, ease: 'easeInOut' }}
                            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-success-500/15 to-transparent"
                          />
                        )}
                      </AnimatePresence>

                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-success-500 to-success-600 shadow-lg shadow-success-500/20">
                        <AnimatePresence mode="wait">
                          {showSuccess ? (
                            <motion.div
                              key="check"
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0 }}
                              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                            >
                              <CheckCircle2 className="h-6 w-6 text-white" />
                            </motion.div>
                          ) : (
                            <motion.div key="file" exit={{ scale: 0 }}>
                              <FileText className="h-5 w-5 text-white" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="relative min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-semibold text-white">{uploadedFile.name}</p>
                          <Badge variant="success" className="shrink-0">
                            <Check className="h-3 w-3" />
                            Uploaded
                          </Badge>
                        </div>
                        <p className="mt-0.5 text-xs text-base-400">
                          {formatFileSize(uploadedFile.size)} · {uploadedFile.content.trim().split(/\s+/).length.toLocaleString()} words
                        </p>
                      </div>

                      <button
                        onClick={clearFile}
                        className="relative rounded-lg p-1.5 text-base-400 transition-colors hover:bg-base-700/60 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sample text button */}
              {!uploadedFile && (
                <button
                  onClick={() => {
                    setContent(sampleText);
                    setUploadedFile({ name: 'sample-story.txt', size: sampleText.length, content: sampleText });
                    setShowSuccess(true);
                    setTimeout(() => setShowSuccess(false), 2500);
                  }}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gold-400/30 bg-gold-400/5 py-3 text-sm font-medium text-gold-300 transition-all hover:border-gold-400/50 hover:bg-gold-400/10"
                >
                  <Wand2 className="h-4 w-4" />
                  Load Sample Story
                </button>
              )}

              {/* Textarea */}
              <textarea
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (uploadedFile) setUploadedFile(null);
                }}
                placeholder="Or paste your story here..."
                rows={10}
                className="mt-4 w-full resize-none rounded-xl border border-base-700 bg-base-800/50 px-4 py-3 font-mono text-sm leading-relaxed text-white placeholder:text-base-500 focus:border-brand-500/50 focus:outline-none focus:ring-1 focus:ring-brand-500/30"
              />

              {/* Analyzing animation */}
              <AnimatePresence>
                {uploading && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 overflow-hidden"
                  >
                    <div className="rounded-xl bg-base-800/60 p-4 ring-1 ring-brand-500/20">
                      <div className="mb-3 flex items-center gap-2 text-sm text-white">
                        <Loader2 className="h-4 w-4 animate-spin text-brand-400" />
                        <span className="font-medium">Analyzing your story</span>
                        <span className="text-base-500">— extracting narrative structure, characters, and cinematic potential...</span>
                      </div>
                      <ProgressBar value={100} color="var(--color-brand-500)" height={6} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex justify-between">
                <Button variant="ghost" onClick={() => setStep(2)} disabled={uploading}>
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                <Button onClick={handleAnalyze} disabled={!canSubmit || uploading}>
                  {uploading ? (
                    <>Analyzing...</>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Analyze Story
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recent uploads */}
      <div className="mt-10">
        <div className="mb-4 flex items-center gap-2">
          <Clock className="h-5 w-5 text-base-400" />
          <h3 className="text-lg font-semibold text-white">Recently Uploaded</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stories.slice(0, 3).map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card hover className="overflow-hidden" onClick={() => navigate(`/analysis/${story.id}`)}>
                <div className={`relative aspect-[16/8] bg-gradient-to-br ${story.coverGradient}`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-base-900 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <Badge variant="neutral" className="mb-1">{story.genre}</Badge>
                    <p className="truncate text-sm font-bold text-white">{story.title}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="text-xs text-base-400">{story.wordCount.toLocaleString()} words</span>
                  <span className="text-xs text-base-500">{story.createdAt}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
