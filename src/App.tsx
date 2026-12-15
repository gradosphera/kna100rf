import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ChallengeBanner from './components/ChallengeBanner';
import TracksSection from './components/TracksSection';
import ResultsSection from './components/ResultsSection';
import InitiativesEmbed from './components/InitiativesEmbed';
import ProgramSection from './components/ProgramSection';
import DocumentsSection from './components/DocumentsSection';
import Footer from './components/Footer';
import TrackPage from './pages/TrackPage';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ChallengeBanner />
        <TracksSection />
        <ResultsSection />
        <InitiativesEmbed />
        <ProgramSection />
        <DocumentsSection />
      </main>
      <Footer />
    </div>
  );
}
