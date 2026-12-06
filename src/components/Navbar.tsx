import { useState } from 'react';
import {
  MessageSquare,
  Lightbulb,
  X,
  Menu,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/forumData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'О кампании' },
    { href: '#tracks', label: '4 площадки' },
    { href: '#initiatives', label: 'Банк идей' },
    { href: '#program', label: 'Программа' },
    { href: '#documents', label: 'Документы' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Логотип */}
        <a href="#" className="flex items-center gap-2.5 font-bold text-slate-900">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-700 text-white text-sm font-extrabold">
            100
          </span>
          <div className="leading-tight">
            <div className="text-sm sm:text-base">КНА100.РФ</div>
            <div className="text-[11px] font-normal text-slate-500 hidden sm:block">
              Комсомольск-на-Амуре · 2032
            </div>
          </div>
        </a>

        {/* Десктопная навигация */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-brand-700 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Десктопные кнопки */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="https://www.pravdakms.ru/c/kna-gorod-federalnogo-znacheniya/forum-vyzov-100-letiya/11"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-brand-700" />
            <span>Форум</span>
          </a>
          <a
            href="#initiatives"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium text-white bg-brand-700 hover:bg-brand-800 transition-colors shadow-soft"
          >
            <Lightbulb className="w-4 h-4" />
            <span className="hidden sm:inline">Предложить идею</span>
            <span className="sm:hidden">Идея</span>
          </a>
        </div>

        {/* Мобильное меню (бургер) */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Меню"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Мобильная навигация */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-slate-200">
              <a
                href="https://www.pravdakms.ru/c/kna-gorod-federalnogo-znacheniya/forum-vyzov-100-letiya/11"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-brand-700" />
                Форум
              </a>
              <a
                href="#initiatives"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white bg-brand-700 hover:bg-brand-800 transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                Предложить идею
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
