import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../data/forumData';
import maxIconUrl from '../assets/icons/max.svg?url';
import telegramIconUrl from '../assets/icons/telegram.svg?url';

export default function Hero() {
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
      {/* Градиентные пятна */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-forest-800/20 rounded-full blur-3xl pointer-events-none" />
      {/* Водяной знак «100» */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[280px] sm:text-[400px] font-extrabold text-white/[0.02] pointer-events-none select-none leading-none">
        100
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Заголовок */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight mb-6 animate-slide-up">
          Комсомольск-на-Амуре — 100 лет (2032)
        </h1>

        {/* Подзаголовок */}
        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mb-8 leading-relaxed animate-slide-up-delay">
          Общественная платформа сбора и голосования за городские инициативы к юбилею Города юности
        </p>

        {/* 3 кнопки мессенджеров */}
        <div className="flex flex-col sm:flex-row gap-3.5 mb-10 animate-slide-up-delay">
          <a
            href={SITE_CONFIG.maxBotUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6E1AFF] hover:bg-[#5B15DB] text-white font-semibold text-base shadow-brand-lg transition-all hover:-translate-y-0.5"
          >
            <img src={maxIconUrl} alt="MAX" className="w-5 h-5" />
            <span>Открыть в MAX</span>
            <ExternalLink className="w-4 h-4 opacity-60" />
          </a>

          <a
            href={SITE_CONFIG.tgMiniAppUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2AABEE] hover:bg-[#229ED9] text-white font-semibold text-base shadow-soft transition-all hover:-translate-y-0.5"
          >
            <img src={telegramIconUrl} alt="Telegram" className="w-6 h-6" />
            <span>Открыть в Telegram</span>
            <ExternalLink className="w-4 h-4 opacity-60" />
          </a>

          <Link
            to="#initiatives"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base transition-all hover:-translate-y-0.5"
          >
            <ExternalLink className="w-5 h-5" />
            <span>Веб-версия банка идей</span>
          </Link>
        </div>

        {/* Ссылка на итоги слёта */}
        <div className="animate-slide-up-delay">
          <Link
            to="/forum-2026"
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
          >
            Слёт городских сообществ 11 декабря 2026 состоялся
            <span className="text-brand-400">→ Смотреть фотоотчёт и итоги</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
