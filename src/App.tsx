import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Theory from './pages/Theory';
import Quiz from './pages/Quiz';
import FlashcardPage from './pages/FlashcardPage';
import Diagram from './pages/Diagram';
import Documents from './pages/Documents';
import Game from './pages/Game';
import TossGame from './pages/TossGame';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/theory" element={<Theory />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/flashcards" element={<FlashcardPage />} />
            <Route path="/diagrams" element={<Diagram />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/game" element={<Game />} />
            <Route path="/toss-game" element={<TossGame />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
