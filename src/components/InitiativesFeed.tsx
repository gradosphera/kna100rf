import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { fetchInitiatives, NormalizedInitiative } from '../services/initiativesService';
import { formatDate } from '../utils/formatDate';
import {
  getTrackIcon,
  getTrackLabel,
  getTrackBadgeColor,
  TrackId,
} from '../utils/trackIcons';

const PER_PAGE = 6;

const TRACK_FILTERS: { id: 'all' | TrackId; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'routes', label: '🗺️ Туристические маршруты' },
  { id: 'landscaping', label: '🌳 Благоустройство' },
  { id: 'events', label: '🎉 События' },
  { id: 'info_policy', label: '📢 Информационная политика' },
];

const MAX_URL = 'https://max.ru/id2703102708_4_bot';
const TG_URL = 'https://t.me/idea100app/new';

// ─── Скелетон ───

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 animate-pulse">
      <div className="flex items-center gap-2 mb-3">
        <div className="h-6 w-28 rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="h-5 w-14 rounded bg-slate-200 dark:bg-slate-700" />
      </div>
      <div className="h-5 w-3/4 rounded bg-slate-200 dark:bg-slate-700 mb-3" />
      <div className="space-y-2 mb-4">
        <div className="h-4 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-700" />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
      </div>
    </div>
  );
}

// ─── Бейдж трека ───

function TrackBadge({ track }: { track: string }) {
  const Icon = getTrackIcon(track as TrackId);
  const label = getTrackLabel(track as TrackId);
  const color = getTrackBadgeColor(track as TrackId);
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${color}`}>
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  );
}

// ─── Карточка инициативы ───

function InitiativeCard({ idea }: { idea: NormalizedInitiative }) {
  const [expanded, setExpanded] = useState(false);
  const locationLines = idea.location_audience.split('·').map((s) => s.trim()).filter(Boolean);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Верх */}
      <div className="flex items-start justify-between gap-2">
        <TrackBadge track={idea.track} />
        {idea.target_year && (
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">
            {idea.target_year}
          </span>
        )}
      </div>

      {/* Заголовок */}
      <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug">
        {idea.title}
      </h3>

      {/* Описание */}
      <p
        className={`text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${
          !expanded ? 'line-clamp-3' : ''
        }`}
      >
        {idea.expected_result}
      </p>
      {idea.expected_result.split(' ').length > 20 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs font-medium text-brand-700 hover:text-brand-800 self-start"
        >
          {expanded ? 'Свернуть' : 'Показать полностью'}
        </button>
      )}

      {/* Низ */}
      <div className="mt-auto pt-2 border-t border-slate-100 dark:border-slate-700 space-y-1.5">
        {locationLines.length > 0 && (
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {locationLines.join('\n')}
          </p>
        )}
        <div className="flex items-center gap-2">
          <time className="text-xs text-slate-400 dark:text-slate-500">
            {formatDate(idea.created_at)}
          </time>
          {idea.reward_status === 'minted' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
              ✓ Жетон получен
            </span>
          )}
        </div>
      </div>

      {/* Кнопки голосования */}
      <div className="flex gap-2 pt-1">
        <a
          href={MAX_URL}
          target="_blank"
          rel="noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6E1AFF] hover:bg-[#5B15DB] text-white text-xs font-medium transition-colors"
        >
          MAX
          <ExternalLink className="w-3 h-3 opacity-60" />
        </a>
        <a
          href={TG_URL}
          target="_blank"
          rel="noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2AABEE] hover:bg-[#229ED9] text-white text-xs font-medium transition-colors"
        >
          Telegram
          <ExternalLink className="w-3 h-3 opacity-60" />
        </a>
      </div>
    </div>
  );
}

// ─── Ошибка ───

function ErrorView({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-8 text-center">
      <p className="text-red-700 dark:text-red-400 font-medium mb-2">Не удалось загрузить идеи</p>
      <p className="text-sm text-red-600 dark:text-red-300 mb-4">Проверьте подключение к интернету</p>
      <div className="flex flex-col sm:flex-row gap-2 justify-center">
        <button
          onClick={onRetry}
          className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
        >
          Обновить ленту
        </button>
        <a
          href={MAX_URL}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-lg bg-[#6E1AFF] hover:bg-[#5B15DB] text-white text-sm font-medium transition-colors"
        >
          Предложить идею в MAX
        </a>
        <a
          href={TG_URL}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-lg bg-[#2AABEE] hover:bg-[#229ED9] text-white text-sm font-medium transition-colors"
        >
          Предложить идею в Telegram
        </a>
      </div>
    </div>
  );
}

// ─── Пусто ───

function EmptyView() {
  return (
    <div className="text-center py-12">
      <p className="text-slate-500 dark:text-slate-400 text-base">Нет идей, соответствующих фильтру</p>
    </div>
  );
}

// ─── Главный компонент ───

export default function InitiativesFeed() {
  const [data, setData] = useState<{
    meta: { exported_at: string; count: number };
    initiatives: NormalizedInitiative[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | TrackId>('all');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PER_PAGE);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    fetchInitiatives()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Подписка на хэш URL для фильтрации из TracksSection
  useEffect(() => {
    const handler = () => {
      const hash = window.location.hash;
      const trackMatch = hash.match(/#list\?track=([\w_]+)/);
      if (trackMatch) {
        const trackId = trackMatch[1] as TrackId;
        setActiveFilter(trackId);
        setVisibleCount(PER_PAGE);
        window.history.replaceState(null, '', '#list');
      }
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    let items = data.initiatives;

    if (activeFilter !== 'all') {
      items = items.filter((i) => i.track === activeFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.expected_result.toLowerCase().includes(q) ||
          i.location_audience.toLowerCase().includes(q)
      );
    }

    return items;
  }, [data, activeFilter, search]);

  const pageItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  // Подсчёт бейджей
  const badges = useMemo(() => {
    if (!data) return {};
    const counts: Record<string, number> = { all: data.initiatives.length };
    for (const f of TRACK_FILTERS) {
      if (f.id === 'all') continue;
      counts[f.id] = data.initiatives.filter((i) => i.track === f.id).length;
    }
    return counts;
  }, [data]);

  return (
    <section id="list" className="py-16 px-4 bg-slate-50 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto">
        {/* Шапка */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Лента идей к 100-летию Комсомольска-на-Амуре
          </h2>
          {data && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              {data.meta.count} инициатив · Обновлено {formatDate(data.meta.exported_at)}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <a
              href={MAX_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6E1AFF] hover:bg-[#5B15DB] text-white text-sm font-medium transition-colors"
            >
              Предложить идею в MAX
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a
              href={TG_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2AABEE] hover:bg-[#229ED9] text-white text-sm font-medium transition-colors"
            >
              Предложить идею в Telegram
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>

        {/* Фильтры */}
        <div className="mb-6 space-y-4">
          {/* Вкладки */}
          <div className="flex flex-wrap gap-2">
            {TRACK_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setActiveFilter(f.id);
                  setVisibleCount(PER_PAGE);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  activeFilter === f.id
                    ? 'bg-brand-700 text-white'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {f.label}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    activeFilter === f.id
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {badges[f.id] ?? 0}
                </span>
              </button>
            ))}
          </div>

          {/* Поиск */}
          <input
            type="search"
            placeholder="Поиск по названию, описанию, локации…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(PER_PAGE);
            }}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-slate-900 dark:text-white placeholder-slate-400"
          />
        </div>

        {/* Контент */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <ErrorView onRetry={load} />
        ) : pageItems.length === 0 ? (
          <EmptyView />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pageItems.map((idea) => (
                <InitiativeCard key={idea.id} idea={idea} />
              ))}
            </div>
            {hasMore && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setVisibleCount((v) => v + PER_PAGE)}
                  className="px-6 py-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Показать ещё
                </button>
              </div>
            )}
          </>
        )}
       </div>
    </section>
  );
}
