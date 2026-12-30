import { Clock } from 'lucide-react';
import { PROGRAM_SCHEDULE, SITE_CONFIG } from '../data/forumData';
import SectionTitle from './SectionTitle';
import Section from './Section';

export default function ProgramSection() {
  const keyIndices = [0, 1, 2, 3, 6, 7];

  return (
    <Section id="program" variant="alt">
      <SectionTitle
        title="Ориентировочная программа слёта"
        subtitle={`11 декабря 2026 года · ${SITE_CONFIG.eventVenue} (${SITE_CONFIG.eventAddress})`}
        align="left"
        accentColor="forest"
      />

      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />

        <div className="space-y-3">
          {PROGRAM_SCHEDULE.map((item, idx) => {
            const isKey = keyIndices.includes(idx);
            return (
              <div
                key={idx}
                className={`relative flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pl-10 sm:pl-0 p-4 rounded-xl border transition-colors ${
                  isKey
                    ? 'bg-brand-50/50 dark:bg-brand-900/20 border-brand-200 dark:border-brand-800'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 bg-white sm:hidden"
                  style={{ borderColor: isKey ? '#2563eb' : '#e2e8f0' }}
                />

                <time className={`text-sm font-semibold sm:w-32 shrink-0 sm:pl-4 ${
                  isKey ? 'text-brand-700' : 'text-brand-700'
                }`}>
                  {item.time}
                </time>
                <div className="flex items-start gap-2">
                  <Clock className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isKey ? 'text-brand-600' : 'text-slate-400'
                  }`} />
                  <p className={`text-slate-700 dark:text-slate-300 ${isKey ? 'font-medium' : ''}`}>
                    {item.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
