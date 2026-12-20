import { useState } from 'react';
import {
  Compass,
  Leaf,
  PartyPopper,
  Megaphone,
  ChevronRight,
  Info,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import { TRACKS, ROADMAP_STEPS, TrackOption } from '../data/forumData';
import TrackModal from './TrackModal';
import SectionTitle from './SectionTitle';
import Section from './Section';
import Card from './Card';
import Badge from './Badge';
import { platformIcons, PlatformKey } from './PlatformIcons';

const trackIconMap: Record<string, { icon: React.ReactNode; color: string }> = {
  routes: {
    icon: <Compass className="w-7 h-7" />,
    color: 'bg-blue-100 text-blue-700',
  },
  landscaping: {
    icon: <Leaf className="w-7 h-7" />,
    color: 'bg-emerald-100 text-emerald-700',
  },
  events: {
    icon: <PartyPopper className="w-7 h-7" />,
    color: 'bg-violet-100 text-violet-700',
  },
  info_policy: {
    icon: <Megaphone className="w-7 h-7" />,
    color: 'bg-amber-100 text-amber-700',
  },
};

// Маппинг track.id → platformKey для цветных иконок
const trackPlatformMap: Record<string, PlatformKey> = {
  routes: 'nature',
  landscaping: 'city',
  events: 'community',
  info_policy: 'ideas',
};

export default function TracksSection() {
  const [selectedTrack, setSelectedTrack] = useState<TrackOption | null>(null);

  const handleProposeIdea = (trackId: string) => {
    setSelectedTrack(null);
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
    <>
      {/* О кампании и Дорожная карта */}
      <Section id="about" variant="alt">
        <SectionTitle
          title="Место форума в подготовке к 100-летию города"
          subtitle="Форум объединяет ветеранов, семьи, молодёжь, ТОСы, культурные, спортивные и предпринимательские сообщества для формирования единого общественного запроса к юбилею города в 2032 году."
          align="left"
          accentColor="brand"
        />

        {/* Bento-сетка 4 этапов */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {ROADMAP_STEPS.map((step, idx) => {
            const isCompleted = step.completed;
            const isActive = step.active;
            const isFuture = !isActive && !isCompleted;

            return (
              <Card
                key={idx}
                hover={false}
                className={`relative ${
                  isActive
                    ? 'ring-2 ring-brand-500 shadow-brand'
                    : isCompleted
                    ? 'border-emerald-200'
                    : isFuture
                    ? 'opacity-60'
                    : ''
                }`}
              >
                {/* Номер шага */}
                <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-brand-700 text-white text-xs font-bold flex items-center justify-center shadow-soft">
                  {idx + 1}
                </div>

                {/* Бейдж статуса */}
                {isCompleted && (
                  <div className="absolute -top-2 -left-2">
                    <Badge variant="forest" size="sm">
                      <CheckCircle2 className="w-3 h-3 mr-0.5" />
                      Выполнено
                    </Badge>
                  </div>
                )}

                {isActive && (
                  <div className="absolute -top-2 -left-2">
                    <Badge variant="brand" size="sm">
                      В работе · 2027–2032
                    </Badge>
                  </div>
                )}

                <div className="text-xs font-semibold uppercase tracking-wider text-brand-700 mb-2">
                  {step.period}
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Правовой статус */}
        <div className="p-4 sm:p-5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-sm text-amber-950">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Правовой статус результатов (п. 1.5 и 7.5 Положения):</strong> сформированный по итогам
            форума «Свод инициатив жителей Комсомольска-на-Амуре к 100-летию города» носит рекомендательный
            характер, не является решением о финансировании и направляется в органы местного самоуправления
            и Правительство Хабаровского края для рассмотрения в установленном порядке.
          </div>
        </div>
      </Section>

      {/* 4 тематические площадки */}
      <Section id="tracks" variant="default">
        <SectionTitle
          title="Четыре тематические площадки"
          subtitle="Выберите направление, чтобы посмотреть вопросы для обсуждения, обязательный итоговый продукт секции и направить своё предложение."
          accentColor="ember"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {TRACKS.map((track) => {
            const iconData = trackIconMap[track.id] || { icon: null, color: 'bg-slate-100 text-slate-700' };
            const platformKey = trackPlatformMap[track.id];
            const platformStyle = platformKey ? platformIcons[platformKey] : null;
            const IconComponent = platformStyle?.icon || null;

            return (
              <Card key={track.id}>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${platformStyle?.bg || 'bg-slate-100'} ${platformStyle?.text || 'text-slate-700'}`}>
                    {IconComponent ? <IconComponent /> : iconData.icon}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1">
                      {track.label}
                    </h3>
                    <p className="text-sm text-slate-600">{track.description}</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Ключевые вопросы площадки:
                </p>
                <ul className="list-disc list-inside space-y-1 mb-3 text-sm text-slate-700">
                  {track.questions.slice(0, 3).map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                  {track.questions.length > 3 && (
                    <li className="text-slate-500 italic">
                      + ещё {track.questions.length - 3} вопроса
                    </li>
                  )}
                </ul>
                <p className="text-sm text-slate-600 mb-4">
                  <strong>Итог площадки:</strong> {track.expectedResult}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <button
                    onClick={() => handleProposeIdea(track.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium transition-colors"
                  >
                    <Lightbulb className="w-4 h-4" />
                    Предложить идею
                  </button>
                  <button
                    onClick={() => setSelectedTrack(track)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-200/70 transition-colors"
                  >
                    Все вопросы ({track.questions.length})
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Модальное окно */}
      {selectedTrack && (
        <TrackModal track={selectedTrack} onClose={() => setSelectedTrack(null)} onProposeIdea={handleProposeIdea} />
      )}
    </>
  );
}
