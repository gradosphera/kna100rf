import {
  Compass,
  Leaf,
  PartyPopper,
  Megaphone,
  Lightbulb,
} from 'lucide-react';
import { TRACKS, TrackOption } from '../data/forumData';
import SectionTitle from './SectionTitle';
import Section from './Section';
import Card from './Card';
import { platformIcons, PlatformKey } from './PlatformIcons';

const trackPlatformMap: Record<string, PlatformKey> = {
  routes: 'nature',
  landscaping: 'city',
  events: 'community',
  info_policy: 'ideas',
};

export default function TracksSection() {
  const handleProposeIdea = (trackId: string) => {
    const el = document.getElementById('initiatives');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    const iframe = document.getElementById('initiatives-iframe') as HTMLIFrameElement | null;
    if (iframe) {
      iframe.src = `${import.meta.env.VITE_IDEAS_EMBED_URL || 'https://идеи.кна100.рф'}/?embed=true&track=${trackId}`;
    }
  };

  return (
    <Section id="tracks" variant="default">
      <SectionTitle
        title="Четыре тематические площадки"
        subtitle="Выберите направление, чтобы предложить свою идею или посмотреть итоги слёта."
        accentColor="ember"
      />

      {/* Compact bento grid 4x1 (desktop) / 2x2 (tablet) */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {TRACKS.map((track) => {
          const platformKey = trackPlatformMap[track.id];
          const platformStyle = platformKey ? platformIcons[platformKey] : null;
          const IconComponent = platformStyle?.icon || null;

          return (
            <Card key={track.id}>
              <div className="flex items-center gap-3 mb-3">
                <span className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${platformStyle?.bg || 'bg-slate-100'} ${platformStyle?.text || 'text-slate-700'}`}>
                  {IconComponent ? <IconComponent /> : <Lightbulb className="w-6 h-6" />}
                </span>
                <h3 className="font-bold text-slate-900 text-lg">
                  {track.label}
                </h3>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                {track.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                <button
                  onClick={() => handleProposeIdea(track.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  Подать идею
                </button>
                <a
                  href={`/track/${track.id}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-200/70 transition-colors"
                >
                  Итоги площадки →
                </a>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
