import { Link } from 'react-router-dom';
import { MessageSquare, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../data/forumData';
import maxIconUrl from '../assets/icons/max.svg?url';
import telegramIconUrl from '../assets/icons/telegram.svg?url';

export default function InitiativesEmbed() {
  const embedUrl = `${import.meta.env.VITE_IDEAS_EMBED_URL || SITE_CONFIG.ideasEmbedUrl}?embed=true`;

  return (
    <section id="initiatives" className="py-16 px-4 bg-slate-50 border-y border-slate-200">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            Банк инициатив
          </h2>
          <p className="text-slate-600 max-w-3xl text-base sm:text-lg">
            Предлагайте инициативы, голосуйте за лучшие идеи и привязывайте TON-кошелёк для получения жетонов общественного признания «Благо» (BLG) прямо в мессенджере или на сайте
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <a
              href={SITE_CONFIG.maxBotUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6E1AFF] hover:bg-[#5B15DB] text-white text-sm font-medium transition-colors"
            >
              <img src={maxIconUrl} alt="MAX" className="w-4 h-4" />
              Мини-приложение MAX
            </a>
            <a
              href={SITE_CONFIG.tgMiniAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2AABEE] hover:bg-[#229ED9] text-white text-sm font-medium transition-colors"
            >
              <img src={telegramIconUrl} alt="Telegram" className="w-4 h-4" />
              Telegram Mini App
            </a>
            <a
              href={SITE_CONFIG.forumUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-brand-700" />
              Обсудить на форуме
            </a>
          </div>
        </div>

        {/* iframe с скелетоном загрузки */}
        <div className="relative rounded-xl overflow-hidden shadow-soft border border-slate-200 bg-white">
          <div
            id="initiatives-skeleton"
            className="absolute inset-0 bg-slate-100 animate-pulse flex items-center justify-center z-10"
          >
            <div className="text-center">
              <div className="w-10 h-10 border-4 border-brand-200 border-t-brand-700 rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm text-slate-500">Загрузка формы…</p>
            </div>
          </div>
          <iframe
            id="initiatives-iframe"
            src={embedUrl}
            title="Форма сбора инициатив Вызов 100-летия"
            className="w-full min-h-[780px] border-0"
            loading="lazy"
            onLoad={() => {
              const skeleton = document.getElementById('initiatives-skeleton');
              if (skeleton) skeleton.style.display = 'none';
            }}
          />
        </div>
      </div>
    </section>
  );
}
