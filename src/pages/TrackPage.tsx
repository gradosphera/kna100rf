import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, Lightbulb, CheckCircle2, ChevronRight, MessageSquare, ExternalLink } from 'lucide-react';
import { TRACK_DECLARATIONS, SITE_CONFIG, RESULTS_CARDS } from '../data/forumData';
import maxIconUrl from '../assets/icons/max.svg?url';
import telegramIconUrl from '../assets/icons/telegram.svg?url';

export default function TrackPage() {
  const { trackId } = useParams<{ trackId: string }>();
  const declaration = trackId ? TRACK_DECLARATIONS[trackId] : null;
  const currentCard = RESULTS_CARDS.find(c => c.trackId === trackId);
  const forumTopicUrl = currentCard?.forumTopicUrl || '';
  const publishedDeclarations = RESULTS_CARDS.filter(c => c.status === 'published' && c.declarationUrl);
  const pdfUrl = currentCard?.pdfUrl || SITE_CONFIG.declarationPdfUrl;

  if (!declaration) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center px-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
            Страница не найдена
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            Декларация для этого направления ещё не подготовлена.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Вернуться на главную
          </Link>
        </div>
      </div>
    );
  }

  const handleProposeIdea = () => {
    const trackParam = trackId;
    const el = document.getElementById('initiatives');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    const iframe = document.getElementById('initiatives-iframe') as HTMLIFrameElement | null;
    if (iframe) {
      iframe.src = `${import.meta.env.VITE_IDEAS_EMBED_URL || 'https://идеи.кна100.рф'}/?embed=true&track=${trackParam}`;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0B132B] via-brand-950 to-forest-950 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            На главную
          </Link>
          <h1 className="text-2xl sm:text-4xl font-bold mb-4">
            {declaration.title}
          </h1>
          {declaration.intro && (
            <p className="text-slate-300 text-base sm:text-lg max-w-3xl">
              {declaration.intro}
            </p>
          )}

          {/* Навигация между опубликованными декларациями */}
          {publishedDeclarations.length > 1 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {publishedDeclarations.map((card) => (
                <Link
                  key={card.trackId}
                  to={card.declarationUrl || '#'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    card.trackId === trackId
                      ? 'bg-white/20 text-white'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <ChevronRight className="w-3 h-3" />
                  {card.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Кнопки действий */}
        <div className="flex flex-wrap gap-3 mb-10">
          <a
            href={SITE_CONFIG.maxBotUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6E1AFF] hover:bg-[#5B15DB] text-white font-semibold transition-colors shadow-soft"
          >
            <img src={maxIconUrl} alt="MAX" className="w-6 h-6" />
            Подать идею в MAX
            <ExternalLink className="w-4 h-4 opacity-70" />
          </a>
          <a
            href={SITE_CONFIG.tgMiniAppUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2AABEE] hover:bg-[#229ED9] text-white font-semibold transition-colors shadow-soft"
          >
            <img src={telegramIconUrl} alt="Telegram" className="w-6 h-6" />
            Предложить в Telegram
            <ExternalLink className="w-4 h-4 opacity-70" />
          </a>
          <a
            href={pdfUrl}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-colors shadow-soft"
          >
            <FileText className="w-4 h-4" />
            Скачать PDF
          </a>
          {forumTopicUrl && (
            <a
              href={forumTopicUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-colors shadow-soft"
            >
              <MessageSquare className="w-4 h-4" />
              Обсудить на форуме
              <ExternalLink className="w-4 h-4 opacity-70" />
            </a>
          )}
        </div>

        {/* Разделы декларации */}
        <div className="space-y-8">
          {declaration.sections.map((section) => (
            <div
              key={section.number}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-soft overflow-hidden"
            >
              {/* Заголовок раздела */}
              <div className="bg-slate-50 dark:bg-slate-900/50 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-700 text-white text-sm font-bold flex items-center justify-center">
                    {section.number}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {section.title}
                  </h2>
                </div>
              </div>

              {/* Пункты */}
              <ul className="divide-y divide-slate-100 dark:divide-slate-700">
                {section.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 px-6 py-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Кнопка внизу */}
        <div className="mt-12 text-center space-y-3">
          <button
            onClick={handleProposeIdea}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-base transition-colors shadow-brand-lg hover:-translate-y-0.5"
          >
            <Lightbulb className="w-5 h-5" />
            Предложить свою идею
          </button>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={SITE_CONFIG.maxBotUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6E1AFF] hover:bg-[#5B15DB] text-white font-semibold text-sm transition-colors"
            >
              <img src={maxIconUrl} alt="MAX" className="w-6 h-6" />
              Подать идею в MAX
            </a>
            <a
              href={SITE_CONFIG.tgMiniAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2AABEE] hover:bg-[#229ED9] text-white font-semibold text-sm transition-colors"
            >
              <img src={telegramIconUrl} alt="Telegram" className="w-6 h-6" />
              Предложить в Telegram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
