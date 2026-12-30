import { Link } from 'react-router-dom';
import { Calendar, Users, FileText } from 'lucide-react';

export default function ChallengeBanner() {
  return (
    <section className="relative bg-gradient-to-br from-brand-50 to-amber-50 dark:from-slate-900 dark:to-slate-800 py-12 sm:py-16 px-4 overflow-hidden">
      {/* Фоновое фото слёта — только в светлой теме */}
      <div className="absolute inset-0 pointer-events-none select-none hidden dark:block">
        <img
          src="/assets/forum-2026/115.webp"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      {/* Водяной знак «100» */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] sm:text-[320px] font-extrabold text-brand-100/50 dark:text-white/[0.02] pointer-events-none select-none leading-none">
        100
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300 text-xs font-medium mb-4">
          <Calendar className="w-3.5 h-3.5" />
          11 декабря 2026 · ДТ «Эвристика»
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
          Слёт городских сообществ «Вызов 100-летия»
        </h2>

        <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-6 leading-relaxed">
          Итоговая резолюция и Свод инициатив опубликованы. Сбор предложений жителей продолжается.
        </p>

        {/* Цифры */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-8 text-sm text-slate-700 dark:text-slate-300">
          <div className="flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <span>4 тематические площадки</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <span>150+ участников</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <span>Единый свод инициатив</span>
          </div>
        </div>

        {/* Кнопки */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/forum-2026"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-700 hover:bg-brand-600 text-white font-semibold text-base shadow-soft transition-all hover:-translate-y-0.5"
          >
            Итоги, документы и фотоотчёт
          </Link>
          <a
            href="https://vk.ru/album-28966440_312645899"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-base border border-slate-200 dark:border-slate-700 shadow-soft transition-all hover:-translate-y-0.5"
          >
            Фотоальбом ВКонтакте
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
