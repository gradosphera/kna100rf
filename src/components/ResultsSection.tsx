import { Link } from 'react-router-dom';
import { FileText, Lightbulb, ChevronRight, MessageSquare, ExternalLink } from 'lucide-react';
import { RESULTS_CARDS, ResultCardData } from '../data/forumData';
import SectionTitle from './SectionTitle';
import Section from './Section';
import Badge from './Badge';

interface ResultCardProps {
  card: ResultCardData;
}

function ResultCard({ card }: ResultCardProps) {
  const handleProposeIdea = () => {
    const trackParam = card.ideaTrackParam || card.trackId;
    const el = document.getElementById('initiatives');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    const iframe = document.getElementById('initiatives-iframe') as HTMLIFrameElement | null;
    if (iframe) {
      iframe.src = `${import.meta.env.VITE_IDEAS_EMBED_URL || 'https://идеи.кна100.рф'}/?embed=true&track=${trackParam}`;
    }
  };

  if (card.status === 'published') {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-soft overflow-hidden hover:shadow-brand hover:-translate-y-1 transition-all duration-300 flex flex-col">
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-3xl shrink-0">{card.icon}</span>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">{card.label}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{card.description}</p>
            </div>
          </div>

          {/* Ключевые тезисы */}
          {card.keyTheses && card.keyTheses.length > 0 && (
            <div className="mb-4">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Ключевые тезисы:
              </p>
              <ul className="space-y-1.5">
                {card.keyTheses.map((thesis, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <ChevronRight className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                    <span>{thesis}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer с кнопками */}
        <div className="mt-auto px-6 pb-6 flex flex-wrap gap-2">
          {card.declarationUrl && (
            <Link
              to={card.declarationUrl}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium transition-colors"
            >
              Читать полную декларацию
            </Link>
          )}
          {card.pdfUrl && (
              <a
                href={card.pdfUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4" />
              Скачать PDF
            </a>
          )}
          {card.forumTopicUrl && (
            <a
              href={card.forumTopicUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Обсудить на форуме
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          )}
        </div>
      </div>
    );
  }

  // in_progress
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft overflow-hidden opacity-80 flex flex-col">
      <div className="p-6 pb-4">
        <div className="flex items-start gap-3 mb-3">
          <span className="text-3xl shrink-0">{card.icon}</span>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-lg">{card.label}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{card.description}</p>
          </div>
        </div>

        <div className="mt-3">
          <Badge variant="default" size="md">
            Итоговый протокол формируется рабочей группой
          </Badge>
        </div>
      </div>

      <div className="mt-auto px-6 pb-6">
        <button
          onClick={handleProposeIdea}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium transition-colors"
        >
          <Lightbulb className="w-4 h-4" />
          Добавить идею в это направление
        </button>
      </div>
    </div>
  );
}

export default function ResultsSection() {
  return (
    <Section id="results" variant="default">
      <SectionTitle
        title="Итоги площадок слёта"
        subtitle="Результаты работы тематических площадок. Опубликованные декларации и направления, в которых продолжается сбор идей."
        align="left"
        accentColor="brand"
      />

      <div className="grid sm:grid-cols-2 gap-6">
        {RESULTS_CARDS.map((card) => (
          <ResultCard key={card.id} card={card} />
        ))}
      </div>
    </Section>
  );
}
