import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Lightbulb,
  X,
  Menu,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { SITE_CONFIG } from '../data/forumData';

type NavLink =
  | { type: 'internal'; to: string; label: string }
  | { type: 'external'; href: string; label: string };

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bodyLocked, setBodyLocked] = useState(false);

  useEffect(() => {
    document.body.style.overflow = bodyLocked ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [bodyLocked]);

  const navLinks: NavLink[] = [
    { type: 'internal', to: '/#list', label: 'Предложить идею' },
    { type: 'internal', to: '/#tracks', label: '4 направления' },
    { type: 'internal', to: '/forum-2026', label: 'Итоги слёта 2026' },
    { type: 'external', href: SITE_CONFIG.forumUrl, label: 'Форум' },
  ];

  const renderLink = (link: NavLink) => {
    if (link.type === 'external') {
      return (
        <a
          key={link.href + link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="hover:text-brand-700 dark:hover:text-brand-400 transition-colors min-h-[44px] flex items-center"
        >
          {link.label}
        </a>
      );
    }
    return (
      <Link
        key={link.to + link.label}
        to={link.to}
        className="hover:text-brand-700 dark:hover:text-brand-400 transition-colors min-h-[44px] flex items-center"
      >
        {link.label}
      </Link>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Логотип */}
          <Link to="/" className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white shrink-0">
            <img
              src="/assets/logo-100let-sm.svg"
              alt="КНА100"
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
            />
            <div className="leading-tight">
              <div className="text-sm sm:text-base">КНА100.РФ</div>
              <div className="text-[11px] font-normal text-slate-500 dark:text-slate-400 hidden sm:block">
                Комсомольск-на-Амуре · 2032
              </div>
            </div>
          </Link>

          {/* Десктопная навигация */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navLinks.map(renderLink)}
          </nav>

          {/* Десктопная кнопка действия + тема */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <Link
              to="/#list"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium text-white bg-brand-700 hover:bg-brand-800 transition-colors shadow-soft min-h-[44px]"
            >
              <Lightbulb className="w-4 h-4" />
              <span className="hidden sm:inline">Идеи 100-летия</span>
              <span className="sm:hidden">Идея</span>
            </Link>
          </div>

          {/* Мобильные: тема + бургер */}
          <div className="flex md:hidden items-center gap-1">
            <ThemeToggle />
            <button
              onClick={() => { setMobileOpen(!mobileOpen); setBodyLocked(!mobileOpen); }}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Меню"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Мобильная навигация */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md animate-fade-in">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => {
              if (link.type === 'external') {
                return (
                  <a
                    key={link.href + link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => { setMobileOpen(false); setBodyLocked(false); }}
                    className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] flex items-center"
                  >
                    {link.label}
                  </a>
                );
              }
              return (
                <Link
                  key={link.to + link.label}
                  to={link.to}
                  onClick={() => { setMobileOpen(false); setBodyLocked(false); }}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] flex items-center"
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <Link
                to="/#list"
                onClick={() => { setMobileOpen(false); setBodyLocked(false); }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-brand-700 hover:bg-brand-800 transition-colors min-h-[44px]"
              >
                <Lightbulb className="w-4 h-4" />
                Идеи 100-летия
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
