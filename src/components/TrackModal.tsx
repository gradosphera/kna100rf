import { X, Lightbulb } from 'lucide-react';
import { TrackOption } from '../data/forumData';

interface TrackModalProps {
  track: TrackOption;
  onClose: () => void;
  onProposeIdea: (trackId: string) => void;
}

export default function TrackModal({ track, onClose, onProposeIdea }: TrackModalProps) {
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={`Вопросы площадки: ${track.label}`}
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 animate-slide-up">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{track.label}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{track.description}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Полный перечень вопросов для обсуждения:
          </p>
          <ul className="space-y-2">
            {track.questions.map((q, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <span className="text-brand-700 mt-0.5 shrink-0">•</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6 p-3 rounded-lg bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800">
          <p className="text-sm font-semibold text-brand-900 dark:text-brand-200 mb-1">
            Обязательный результат площадки:
          </p>
          <p className="text-sm text-brand-800 dark:text-brand-300">{track.expectedResult}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            Закрыть
          </button>
          <button
            onClick={() => onProposeIdea(track.id)}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium transition-colors"
          >
            <Lightbulb className="w-4 h-4" />
            Подать идею в эту площадку
          </button>
        </div>
      </div>
    </div>
  );
}
