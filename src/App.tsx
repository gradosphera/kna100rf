import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ChallengeBanner from './components/ChallengeBanner';
import TracksSection from './components/TracksSection';
import InitiativesEmbed from './components/InitiativesEmbed';
import Footer from './components/Footer';
import TrackPage from './pages/TrackPage';
import Forum2026Page from './pages/Forum2026Page';

function HomePage() {
  return (
    <>
      <Hero />
      <ChallengeBanner />
      <TracksSection />
      <InitiativesEmbed />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/track/:trackId" element={<TrackPage />} />
          <Route path="/forum-2026" element={<Forum2026Page />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
