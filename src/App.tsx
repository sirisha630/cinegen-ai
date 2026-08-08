import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from '@/pages/LandingPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { StoryUploadPage } from '@/pages/StoryUploadPage';
import { StoryAnalysisPage } from '@/pages/StoryAnalysisPage';
import { StoryboardPage } from '@/pages/StoryboardPage';
import { CharactersPage } from '@/pages/CharactersPage';
import { JudgeDashboardPage } from '@/pages/JudgeDashboardPage';
import { MoviePreviewPage } from '@/pages/MoviePreviewPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/upload" element={<StoryUploadPage />} />
        <Route path="/analysis" element={<StoryAnalysisPage />} />
        <Route path="/analysis/:storyId" element={<StoryAnalysisPage />} />
        <Route path="/storyboard" element={<StoryboardPage />} />
        <Route path="/storyboard/:storyId" element={<StoryboardPage />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="/characters/:storyId" element={<CharactersPage />} />
        <Route path="/judge" element={<JudgeDashboardPage />} />
        <Route path="/preview" element={<MoviePreviewPage />} />
        <Route path="/preview/:storyId" element={<MoviePreviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}
