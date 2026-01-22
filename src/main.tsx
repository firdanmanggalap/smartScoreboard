import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import GameBoard from './App.tsx'
import QuestionPage from './answer.tsx'
import LeaderboardPage from './leaderboard.tsx'
import { SetupPage } from './Setup.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SetupPage />} />
        <Route path="/game" element={<GameBoard />} />
        <Route path="/question/:subject/:score" element={<QuestionPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
