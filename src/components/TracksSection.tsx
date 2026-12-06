import { useState } from 'react';
import {
  Compass,
  Leaf,
  PartyPopper,
  Megaphone,
  ChevronRight,
  Info,
  Lightbulb,
} from 'lucide-react';
import { TRACKS, ROADMAP_STEPS, TrackOption } from '../data/forumData';
import TrackModal from './TrackModal';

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
      <section id="about" className="py-16 px-4 max-w-6xl mx-auto">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            Место форума в подготовке к 100-летию города
          </h2>
          <p className="text-slate-600 max-w-3xl text-base sm:text-lg">
            Форум объединяет ветеранов, семьи, молодёжь, ТОСы, культурные, спортивные и предпринимательские
            сообщества для формирования единого общественного запроса к юбилею города в 2032 году.
          </p>
        </div>

        {/* Bento-сетка 4 этапов */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {ROADMAP_STEPS.map((step, idx) => (
            <div
              key={idx}
              className={`relative p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                step.active
                  ? 'bg-white border-brand-200 shadow-soft'
                  : 'bg-slate-50/80 border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Номер шага */}
              <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-brand-700 text-white text-xs font-bold flex items-center justify-center shadow-soft">
                {idx + 1}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-700 mb-2">
                {step.period}
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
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
      </section>

      {/* 4 тематические площадки */}
      <section id="tracks" className="py-16 px-4 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Четыре тематические площадки
            </h2>
            <p className="text-slate-600 max-w-3xl">
              Выберите направление, чтобы посмотреть вопросы для обсуждения, обязательный итоговый продукт
              секции и направить своё предложение.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {TRACKS.map((track) => {
              const iconData = trackIconMap[track.id] || { icon: null, color: 'bg-slate-100 text-slate-700' };
              return (
                <div
                  key={track.id}
                  className="flex flex-col justify-between p-6 rounded-2xl border border-slate-200 bg-slate-50/50 hover:border-brand-300 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${iconData.color}`}>
                        {iconData.icon}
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
                  </div>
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Модальное окно */}
      {selectedTrack && (
        <TrackModal track={selectedTrack} onClose={() => setSelectedTrack(null)} onProposeIdea={handleProposeIdea} />
      )}
    </>
  );
}
