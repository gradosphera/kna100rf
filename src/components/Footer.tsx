import { MessageSquare, Lightbulb, Github } from 'lucide-react';
import { SITE_CONFIG } from '../data/forumData';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-[#0B132B] text-slate-300 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* О проекте */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <img
                src="/assets/logo-100let-sm.svg"
                alt="КНА100"
                className="w-8 h-8 object-contain"
              />
              <h3 className="font-bold text-white text-lg">
                КНА100.РФ
              </h3>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 leading-relaxed">
              Общественная платформа сбора и голосования за городские инициативы к 100-летию Комсомольска-на-Амуре (2032).
            </p>
          </div>

          {/* Ссылки */}
          <div>
            <h3 className="font-bold text-white text-lg mb-2">
              Ресурсы
            </h3>
            <div className="space-y-2">
              <a
                href="https://кна100.рф"
                className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                кна100.рф
              </a>
              <a
                href={SITE_CONFIG.ideasWebUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                Идеи 100-летия
              </a>
              <a
                href={SITE_CONFIG.maxBotUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Бот MAX
              </a>
              <a
                href={SITE_CONFIG.tgMiniAppUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                Telegram Mini App
              </a>
              <a
                href={SITE_CONFIG.forumUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Навигатор «Вызов 100-летия»
              </a>
              <a
                href="https://github.com/gradosphera/kna100rf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="font-bold text-white text-lg mb-2">
              Контакты оргкомитета
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-2">
              Справки по телефону:{' '}
              <a
                href={`tel:${SITE_CONFIG.contactPhone}`}
                className="text-brand-400 hover:text-brand-300 transition-colors font-medium"
              >
                {SITE_CONFIG.contactPhone}
              </a>
            </p>
            <p className="text-sm text-slate-400">
              г. Комсомольск-на-Амуре, 2026–2032
            </p>
          </div>
        </div>

        {/* Нижняя строка */}
        <div className="pt-6 border-t border-slate-700/50 text-xs text-slate-500 space-y-1">
          <p>
            Обработка персональных данных осуществляется в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных».
          </p>
        </div>
      </div>
    </footer>
  );
}
