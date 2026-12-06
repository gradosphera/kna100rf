import { FileText, Link2, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '../data/forumData';

export default function DocumentsSection() {
  return (
    <section id="documents" className="py-16 px-4 bg-slate-50 border-y border-slate-200">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
            Официальные документы и итоги
          </h2>
          <p className="text-slate-600 max-w-3xl text-base sm:text-lg">
            Нормативная база форума и пополняемый архив материалов. Итоговый Свод инициатив и Резолюция
            будут опубликованы здесь до 22 декабря 2026 года.
          </p>
        </div>

        <ul className="space-y-4">
          {/* Положение о форуме */}
          <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-brand-200 hover:shadow-soft transition-all">
            <div className="p-2 rounded-lg bg-red-50">
              <FileText className="w-5 h-5 text-red-600 shrink-0" />
            </div>
            <div>
              <a
                href={SITE_CONFIG.polozheniePdfUrl}
                className="font-semibold text-brand-700 hover:text-brand-800 transition-colors"
              >
                Положение о форуме (PDF)
              </a>
              <p className="text-sm text-slate-600 mt-1">
                Утверждённый регламент, программа и форма фиксации инициатив (Приложения 1–3)
              </p>
            </div>
          </li>

          {/* Анкета регистрации */}
          <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-brand-200 hover:shadow-soft transition-all">
            <div className="p-2 rounded-lg bg-blue-50">
              <Link2 className="w-5 h-5 text-blue-600 shrink-0" />
            </div>
            <div>
              <a
                href={SITE_CONFIG.registrationUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-brand-700 hover:text-brand-800 transition-colors"
              >
                Анкета регистрации участника
              </a>
              <p className="text-sm text-slate-600 mt-1">
                Предварительная регистрация через Яндекс.Формы открыта до 5 декабря 2026 года
              </p>
            </div>
          </li>

          {/* Свод инициатив — заглушка */}
          <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white border border-slate-200">
            <div className="p-2 rounded-lg bg-amber-50">
              <Calendar className="w-5 h-5 text-amber-600 shrink-0" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">
                Свод инициатив и Резолюция слёта
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Публикация ожидается по итогам работы площадок до 22 декабря 2026 года
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
