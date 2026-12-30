import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, ExternalLink, ChevronRight, Calendar, MapPin, X, ChevronLeft, ChevronRight as ChevronRightIcon } from 'lucide-react';
import {
  RESULTS_CARDS,
  ROADMAP_STEPS,
  SITE_CONFIG,
  FORUM_2026_GALLERY_URL,
  FORUM_2026_LOCAL_PHOTOS_DIR,
} from '../data/forumData';
import SectionTitle from '../components/SectionTitle';
import Section from '../components/Section';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { platformIcons, PlatformKey } from '../components/PlatformIcons';

const trackPlatformMap: Record<string, PlatformKey> = {
  routes: 'nature',
  landscaping: 'city',
  events: 'community',
  info_policy: 'ideas',
};

export default function Forum2026Page() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goToPrev = () => {
    if (lightboxIndex !== null && lightboxIndex > 0) setLightboxIndex(lightboxIndex - 1);
  };
  const goToNext = () => {
    if (lightboxIndex !== null && lightboxIndex < 262) setLightboxIndex(lightboxIndex + 1);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (lightboxIndex === null) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') goToPrev();
    if (e.key === 'ArrowRight') goToNext();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const photoUrl = (i: number) => `${FORUM_2026_LOCAL_PHOTOS_DIR}${String(i + 1).padStart(3, '0')}.webp`;
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-[#0B132B] via-brand-950 to-forest-950 text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            На главную
          </Link>
          <h1 className="text-2xl sm:text-4xl font-bold mb-3">
            Итоги Слёта городских сообществ «Вызов 100-летия»
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-brand-400" />
              11 декабря 2026
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-400" />
              ДТ «Эвристика»
            </span>
          </div>
        </div>
      </div>

      {/* Photo Gallery Card */}
      <Section variant="alt">
        <SectionTitle
          title="Фотоотчёт со слёта"
          subtitle="263 фотографии с мероприятия — от открытия до пленарного заседания"
          align="left"
          accentColor="brand"
        />
        <Card hover={false}>
          {/* Горизонтальная прокручиваемая галерея */}
          <div className="flex gap-2 overflow-x-auto pb-3 snap-x snap-mandatory">
            {Array.from({ length: 263 }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => openLightbox(i)}
                className="flex-none w-40 sm:w-48 md:w-56 snap-center focus:outline-none"
              >
                <div className="aspect-[3/2] rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 ring-1 ring-slate-200 dark:ring-slate-600 hover:ring-brand-400 transition-all">
                  <img
                    src={photoUrl(i)}
                    alt={`Фото ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading={i < 20 ? 'eager' : 'lazy'}
                  />
                </div>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Всего фото: 263
            </span>
            <a
              href={FORUM_2026_GALLERY_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-600 text-white font-semibold text-sm transition-colors"
            >
              Смотреть фотоальбом ВКонтакте
              <ExternalLink className="w-4 h-4 opacity-70" />
            </a>
          </div>
        </Card>
      </Section>

      {/* Declarations Grid */}
      <Section id="results" variant="default">
        <SectionTitle
          title="Итоговые декларации по 4 площадкам"
          subtitle="Результаты работы тематических секций слёта"
          align="left"
          accentColor="ember"
        />
        <div className="grid sm:grid-cols-2 gap-4">
          {RESULTS_CARDS.map((card) => {
            const platformKey = trackPlatformMap[card.trackId];
            const platformStyle = platformKey ? platformIcons[platformKey] : null;
            const IconComponent = platformStyle?.icon || null;

            return (
              <Card key={card.id}>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${platformStyle?.bg || 'bg-slate-100 dark:bg-slate-700/50'} ${platformStyle?.text || 'text-slate-700 dark:text-slate-200'}`}>
                    {IconComponent ? <IconComponent /> : <FileText className="w-5 h-5" />}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      {card.label}
                    </h3>
                    <Badge variant={platformStyle?.color as any || 'default'} size="sm">
                      Опубликовано
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">{card.description}</p>
                {card.keyTheses && card.keyTheses.length > 0 && (
                  <ul className="space-y-1.5 mb-4">
                    {card.keyTheses.slice(0, 4).map((thesis, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-brand-600 mt-0.5 shrink-0">•</span>
                        <span>{thesis}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {card.declarationUrl && (
                    <Link
                      to={card.declarationUrl}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors"
                    >
                      Читать полностью
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  )}
                  {card.pdfUrl && (
                    <a
                      href={card.pdfUrl}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-brand-700 hover:bg-brand-600 transition-colors"
                    >
                      <FileText className="w-3 h-3" />
                      Скачать PDF
                    </a>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Documents List */}
      <Section variant="alt">
        <SectionTitle
          title="Архив официальных документов"
          subtitle="Сводный документ, декларации по площадкам и положение о форуме"
          align="left"
          accentColor="forest"
        />
        <div className="space-y-3">
          {/* Сводный документ */}
          <Card hover={false}>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-red-700 dark:text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  Свод инициатив жителей Комсомольска-на-Амуре к 100-летию
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                  Единый документ, объединяющий все инициативы, собранные в ходе форума «Вызов 100-летия»
                </p>
                <a
                  href="/docs/svodniy-dokument-vyzov-100-2026.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-brand-700 hover:bg-brand-600 transition-colors"
                >
                  <FileText className="w-3 h-3" />
                  Скачать PDF
                </a>
              </div>
            </div>
          </Card>

          {/* Декларации */}
          {RESULTS_CARDS.map((card) => (
            <Card key={card.id} hover={false}>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-red-700 dark:text-red-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                    {card.label}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                    {card.description}
                  </p>
                  {card.pdfUrl && (
                    <a
                      href={card.pdfUrl}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-brand-700 hover:bg-brand-600 transition-colors"
                    >
                      <FileText className="w-3 h-3" />
                      Скачать PDF
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}

          {/* Положение */}
          <Card hover={false}>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-red-700 dark:text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  Положение о форуме «Вызов 100-летия»
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                  Документ, определяющий порядок проведения форума и статус его результатов
                </p>
                <a
                  href={SITE_CONFIG.polozheniePdfUrl}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-brand-700 hover:bg-brand-600 transition-colors"
                >
                  <FileText className="w-3 h-3" />
                  Скачать PDF
                </a>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Roadmap Timeline */}
      <Section id="tracks" variant="default">
        <SectionTitle
          title="Дорожная карта 2026–2032"
          subtitle="От предварительного сбора идей до ежегодных слётов и общественного контроля"
          align="left"
          accentColor="brand"
        />
        <div className="relative">
          {/* Вертикальная линия */}
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-brand-200 dark:bg-brand-800 hidden sm:block" />

          <div className="space-y-6">
            {ROADMAP_STEPS.map((step, idx) => {
              const isCompleted = step.completed;
              const isActive = step.active;

              return (
                <Card
                  key={idx}
                  hover={false}
                  className={`relative ${
                    isActive
                      ? 'ring-2 ring-brand-500 shadow-brand'
                      : isCompleted
                      ? 'border-emerald-200 dark:border-emerald-800'
                      : ''
                  }`}
                >
                  {/* Номер шага */}
                  <div className="flex items-start gap-4">
                    <div className="relative z-10 shrink-0">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                          isActive
                            ? 'bg-brand-700 text-white'
                            : isCompleted
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-400">
                          {step.period}
                        </span>
                        {isCompleted && (
                          <Badge variant="forest" size="sm">
                            Выполнено
                          </Badge>
                        )}
                        {isActive && (
                          <Badge variant="brand" size="sm">
                            В работе
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center animate-fade-in"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Фото ${lightboxIndex + 1} из 263`}
        >
          {/* Закрыть */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Закрыть"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Номер фото */}
          <div className="absolute top-4 left-4 z-50 px-3 py-1 rounded-full bg-white/10 text-white text-sm font-medium">
            {lightboxIndex + 1} / 263
          </div>

          {/* Предыдущее */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            disabled={lightboxIndex === 0}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors disabled:opacity-30 disabled:cursor-default"
            aria-label="Предыдущее фото"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          {/* Изображение */}
          <div
            className="flex-1 flex items-center justify-center px-4 sm:px-12 max-h-[85vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photoUrl(lightboxIndex)}
              alt={`Фото ${lightboxIndex + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
          </div>

          {/* Следующее */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            disabled={lightboxIndex === 262}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors disabled:opacity-30 disabled:cursor-default"
            aria-label="Следующее фото"
          >
            <ChevronRightIcon className="w-7 h-7" />
          </button>
        </div>
      )}
    </div>
  );
}
