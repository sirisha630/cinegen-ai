# CineGenAI – Animated Story-to-Screen Pipeline

CineGenAI is a story-to-screen web application that transforms an uploaded story into a structured cinematic experience.

## Project Overview

The application provides a complete workflow for turning a story into:

- Story analysis
- Character extraction
- Scene and storyboard generation
- Cinematic movie preview
- Story evaluation and scoring

The main goal is to make a story easier to visualize as a cinematic experience while keeping the narrative structure, characters, scenes and dialogue connected.

## Features

### 1. Story Upload
Users can upload or provide a story and begin the story-to-screen pipeline.

### 2. Story Analysis
The application analyzes the story and provides:

- Overall score
- Pacing
- Character depth
- Dialogue quality
- Plot coherence
- Emotional impact
- Originality
- Themes
- Tone
- Story structure
- Key scenes

### 3. Character Extraction
Characters are displayed with:

- Name
- Role
- Description
- Character arc
- Personality traits
- Appearance
- Relationships
- Significance
- Screen time
- Dialogue count

### 4. Storyboard
The story is broken into cinematic frames/scenes with information such as:

- Scene number
- Scene title
- Description
- Shot type
- Camera angle
- Duration
- Mood
- Dialogue
- Animation direction
- Camera movement
- Visual effects

### 5. Cinematic Movie Preview
The Movie Preview presents the story as a sequence of cinematic scenes with:

- Scene timeline
- Dialogue
- Animation direction
- Camera motion
- Visual effects
- Music
- Transitions
- Playback controls

### 6. Judge Dashboard
The project includes an evaluation dashboard for reviewing story scores and evaluations.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- LocalStorage for uploaded-story persistence
- Git & GitHub

## Project Structure

```text
cinegen-ai/
├── src/
│   ├── components/
│   │   └── ui/
│   ├── data/
│   ├── lib/
│   │   └── storyService.ts
│   ├── pages/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
