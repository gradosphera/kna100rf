import { FileText, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '../data/forumData';
import SectionTitle from './SectionTitle';
import Section from './Section';
import Badge from './Badge';

export default function DocumentsSection() {
  return (
    <Section id="documents" variant="default">
      <SectionTitle
        title="Официальные документы и материалы"
        subtitle="Итоговая декларация, положение о форуме и пополняемый архив материалов."
        align="left"
        accentColor="violet"
      />

      <ul className="space-y-4">
        {/* 1. Единый сводный документ */}
        <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-brand-200 hover:shadow-soft transition-all">
          <div className="p-2 rounded-lg bg-brand-50">
            <FileText className="w-5 h-5 text-brand-600 shrink-0" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <a
                href="/docs/svodniy-dokument-vyzov-100-2026.pdf"
                className="font-semibold text-brand-700 hover:text-brand-800 transition-colors"
              >
                Единый сводный документ: Итоговая резолюция и Свод инициатив жителей (PDF)
              </a>
              <Badge variant="brand" size="sm">Итоговый документ · Декабрь 2026</Badge>
            </div>
            <p className="text-sm text-slate-600">
              Объединённый свод решений всех 4 секций слёта и молодёжного форума «Вызов 100-летия» по подготовке к юбилею города в 2032 году.
            </p>
          </div>
        </li>

        {/* 2. Итоговая декларация — Информационная политика */}
        <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white border border-slate-200 hover:border-brand-200 hover:shadow-soft transition-all">
          <div className="p-2 rounded-lg bg-red-50">
            <FileText className="w-5 h-5 text-red-600 shrink-0" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <a
                href={SITE_CONFIG.declarationPdfUrl}
                className="font-semibold text-brand-700 hover:text-brand-800 transition-colors"
              >
                Итоговая декларация секции «Информационная политика» (PDF)
              </a>
              <Badge variant="brand" size="sm">Опубликовано · 14.12.2026</Badge>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Декларация с ключевыми тезисами, проектными инициативами и дополнениями
            </p>
          </div>
        </li>

        {/* 2. Итоговая декларация — Городское благоустройство */}
        <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-200 dark:hover:border-brand-700 hover:shadow-soft transition-all">
          <div className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
            <FileText className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <a
                href="/docs/itogovaya-deklaraciya-blagoustroystvo-2026.pdf"
                className="font-semibold text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors"
              >
                Итоговая декларация секции «Городское благоустройство» (PDF)
              </a>
              <Badge variant="brand" size="sm">Опубликовано · 20.12.2026</Badge>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Реконструкция парка «Железнодорожников», Дизайн-код города, развитие ТОС, 13 ключевых инициатив
            </p>
          </div>
        </li>

        {/* 3. Итоговая декларация — Туристические маршруты */}
        <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-200 dark:hover:border-brand-700 hover:shadow-soft transition-all">
          <div className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
            <FileText className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <a
                href="/docs/itogovaya-deklaraciya-sobytiya-2026.pdf"
                className="font-semibold text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors"
              >
                Итоговая декларация секции «Городские события» (PDF)
              </a>
              <Badge variant="brand" size="sm">Опубликовано · 20.12.2026</Badge>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              4 туристических маршрута: «Космический рейс», «100 лет на Амуре», фестиваль «100 блюд», «Амурский экспресс»
            </p>
          </div>
        </li>

        {/* 4. Положение о форуме */}
        <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-200 dark:hover:border-brand-700 hover:shadow-soft transition-all">
          <div className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
            <FileText className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
          </div>
          <div className="flex-1">
            <a
              href={SITE_CONFIG.polozheniePdfUrl}
              className="font-semibold text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors"
            >
              Положение о форуме и Программа слёта (PDF)
            </a>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Утверждённый регламент, программа и форма фиксации инициатив (Приложения 1–3). Программа слёта входит в Приложение 1.
            </p>
          </div>
        </li>

        {/* 4. Итоговая декларация — Городские события */}
        <li className="flex items-start gap-3 p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-200 dark:hover:border-brand-700 hover:shadow-soft transition-all">
          <div className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
            <FileText className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <a
                href="/docs/itogovaya-deklaraciya-sobytiya-2026.pdf"
                className="font-semibold text-brand-700 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 transition-colors"
              >
                Итоговая декларация секции «Городские события» (PDF)
              </a>
              <Badge variant="brand" size="sm">Опубликовано · 20.12.2026</Badge>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Фестивали «РекиРуки», «ЙкраАрт», «Яблоневый сад», «Комсомол», программа Дня города 2032
            </p>
          </div>
        </li>

      </ul>
    </Section>
  );
}
