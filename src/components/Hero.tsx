import { useMemo } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  ExternalLink,
  Lightbulb,
  FileCheck,
  MessageSquare,
  Download,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/forumData';

export default function Hero() {
  const isRegistrationOpen = useMemo(() => {
    return new Date() <= new Date(SITE_CONFIG.registrationDeadline);
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-[#0B132B] via-brand-950 to-forest-950 text-white py-16 sm:py-24 px-4 overflow-hidden">
      {/* Фоновая сетка-чертёж */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Градиентные пятна с новыми цветами */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-forest-800/20 rounded-full blur-3xl pointer-events-none" />
      {/* Водяной знак «100» */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[280px] sm:text-[400px] font-extrabold text-white/[0.02] pointer-events-none select-none leading-none">
        100
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Бейдж */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-200 text-xs sm:text-sm font-medium mb-6 animate-fade-in">
          <FileCheck className="w-4 h-4" />
          <span>Итоги слёта 11 декабря 2026 · Продолжаем сбор идей к 2032 году</span>
        </div>

        {/* H1 */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight mb-6 animate-slide-up">
          Вызов 100-летия: каким мы создадим Комсомольск-на-Амуре к 2032 году
        </h1>

        {/* Подзаголовок */}
        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mb-8 leading-relaxed animate-slide-up-delay">
          Слёт городских сообществ состоялся. Итоговая резолюция и Свод инициатив опубликованы. Сбор предложений жителей продолжается.
        </p>

        {/* CTA-кнопки */}
        <div className="flex flex-col sm:flex-row gap-3.5 mb-10 animate-slide-up-delay">
          <a
            href="#initiatives"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-base shadow-brand-lg transition-all hover:-translate-y-0.5"
          >
            <Lightbulb className="w-5 h-5" />
            <span>Предложить идею к 100-летию</span>
          </a>

          <a
            href="#results"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base shadow-soft transition-all hover:-translate-y-0.5"
          >
            <FileCheck className="w-5 h-5" />
            <span>Итоги площадок слёта</span>
          </a>

          <a
            href="/docs/svodniy-dokument-vyzov-100-2026.pdf"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base shadow-soft transition-all hover:-translate-y-0.5"
          >
            <Download className="w-5 h-5" />
            <span>Скачать единый Свод инициатив (PDF)</span>
          </a>

          <a
            href={SITE_CONFIG.forumDiscussionUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base transition-all hover:-translate-y-0.5"
          >
            <MessageSquare className="w-5 h-5 text-accent-400" />
            <span>Обсудить на форуме</span>
            <ExternalLink className="w-4 h-4 opacity-60" />
          </a>
        </div>

        {/* Инфо-строка */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300 pt-6 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-400 shrink-0" />
            <span>Состоялось 11 декабря 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
            <span>
              {SITE_CONFIG.eventVenue}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-brand-400 font-medium">Справки:</span>
            <a
              href={`tel:${SITE_CONFIG.contactPhone}`}
              className="text-brand-300 hover:text-brand-200 transition-colors"
            >
              {SITE_CONFIG.contactPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
