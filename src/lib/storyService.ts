import nlp from 'compromise';
import type {
  AnalysisResult,
  Character,
  Genre,
  JudgeEvaluation,
  MoviePreviewScene,
  Story,
  StoryboardFrame,
} from '@/types';
import { analysisResults, characters, judgeEvaluations, moviePreviewScenes, stories, storyboardFrames } from '@/data/mockData';

export const UPLOADED_STORY_ID = 'uploaded-story';
const STORAGE_KEY = 'uploadedStory';

export interface UploadedStory {
  id: typeof UPLOADED_STORY_ID;
  title: string;
  author: string;
  genre: Genre;
  logline: string;
  content: string;
  uploadedAt: string;
}

const COVER_GRADIENTS = [
  'from-brand-600 via-base-800 to-accent-600',
  'from-purple-600 via-base-800 to-blue-600',
  'from-gold-400 via-base-800 to-brand-500',
  'from-accent-600 via-base-800 to-base-700',
];

const FRAME_GRADIENTS = [
  'from-base-700 to-base-900',
  'from-brand-700 to-base-900',
  'from-accent-600 to-base-850',
  'from-error-500 to-base-900',
  'from-gold-400 to-base-850',
  'from-brand-500 via-gold-400 to-base-900',
];

const SHOT_TYPES = ['Wide', 'Medium', 'CU', 'ECU', 'Tracking', 'Medium-Wide', 'Over-the-shoulder'];
const CAMERA_ANGLES = ['Eye-level', 'High angle', 'Low angle', 'Profile', 'Overhead'];
const MOODS = ['Isolated', 'Discovery', 'Tense', 'Revelation', 'Bittersweet', 'Ominous', 'Dread', 'Panning'];
const MUSIC_OPTIONS = [
  'Ambient drone, low pulse',
  'Strings, slow crescendo',
  'Electronic pulse builds',
  'Silence, then heartbeat percussion',
  'Solo piano, fragile melody',
  'Full orchestra, bittersweet resolution',
];
const TRANSITIONS = ['Hard cut to black', 'Cross-dissolve', 'Match cut', 'Whip pan', 'Slow fade in', 'Fade to white'];

const PERSONALITY_POOL = [
  ['Reserved', 'Methodical', 'Brave'],
  ['Warm', 'Analytical', 'Hopeful'],
  ['Guarded', 'Perceptive', 'Stubborn'],
  ['Impulsive', 'Creative', 'Defensive'],
  ['Authoritative', 'Pragmatic', 'Tormented'],
];

const ROLES = ['Protagonist', 'Co-Protagonist', 'Supporting', 'Antagonist', 'Supporting'];

export function getUploadedStory(): UploadedStory | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UploadedStory;
    if (!parsed?.content || !parsed?.title) return null;
    return { ...parsed, id: UPLOADED_STORY_ID };
  } catch {
    return null;
  }
}

export function saveUploadedStory(story: Omit<UploadedStory, 'id' | 'uploadedAt'>): UploadedStory {
  const uploaded: UploadedStory = {
    ...story,
    id: UPLOADED_STORY_ID,
    uploadedAt: new Date().toISOString().split('T')[0],
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(uploaded));
  return uploaded;
}

export function hasUploadedStory(): boolean {
  return getUploadedStory() !== null;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, Math.round(value)));
}

function countWords(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

export function splitParagraphs(content: string): string[] {
  return content
    .split(/\n\s*\n|\r\n\s*\r\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 0);
}

function extractDialogue(text: string): string | undefined {
  const match = text.match(/"([^"]+)"/);
  return match?.[1];
}

function uniqueWords(text: string): number {
  const words = text.toLowerCase().match(/\b[a-z']+\b/g) ?? [];
  return new Set(words).size;
}

export function extractPersonNames(content: string, author?: string): string[] {
  const doc = nlp(content);
  const fromPeople = doc.people().out('array') as string[];
  const fromMatch = doc.match('#Person+').out('array') as string[];
  const combined = [...fromPeople, ...fromMatch];

  const seen = new Set<string>();
  const names: string[] = [];

  for (const raw of combined) {
    const name = raw.trim().replace(/\.$/, '');
    if (name.length < 2) continue;
    const key = name.toLowerCase();
    if (author && key === author.toLowerCase()) continue;
    if (seen.has(key)) continue;
    seen.add(key);
    names.push(name);
  }

  return names;
}

function generateGenericNames(count: number): string[] {
  return Array.from({ length: count }, (_, i) => `Character ${i + 1}`);
}

export function uploadedStoryToStory(uploaded: UploadedStory): Story {
  const wordCount = countWords(uploaded.content);
  return {
    id: UPLOADED_STORY_ID,
    title: uploaded.title,
    author: uploaded.author,
    genre: uploaded.genre,
    logline: uploaded.logline,
    status: 'analyzed',
    wordCount,
    createdAt: uploaded.uploadedAt,
    coverGradient: COVER_GRADIENTS[0],
    synopsis:
      uploaded.logline ||
      (uploaded.content.length > 300 ? `${uploaded.content.substring(0, 300)}...` : uploaded.content),
  };
}

export function generateAnalysis(uploaded: UploadedStory): AnalysisResult {
  const content = uploaded.content;
  const wordCount = countWords(content);
  const paragraphs = splitParagraphs(content);
  const paragraphCount = Math.max(paragraphs.length, 1);
  const names = extractPersonNames(content, uploaded.author);
  const characterCount = names.length || Math.min(5, paragraphCount);
  const dialogueMatches = content.match(/"[^"]+"/g) ?? [];
  const dialogueRatio = wordCount > 0 ? dialogueMatches.join(' ').split(/\s+/).length / wordCount : 0;
  const uniqueRatio = wordCount > 0 ? uniqueWords(content) / wordCount : 0;
  const avgParagraphLen = wordCount / paragraphCount;

  const pacing = clamp(70 + (avgParagraphLen >= 40 && avgParagraphLen <= 120 ? 15 : -Math.abs(avgParagraphLen - 80) / 4));
  const characterDepth = clamp(55 + characterCount * 8 + names.length * 5);
  const dialogueQuality = clamp(50 + dialogueRatio * 200);
  const plotCoherence = clamp(60 + Math.min(paragraphCount * 4, 25) + (paragraphCount >= 3 ? 10 : 0));
  const emotionalImpact = clamp(55 + (content.match(/\b(love|fear|hope|death|heart|cry|joy|pain|grief|alone)\b/gi)?.length ?? 0) * 3);
  const originality = clamp(50 + uniqueRatio * 120);

  const overallScore = clamp(
    (pacing + characterDepth + dialogueQuality + plotCoherence + emotionalImpact + originality) / 6,
  );

  const keyScenes = paragraphs.slice(0, 6).map((para, i) => ({
    title: generateSceneTitle(para, i),
    significance: clamp(65 + (paragraphs.length - i) * (30 / paragraphs.length)),
  }));

  const sentimentTimeline = paragraphs.slice(0, 6).map((para, i) => {
    const positive = (para.match(/\b(hope|joy|love|light|warm|smile|happy)\b/gi) ?? []).length;
    const negative = (para.match(/\b(fear|dark|death|alone|cold|silence|panic|dread)\b/gi) ?? []).length;
    const sentiment = clamp((positive - negative) * 15 + (i / Math.max(paragraphs.length - 1, 1)) * 40 - 20, -60, 70);
    return { scene: generateSceneTitle(para, i), sentiment };
  });

  const themes = inferThemes(uploaded.genre, content);
  const structure: AnalysisResult['structure'] =
    paragraphCount >= 6 ? 'Three-Act' : paragraphCount >= 4 ? 'Episodic' : 'Non-Linear';

  return {
    storyId: UPLOADED_STORY_ID,
    overallScore,
    pacing,
    characterDepth,
    dialogueQuality,
    plotCoherence,
    emotionalImpact,
    originality,
    themes,
    tone: inferTone(uploaded.genre),
    structure,
    estimatedRuntime: clamp(Math.round(wordCount / 90), 60, 180),
    keyScenes,
    sentimentTimeline: sentimentTimeline.length > 0 ? sentimentTimeline : [
      { scene: 'Opening', sentiment: -10 },
      { scene: 'Climax', sentiment: 50 },
      { scene: 'Resolution', sentiment: 20 },
    ],
    tagScores: [
      { tag: 'Tension', score: clamp(pacing + 5) },
      { tag: 'Character', score: characterDepth },
      { tag: 'Dialogue', score: dialogueQuality },
      { tag: 'Emotion', score: emotionalImpact },
      { tag: 'Visual Potential', score: clamp(plotCoherence + 5) },
    ],
    verdict: buildVerdict(uploaded, overallScore),
    strengths: buildStrengths(uploaded, { pacing, characterDepth, dialogueQuality, emotionalImpact }),
    weaknesses: buildWeaknesses(uploaded, { dialogueQuality, plotCoherence, originality }),
  };
}

function inferThemes(genre: Genre, content: string): string[] {
  const base: Record<Genre, string[]> = {
    Action: ['Conflict', 'Survival', 'Courage'],
    Drama: ['Family', 'Identity', 'Change'],
    Thriller: ['Suspense', 'Justice', 'Secrets'],
    'Sci-Fi': ['Discovery', 'Technology', 'Future'],
    Romance: ['Love', 'Connection', 'Trust'],
    Horror: ['Fear', 'Unknown', 'Isolation'],
    Comedy: ['Humor', 'Misunderstanding', 'Joy'],
    Mystery: ['Truth', 'Deception', 'Investigation'],
  };
  const themes = [...base[genre]];
  if (/\b(hope|future|tomorrow)\b/i.test(content)) themes.push('Hope');
  if (/\b(alone|isolated|silence)\b/i.test(content)) themes.push('Isolation');
  return [...new Set(themes)].slice(0, 5);
}

function inferTone(genre: Genre): string {
  const tones: Record<Genre, string> = {
    Action: 'High-energy, urgent, kinetic',
    Drama: 'Warm, melancholic, reflective',
    Thriller: 'Brooding, atmospheric, suspenseful',
    'Sci-Fi': 'Tense, contemplative, expansive',
    Romance: 'Tender, hopeful, intimate',
    Horror: 'Unsettling, dread-filled, claustrophobic',
    Comedy: 'Light, playful, energetic',
    Mystery: 'Moody, inquisitive, layered',
  };
  return tones[genre];
}

function buildVerdict(uploaded: UploadedStory, score: number): string {
  if (score >= 85) {
    return `${uploaded.title} demonstrates strong cinematic potential with compelling narrative momentum and vivid scene construction. The ${uploaded.genre.toLowerCase()} elements are well integrated throughout the manuscript.`;
  }
  if (score >= 70) {
    return `A solid ${uploaded.genre.toLowerCase()} submission with clear story structure. ${uploaded.title} shows promise for adaptation with targeted refinements to pacing and dialogue.`;
  }
  return `${uploaded.title} has foundational story elements worth developing further. Focus on deepening character interactions and strengthening scene transitions for stronger cinematic flow.`;
}

function buildStrengths(
  uploaded: UploadedStory,
  scores: { pacing: number; characterDepth: number; dialogueQuality: number; emotionalImpact: number },
): string[] {
  const strengths: string[] = [];
  if (scores.emotionalImpact >= 70) strengths.push('Strong emotional undercurrent throughout the narrative');
  if (scores.characterDepth >= 70) strengths.push('Distinct character presence with clear narrative roles');
  if (scores.pacing >= 70) strengths.push('Well-paced scene structure with natural dramatic rhythm');
  if (scores.dialogueQuality >= 65) strengths.push('Effective use of dialogue to advance the story');
  if (strengths.length === 0) strengths.push(`Clear ${uploaded.genre.toLowerCase()} premise with identifiable story arc`);
  return strengths.slice(0, 3);
}

function buildWeaknesses(
  uploaded: UploadedStory,
  scores: { dialogueQuality: number; plotCoherence: number; originality: number },
): string[] {
  const weaknesses: string[] = [];
  if (scores.dialogueQuality < 65) weaknesses.push('Dialogue could be expanded to reveal more character voice');
  if (scores.plotCoherence < 70) weaknesses.push('Scene transitions may benefit from clearer connective tissue');
  if (scores.originality < 65) weaknesses.push('Some narrative beats follow familiar genre conventions');
  if (weaknesses.length === 0) weaknesses.push('Minor polish needed in secondary character development');
  return weaknesses.slice(0, 3);
}

export const STORYBOARD_SCENE_COUNT = 6;

export function generateSceneTitle(paragraph: string, index: number): string {
  const words = paragraph.split(/\s+/).slice(0, 4).join(' ');
  if (words.length > 30) return `Scene ${index + 1}`;
  return words.replace(/[.,;:!?]+$/, '') || `Scene ${index + 1}`;
}

/** Split story text into exactly six scene chunks for storyboard generation. */
export function splitStoryIntoScenes(content: string, sceneCount = STORYBOARD_SCENE_COUNT): string[] {
  const trimmed = content.trim();
  if (!trimmed) {
    return Array.from({ length: sceneCount }, (_, i) => `Scene ${i + 1}`);
  }

  let chunks = splitParagraphs(trimmed);

  if (chunks.length < sceneCount) {
    const sentences =
      trimmed.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
    if (sentences.length >= sceneCount) {
      chunks = sentences;
    }
  }

  if (chunks.length === 0) {
    chunks = [trimmed];
  }

  const scenes: string[] = [];
  const total = chunks.length;

  for (let i = 0; i < sceneCount; i++) {
    const start = Math.floor((i * total) / sceneCount);
    const end = Math.floor(((i + 1) * total) / sceneCount);
    const slice = chunks.slice(start, end).join(' ').trim();
    scenes.push(slice || chunks[Math.min(i, total - 1)] || `Scene ${i + 1}`);
  }

  return scenes;
}

export function generateStoryboardFrames(content: string): StoryboardFrame[] {
  const scenes = splitStoryIntoScenes(content, STORYBOARD_SCENE_COUNT);

  return scenes.map((sceneText, i) => ({
    id: `f-uploaded-${i + 1}`,
    sceneNumber: i + 1,
    title: generateSceneTitle(sceneText, i),
    description: sceneText.length > 250 ? `${sceneText.substring(0, 250)}...` : sceneText,
    shotType: SHOT_TYPES[i % SHOT_TYPES.length],
    cameraAngle: CAMERA_ANGLES[i % CAMERA_ANGLES.length],
    duration: clamp(8 + Math.round(sceneText.split(/\s+/).length / 15), 8, 25),
    mood: MOODS[i % MOODS.length],
    gradient: FRAME_GRADIENTS[i % FRAME_GRADIENTS.length],
    dialogue: extractDialogue(sceneText),
  }));
}

function inferSceneAnimation(text: string, index: number): {
  animation: string;
  cameraMotion: string;
  visualEffect: string;
} {
  const value = text.toLowerCase();

  if (/run|chase|rush|attack|fight|explode|crash|fall|escape/.test(value)) {
    return {
      animation: 'Fast tracking action: characters move through frame while the background streaks with motion.',
      cameraMotion: 'Fast tracking + slight handheld shake',
      visualEffect: 'Motion streaks and impact pulse',
    };
  }

  if (/walk|drive|travel|move|enter|leave|approach/.test(value)) {
    return {
      animation: 'Continuous movement: the subject travels across the scene as the camera follows.',
      cameraMotion: 'Smooth lateral tracking',
      visualEffect: 'Soft parallax depth',
    };
  }

  if (/look|watch|see|discover|notice|realize|reveal|signal|message/.test(value)) {
    return {
      animation: 'Discovery beat: a slow push-in highlights the character reaction or important story detail.',
      cameraMotion: 'Slow cinematic push-in',
      visualEffect: 'Focused glow around the story detail',
    };
  }

  if (/dark|night|shadow|rain|storm|fear|danger|death|alone/.test(value)) {
    return {
      animation: 'Atmospheric tension: drifting particles and subtle camera movement build suspense.',
      cameraMotion: 'Slow drift with subtle handheld motion',
      visualEffect: 'Floating particles and light flicker',
    };
  }

  return {
    animation: index % 2 === 0
      ? 'Cinematic establishing movement: foreground and background layers drift at different speeds.'
      : 'Character-focused movement: gentle push-in with animated light passing across the frame.',
    cameraMotion: index % 2 === 0 ? 'Slow pan across the environment' : 'Gentle push-in',
    visualEffect: index % 2 === 0 ? 'Layered parallax and floating dust' : 'Moving light sweep',
  };
}

export function generateMoviePreviewScenes(frames: StoryboardFrame[]): MoviePreviewScene[] {
  return frames.map((frame, i) => {
    const animation = inferSceneAnimation(frame.description, i);
    return {
      id: `ps-uploaded-${i + 1}`,
      order: frame.sceneNumber,
      title: frame.title,
      duration: frame.duration,
      gradient: frame.gradient,
      description: frame.description,
      music: MUSIC_OPTIONS[i % MUSIC_OPTIONS.length],
      transition: TRANSITIONS[i % TRANSITIONS.length],
      dialogue: frame.dialogue,
      animation: animation.animation,
      cameraMotion: animation.cameraMotion,
      visualEffect: animation.visualEffect,
    };
  });
}

export function extractCharactersFromStory(uploaded: UploadedStory): Character[] {
  let names = extractPersonNames(uploaded.content, uploaded.author);

  if (names.length === 0) {
    const paragraphCount = splitParagraphs(uploaded.content).length;
    const count = Math.max(2, Math.min(5, paragraphCount || 3));
    names = generateGenericNames(count);
  }

  const totalMentions = names.reduce(
    (sum, name) => sum + (uploaded.content.match(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'))?.length ?? 0),
    0,
  );

  return names.map((name, i) => {
    const mentions = uploaded.content.match(
      new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
    )?.length ?? 1;
    const significance = clamp(60 + (mentions / Math.max(totalMentions, 1)) * 35 + (i === 0 ? 10 : 0));
    const traits = PERSONALITY_POOL[i % PERSONALITY_POOL.length];
    const otherNames = names.filter((_, j) => j !== i);

    return {
      id: `c-uploaded-${i + 1}`,
      name,
      role: ROLES[Math.min(i, ROLES.length - 1)],
      description: `${name} appears throughout ${uploaded.title}, playing a ${ROLES[Math.min(i, ROLES.length - 1)].toLowerCase()} role in this ${uploaded.genre.toLowerCase()} narrative.`,
      arc: `From introduction to resolution, ${name}'s journey reflects the central themes of ${uploaded.title}.`,
      personalityTraits: [...traits],
      appearance: `Distinct presence within the ${uploaded.genre.toLowerCase()} world of the story, with visual details implied through narrative context.`,
      relationships: otherNames.slice(0, 2).map((other) => ({
        name: other,
        relation: i === 0 ? 'Connected through the central plot' : 'Narrative counterpart',
      })),
      significance,
      gradient: FRAME_GRADIENTS[i % FRAME_GRADIENTS.length],
      dialogueLines: clamp(mentions * 3, 12, 200),
      screenTime: clamp(significance - 10, 5, 95),
    };
  });
}

export function generateJudgeEvaluations(uploaded: UploadedStory, analysis: AnalysisResult): JudgeEvaluation[] {
  const date = uploaded.uploadedAt;
  return [
    {
      id: 'j-uploaded-1',
      storyId: UPLOADED_STORY_ID,
      storyTitle: uploaded.title,
      judgeName: 'Cinema Council Alpha',
      category: 'Narrative Impact',
      score: analysis.overallScore,
      maxScore: 100,
      notes: `${uploaded.title} earns a ${analysis.overallScore} for narrative impact. ${analysis.verdict.split('.')[0]}.`,
      date,
      status: 'scored',
    },
    {
      id: 'j-uploaded-2',
      storyId: UPLOADED_STORY_ID,
      storyTitle: uploaded.title,
      judgeName: 'Cinema Council Beta',
      category: 'Visual Potential',
      score: analysis.tagScores.find((t) => t.tag === 'Visual Potential')?.score ?? analysis.plotCoherence,
      maxScore: 100,
      notes: `Strong cinematic imagery potential across ${splitParagraphs(uploaded.content).length} scenes with ${uploaded.genre} atmosphere.`,
      date,
      status: 'scored',
    },
    {
      id: 'j-uploaded-3',
      storyId: UPLOADED_STORY_ID,
      storyTitle: uploaded.title,
      judgeName: 'Cinema Council Alpha',
      category: 'Character Development',
      score: analysis.characterDepth,
      maxScore: 100,
      notes: `Character depth scored at ${analysis.characterDepth}. ${analysis.strengths[0] ?? 'Characters serve the narrative effectively.'}`,
      date,
      status: analysis.characterDepth >= 75 ? 'scored' : 'disputed',
    },
  ];
}

export interface StorySelectorItem {
  id: string;
  title: string;
}

export function getAnalysisStoryOptions(): StorySelectorItem[] {
  const uploaded = getUploadedStory();
  if (uploaded) return [{ id: UPLOADED_STORY_ID, title: uploaded.title }];
  return stories.filter((s) => analysisResults[s.id]).map((s) => ({ id: s.id, title: s.title }));
}

export function getStoryboardStoryOptions(): StorySelectorItem[] {
  const uploaded = getUploadedStory();
  if (uploaded) return [{ id: UPLOADED_STORY_ID, title: uploaded.title }];
  return stories.filter((s) => storyboardFrames[s.id]).map((s) => ({ id: s.id, title: s.title }));
}

export function getCharactersStoryOptions(): StorySelectorItem[] {
  const uploaded = getUploadedStory();
  if (uploaded) return [{ id: UPLOADED_STORY_ID, title: uploaded.title }];
  return stories.filter((s) => characters[s.id]).map((s) => ({ id: s.id, title: s.title }));
}

export function getPreviewStoryOptions(): StorySelectorItem[] {
  const uploaded = getUploadedStory();
  if (uploaded) return [{ id: UPLOADED_STORY_ID, title: uploaded.title }];
  return stories.filter((s) => moviePreviewScenes[s.id]).map((s) => ({ id: s.id, title: s.title }));
}

export function resolveStory(storyId: string): Story {
  const uploaded = getUploadedStory();
  if (storyId === UPLOADED_STORY_ID && uploaded) return uploadedStoryToStory(uploaded);
  return stories.find((s) => s.id === storyId) ?? stories[0];
}

export function resolveAnalysis(storyId: string): AnalysisResult | undefined {
  const uploaded = getUploadedStory();
  if (storyId === UPLOADED_STORY_ID && uploaded) return generateAnalysis(uploaded);
  return analysisResults[storyId];
}

export function resolveCharacters(storyId: string): Character[] {
  const uploaded = getUploadedStory();
  if (storyId === UPLOADED_STORY_ID && uploaded) return extractCharactersFromStory(uploaded);
  return characters[storyId] ?? [];
}

export function resolveStoryboardFrames(storyId: string): StoryboardFrame[] {
  const uploaded = getUploadedStory();
  if (storyId === UPLOADED_STORY_ID && uploaded) return generateStoryboardFrames(uploaded.content);
  return storyboardFrames[storyId] ?? [];
}

export function resolveMoviePreviewScenes(storyId: string): MoviePreviewScene[] {
  const uploaded = getUploadedStory();
  if (storyId === UPLOADED_STORY_ID && uploaded) {
    return generateMoviePreviewScenes(generateStoryboardFrames(uploaded.content));
  }
  return moviePreviewScenes[storyId] ?? [];
}

export function resolveJudgeEvaluations(): JudgeEvaluation[] {
  const uploaded = getUploadedStory();
  if (uploaded) return generateJudgeEvaluations(uploaded, generateAnalysis(uploaded));
  return judgeEvaluations;
}

export function resolveJudgeChartData(): { name: string; score: number }[] {
  const uploaded = getUploadedStory();
  if (uploaded) {
    const analysis = generateAnalysis(uploaded);
    const title = uploaded.title.length > 15 ? `${uploaded.title.slice(0, 12)}...` : uploaded.title;
    return [{ name: title, score: analysis.overallScore }];
  }
  return stories
    .filter((s) => analysisResults[s.id])
    .map((s) => ({
      name: s.title.length > 15 ? `${s.title.slice(0, 12)}...` : s.title,
      score: analysisResults[s.id].overallScore,
    }));
}

export function resolveJudgeLeaderboard(): { title: string; author: string; score: number }[] {
  const uploaded = getUploadedStory();
  if (uploaded) {
    const analysis = generateAnalysis(uploaded);
    return [{ title: uploaded.title, author: uploaded.author, score: analysis.overallScore }];
  }
  return stories
    .filter((s) => analysisResults[s.id])
    .sort((a, b) => analysisResults[b.id].overallScore - analysisResults[a.id].overallScore)
    .map((s) => ({
      title: s.title,
      author: s.author,
      score: analysisResults[s.id].overallScore,
    }));
}

export function getDefaultStoryId(storyId: string | undefined, options: StorySelectorItem[]): string {
  if (storyId && options.some((o) => o.id === storyId)) return storyId;
  return options[0]?.id ?? 's-001';
}
