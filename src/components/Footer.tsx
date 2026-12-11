import { MessageSquare, Lightbulb, Github } from 'lucide-react';
import { SITE_CONFIG } from '../data/forumData';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-[#0B132B] text-slate-300 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* О проекте */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <img
                src="/assets/logo-100let-sm.svg"
                alt="КНА100"
                className="w-8 h-8 object-contain"
              />
              <h3 className="font-bold text-white text-lg">
                КНА100.РФ — Вызов 100-летия
              </h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Общественная инициативная кампания по подготовке к празднованию в 2032 году 100-летия
              основания города Комсомольска-на-Амуре.
            </p>
          </div>

          {/* Организатор */}
          <div>
            <h3 className="font-bold text-white text-lg mb-2">
              Организатор форума
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-2">
              Отдел по молодёжной политике Управления по физической культуре, спорту и молодёжной
              политике администрации города Комсомольска-на-Амуре.
            </p>
            <p className="text-sm">
              Справки по телефону:{' '}
              <a
                href={`tel:${SITE_CONFIG.contactPhone}`}
                className="text-brand-400 hover:text-brand-300 transition-colors font-medium"
              >
                {SITE_CONFIG.contactPhone}
              </a>
            </p>
          </div>

          {/* Ресурсы */}
          <div>
            <h3 className="font-bold text-white text-lg mb-2">
              Ресурсы экосистемы
            </h3>
            <div className="space-y-2">
              <a
                href="https://www.pravdakms.ru/c/kna-gorod-federalnogo-znacheniya/forum-vyzov-100-letiya/11"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Форум на PravdaKMS
              </a>
              <a
                href={SITE_CONFIG.ideasDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                Банк инициатив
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

          {/* Разработчик */}
          <div>
            <h3 className="font-bold text-white text-lg mb-2">
              Разработка
            </h3>
            <div className="flex items-center gap-3 mb-2">
              <img
                src="https://raw.githubusercontent.com/gradosphera/wallet/refs/heads/master/src/assets/logo.svg"
                alt="Градосфера"
                className="w-8 h-8"
              />
              <p className="text-sm text-slate-400 leading-relaxed">
                Сайт создан и поддерживается КГОО Градосфера
              </p>
            </div>
          </div>
        </div>

        {/* Нижняя строка */}
        <div className="pt-6 border-t border-slate-700/50 text-xs text-slate-500 space-y-1">
          <p>
            Обработка персональных данных осуществляется в соответствии с Федеральным законом от
            27.07.2006 № 152-ФЗ «О персональных данных».
          </p>
          <p>Комсомольск-на-Амуре · 2026–2032</p>
        </div>
      </div>
    </footer>
  );
}
