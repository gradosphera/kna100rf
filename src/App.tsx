import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ChallengeBanner from './components/ChallengeBanner';
import TracksSection from './components/TracksSection';
import InitiativesFeed from './components/InitiativesFeed';
import Footer from './components/Footer';

const Forum2026Page = lazy(() => import('./pages/Forum2026Page'));
const TrackPage = lazy(() => import('./pages/TrackPage'));

function PageSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="animate-pulse text-center">
        <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded mx-auto mb-4" />
        <div className="h-4 w-64 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
      </div>
    </div>
  );
}

function ScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 200);
    }
  }, [hash]);
  return null;
}

function HomePage() {
  return (
    <>
      <ScrollToHash />
      <Hero />
      <InitiativesFeed />
      <ChallengeBanner />
      <TracksSection />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route path="/track/:trackId" element={<TrackPage />} />
            <Route path="/forum-2026" element={<Forum2026Page />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
