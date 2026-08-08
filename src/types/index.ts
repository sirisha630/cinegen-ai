import type { LucideIcon } from 'lucide-react';

export type Genre = 'Action' | 'Drama' | 'Thriller' | 'Sci-Fi' | 'Romance' | 'Horror' | 'Comedy' | 'Mystery';

export type StoryStatus = 'draft' | 'analyzing' | 'analyzed' | 'storyboarded' | 'previewed';

export interface Story {
  id: string;
  title: string;
  author: string;
  genre: Genre;
  logline: string;
  status: StoryStatus;
  wordCount: number;
  createdAt: string;
  coverGradient: string;
  synopsis: string;
}

export interface AnalysisResult {
  storyId: string;
  overallScore: number;
  pacing: number;
  characterDepth: number;
  dialogueQuality: number;
  plotCoherence: number;
  emotionalImpact: number;
  originality: number;
  themes: string[];
  tone: string;
  structure: 'Three-Act' | 'Hero\'s Journey' | 'Non-Linear' | 'Episodic';
  estimatedRuntime: number;
  keyScenes: { title: string; significance: number }[];
  sentimentTimeline: { scene: string; sentiment: number }[];
  tagScores: { tag: string; score: number }[];
  verdict: string;
  strengths: string[];
  weaknesses: string[];
}

export interface StoryboardFrame {
  id: string;
  sceneNumber: number;
  title: string;
  description: string;
  shotType: string;
  cameraAngle: string;
  duration: number;
  mood: string;
  gradient: string;
  dialogue?: string;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  arc: string;
  personalityTraits: string[];
  appearance: string;
  relationships: { name: string; relation: string }[];
  significance: number;
  gradient: string;
  dialogueLines: number;
  screenTime: number;
}

export interface JudgeEvaluation {
  id: string;
  storyId: string;
  storyTitle: string;
  judgeName: string;
  category: string;
  score: number;
  maxScore: number;
  notes: string;
  date: string;
  status: 'pending' | 'scored' | 'disputed';
}

export interface MoviePreviewScene {
  id: string;
  order: number;
  title: string;
  duration: number;
  gradient: string;
  description: string;
  music: string;
  transition: string;
  /** Spoken dialogue extracted from the current story scene. */
  dialogue?: string;
  /** Human-readable animation direction for the cinematic preview. */
  animation?: string;
  /** Camera movement used by the simulated cinematic shot. */
  cameraMotion?: string;
  /** Visual effect used by the simulated cinematic shot. */
  visualEffect?: string;
}

export interface DashboardStat {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'flat';
  icon: LucideIcon;
}

export interface ActivityItem {
  id: string;
  type: 'upload' | 'analysis' | 'storyboard' | 'judge' | 'preview';
  title: string;
  description: string;
  timestamp: string;
}
